# TECHNICAL ARCHITECTURE — ROYAL DESTINATION WEDDING 3D PLATFORM

> **Architecture Goal:** Deliver a film-grade, 60fps desktop / 30–60fps mobile continuous 3D destination wedding experience inside a **single unified WebGL canvas**, backed by clean declarative React UI, typed client placeholders, and zero RSVP infrastructure.

---

## 1. Technology Stack Evaluation & Responsibility Matrix

| Technology | Suitability Verdict | Assigned Responsibility | Why / Guardrail |
| :--- | :--- | :--- | :--- |
| **React 18+ & Vite** | **Adopted (Core App Shell)** | App bootstrap, typed `weddingConfig.ts` manifest, HUD/UI overlays, modals (Couple Memories, Guest Wishes, Directions), code splitting. | Fast HMR, optimal tree-shaking, native dynamic `import()` for non-critical modals/media viewers. |
| **Three.js + React Three Fiber (R3F)** | **Adopted (3D Engine)** | Unified `<Canvas>`, custom camera spline rig, instanced palace geometry, KTX2/Draco asset loading, selective post-processing (subtle bloom/vignette). | Declarative scene lifecycle + direct `useFrame` loop avoids React re-renders during scroll (`0` React state updates per frame). |
| **GSAP + ScrollTrigger** | **Adopted (Selective / Scoped)** | Optional timeline scrubbing for DOM ceremonial typography reveals and entrance/exit choreography tied to the scroll container. | **Rule:** GSAP MUST NOT directly mutate the 3D camera transform while `useFrame` is damping it. All 3D transforms read a single shared mutable ref (`scrollStore.uSmooth`). |
| **Framer Motion** | **Adopted (UI Modals & Transitions)** | Loading screen exit, Couple Memories lightbox transitions, Guest Wishes drawer, mobile Chapter Sheet, Replay transition curtain. | Best-in-class spring physics and `AnimatePresence` with built-in `useReducedMotion()` support for 2D UI layers. |
| **Blender → GLB/GLTF** | **Adopted (3D Content Pipeline)** | Architectural kitbashing, Cycles lightmap baking (`.exr → KTX2`), Draco/Meshopt + KTX2 optimization via `gltf-transform`. | Enables physically realistic palace lighting on mobile GPUs without costly real-time GI. |

### Why NOT 8 Separate Pages or 8 Separate 3D Models?
- **No Separate Pages / Canvases:** Switching routes or mounting/unmounting 8 separate `<Canvas>` instances causes WebGL context recreation stalls (`300–1200ms` black flashes), breaks music continuity, and risks hitting mobile browser WebGL context limits.
- **Single Spatial Estate with Zone Culling:** All 8 scenes live in one continuous coordinate space (`Scenes 1–8`), organized into **4 progressive asset chunks** with frustum/scroll-window visibility culling (`visible={u >= min && u <= max}`). Shared pillars, lanterns, garlands, and sandstone textures stay resident in VRAM once.

---

## 2. Proposed Project Directory Structure

```text
src/
├── config/
│   └── weddingConfig.ts          # Single typed manifest for ALL client placeholders
├── state/
│   └── scrollStore.ts            # Non-reactive mutable store (uTarget, uSmooth, activeScene)
├── experience/
│   ├── PalaceCanvas.tsx          # R3F <Canvas>, DPR/tier config, WebGL fallback boundary
│   ├── CameraRig.tsx             # CatmullRom spline camera + mobile FOV + reduced-motion snap
│   ├── LightingAndSky.tsx        # Twilight sky dome, baked lightmap env, selective hero lights
│   ├── PostProcessing.tsx        # Desktop subtle Bloom/ToneMapping (disabled/minimal on mobile)
│   └── zones/
│       ├── ZoneInvitation.tsx    # Scene 1: 3D Crest + gold dust particles
│       ├── ZoneEntrance.tsx      # Scene 2: Palace facade, fountains, animated teak doors
│       ├── ZoneWeddingHall.tsx   # Scene 3: Durbar hall, chandeliers, floral pedestals
│       ├── ZoneSuites.tsx        # Scenes 4–5: Groom & Bride rooms + client portrait planes
│       ├── ZoneCorridor.tsx      # Scene 6: Instanced colonnade arches, lanterns, diyas
│       └── ZoneMandapStage.tsx   # Scenes 7–8: Destination mandap, stage, couple frame, water
├── audio/
│   └── AudioManager.ts           # Client-track Web Audio / HTMLAudio controller + fades
├── ui/
│   ├── LoadingCurator.tsx        # Royal monogram loader with real byte/chunk progress
│   ├── ChapterRail.tsx           # Visible 8-scene scroll progress indicator & quick-jump
│   ├── SceneOverlays.tsx         # Windowed typography for Scenes 1–7 (zero per-frame re-render)
│   ├── CountdownTimer.tsx        # Live timezone-aware countdown (Scene 7)
│   ├── MemoriesGalleryModal.tsx  # Couple Memories photo + optional video lightbox
│   ├── GuestWishesPanel.tsx      # Guest Wishes view/submit (NO RSVP / NO attendance fields)
│   ├── DirectionsCard.tsx        # Venue address + Google/Apple Maps deep-link launcher
│   ├── AudioControlPill.tsx      # Play/Pause, Mute/Unmute, Volume slider
│   └── FallbackExperience.tsx    # Graceful 2D curated fallback for unsupported/lost WebGL
└── App.tsx                       # Scroll spacer track + Canvas + UI overlay root
```

---

## 3. Core Systems Architecture

### 3.1 Scroll Progress & Camera Controller
- **Zero React Re-Renders on Scroll:** `scrollStore` holds `{ uTarget: number, uSmooth: number, activeScene: 1..8 }` as plain mutable values.
- Scroll listeners update `uTarget` passively (`{ passive: true }`).
- `CameraRig.tsx` runs inside R3F `useFrame((_, dt) => ...)` to damp `uSmooth`, evaluate `positionSpline.getPointAt(t)` and `lookAtSpline.getPointAt(t)`, apply desktop pointer micro-parallax (masked at doorways), and update `activeScene` via an external subscription only when the integer chapter (`1..8`) changes.
- **Reduced Motion (`prefers-reduced-motion: reduce`):** `CameraRig` bypasses spline interpolation and snaps cleanly to static per-scene hero viewpoints (`SCENE_KEYFRAMES[activeScene]`) paired with a calm `250ms` opacity fade.

### 3.2 Progressive Asset Loading & Loading Screen
To prevent a 30+ second blank screen on mobile connections:
1. **Phase A — Critical Boot (`≤ 5–8 MB`, blocks initial reveal):**
   - App shell, typography, KTX2/Draco decoders (`basis/` + `draco/` self-hosted in `public/wasm/`), `Scene 1` Crest + particles, `Scene 2` Palace exterior shell & entrance doors.
   - `LoadingCurator.tsx` displays the royal crest progress ring (`0% → 100%` weighted across Phase A). Once Phase A completes, the user enters `Scene 1` immediately.
2. **Phase B — Immediate Background Stream (starts silently as visitor views Scene 1–2):**
   - `Scene 3` Wedding Hall + `Scenes 4–5` Groom/Bride suite shells and client portraits (`[GROOM_PORTRAIT_PLACEHOLDER]`, `[BRIDE_PORTRAIT_PLACEHOLDER]`).
3. **Phase C — Finale Stream (starts once `u > 0.25`):**
   - `Scene 6` Colonnade + `Scenes 7–8` Mandap & Stage + `[COUPLE_PORTRAIT_PLACEHOLDER]`.
   - Couple Memories full-resolution photos and optional short videos remain **strictly lazy-loaded** only when the user opens `MemoriesGalleryModal` (or prefetched gently at `u > 0.75`).

### 3.3 Audio Management (Client-Provided Song Only)
- **No Auto-Selected Music:** `AudioManager.ts` reads `weddingConfig.audio.trackUrl` (`[CLIENT_MUSIC_TRACK_URL]`). If unconfigured during staging, the audio pill remains gracefully hidden/disabled—never falls back to a random stock track.
- **Browser Autoplay Compliance:** Audio never attempts unprompted autoplay on load. A refined **"Enter with Music"** button in `Scene 1` (or clicking the persistent `AudioControlPill`) unlocks `AudioContext` / `<audio>` cleanly inside a direct user gesture on both iOS Safari and Android Chrome.
- **Controls & Transitions:**
  - **Play / Pause** toggle.
  - **Mute / Unmute** toggle (persisted in `sessionStorage`).
  - **Volume Slider** (`0% – 100%`, desktop hover popover / mobile tap sheet).
  - **Smooth Transitions:** Web Audio `GainNode.exponentialRampToValueAtTime` (or RAF gain ramp fallback on iOS if routed via HTMLAudioElement) for `800ms` fade-in on start, gentle `-4dB` dip if a Couple Memories video plays with sound, and smooth fade-out on `visibilitychange` (tab backgrounded).

---

## 4. Feature-Specific Designs

### 4.1 Live Wedding Countdown (`Scene 7`)
- **Inputs:** `weddingDateTimeISO` (`[WEDDING_DATETIME_ISO]`) + `weddingTimeZone` (`[WEDDING_TIMEZONE]`, e.g., IANA string).
- **Computation:** Uses explicit UTC epoch comparison against the client-supplied ISO timestamp with offset/IANA timezone display via `Intl.DateTimeFormat`, ensuring guests travelling from different timezones always see the exact remaining time to the ceremony in the venue's local time.
- **Post-Ceremony State:** Automatically transitions cleanly to a celebratory `[POST_WEDDING_STATUS_PLACEHOLDER]` message (e.g., *"Celebrations Underway"* / *"Happily Married"*) once `delta <= 0`.

### 4.2 Couple Memories Gallery (`Scenes 7–8`)
- **Client-Only Media:** Renders `weddingConfig.memories` items categorized into tabs/filters: *All*, *Pre-Wedding*, *Engagement*, and *Memories*.
- **Photos & Optional Short Videos:**
  - Swipeable full-screen lightbox (Framer Motion drag/swipe on mobile, keyboard `← / → / Esc` on desktop).
  - Optional `<video playsInline muted controls poster={item.posterUrl} preload="metadata">` for client short clips; automatically ducks background wedding music while an unmuted memory video plays, then restores music gain when paused/closed.

### 4.3 Guest Wishes Section (`Scene 8` — Explicitly NO RSVP)
- **Strict Scope Boundary:** Collects **only** `{ guestName: string, relationOrCity?: string, wishMessage: string }`.
- **Forbidden Fields (Verified Absent):** No attendance radio buttons, no guest count inputs, no meal/stay fields, no RSVP tables.
- **Persistence Options (to finalize with client before Stage 2):**
  - *Option A (Lightweight Serverless/Firestore Collection — Wishes Only):* Public moderated or rate-limited `guest_wishes` read/write collection with client-side + server-side validation and profanity/spam throttling.
  - *Option B (Static/Curated Mode):* Client-curated wishes JSON + optional email/webhook submission if the client prefers zero database.

### 4.4 Get Directions (`Scene 8`)
- **Configuration:** Driven strictly by `[VENUE_NAME]`, `[VENUE_ADDRESS]`, `[VENUE_LAT]`, `[VENUE_LNG]`, and optional `[VENUE_GOOGLE_MAPS_URL]`.
- **Platform-Smart Deep Link:**
  - Android / Desktop: `https://www.google.com/maps/search/?api=1&query=[VENUE_LAT],[VENUE_LNG]`
  - iOS Safari option / universal fallback: offers clean Apple Maps (`https://maps.apple.com/?daddr=[VENUE_LAT],[VENUE_LNG]&q=[VENUE_NAME]`) or Google Maps link so mobile guests launch turn-by-turn navigation in one tap.

---

## 5. Responsive Rendering, Performance & Fallback Plan

### Adaptive GPU Tiering (`detect-gpu` / Runtime Heuristics)
- **Tier High (Desktop Dedicated/Apple Silicon):** `dpr={[1, 2]}`, `2048px` shadow/lightmaps, subtle ACES Filmic post-processing + soft Bloom (`mipmapBlur`), full particle density (`600` motes).
- **Tier Mid (Standard Laptops / Modern Flagship Phones):** `dpr={[1, 1.5]}`, `1024px` KTX2 textures, post-processing bloom disabled (emissive halo sprites used instead), particle density `50%`.
- **Tier Low (Older Mobile GPUs / Battery Saver):** `dpr={1}`, `512–1024px` textures, real-time shadows disabled (100% baked lightmaps), particle density `25%`.

### WebGL Unsupported / Context Loss Fallback
- Wraps `<Canvas>` in a React ErrorBoundary + `webglcontextlost` listener.
- If WebGL2 is unavailable or context cannot be restored, renders `FallbackExperience.tsx`: a refined 8-chapter vertical editorial scroll showcasing pre-rendered high-res stills of the 3D palace environments alongside all core features (Date/Time/Venue, Groom & Bride portraits, Live Countdown, Couple Memories, Guest Wishes, Music Player, Get Directions, Replay).

---

## 6. Identified Technical Risks & Pre-Development Mitigations

| Risk | Impact | Mitigation Strategy |
| :--- | :--- | :--- |
| **1. Mobile Safari VRAM Crash (>150MB textures)** | Page reload / white canvas on iOS | Enforce KTX2 compressed textures (`ETC1S`/`UASTC`), `1024px` mobile cap, `texture.dispose()` for culled zones if needed. |
| **2. Doorway / Wall Camera Clipping** | Immersion-breaking geometry pop-in | Enforce `2.6m+` doorway apertures, `±0.9m` spline anchor buffers, and clamp pointer parallax to `0` across thresholds. |
| **3. iOS Audio Autoplay & Volume Control Lock** | Music fails to start or volume slider ignored on iOS | Unlock inside explicit tap handler; note iOS hardware-locks `HTMLAudioElement.volume`—use Web Audio `GainNode` for reliable cross-platform mute & fade transitions. |
| **4. Unoptimized Client Photos/Videos** | Multi-second stalls when portraits/gallery load | Document strict client delivery specs + build an automated Stage 2 media compression script (WebP/AVIF + poster thumbnails) before deployment. |
| **5. Scroll Jank Between DOM & WebGL** | Stuttery camera or jittery text overlays | Keep `scrollStore` out of React state; drive 3D in `useFrame` and composite DOM overlays via GPU-only `transform` & `opacity`. |
| **6. Scope Creep Toward RSVP / Unapproved Assets** | Violates client exclusions or licensing | Type-lock `GuestWishInput` (no attendance/count fields) and audit all 3D models/HDRIs before inclusion. |
