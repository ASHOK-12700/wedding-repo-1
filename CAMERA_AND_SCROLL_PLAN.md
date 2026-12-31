# CAMERA AND SCROLL PLAN — CONTINUOUS CINEMATIC RAIL

> **Coordinate Convention:** Right-handed Y-up (`1 unit = 1 meter`). Primary palace axis runs along `-Z` (courtyard at `+Z`, mandap at `-Z`), lateral suites offset along `±X` (`Groom Suite: -X`, `Bride Suite: +X`).

---

## 1. Scroll-to-Camera Architecture (Zero Scroll Hijacking)

To preserve native browser physics, scrollbar drag, trackpad momentum, touch inertia, and accessibility, **browser scrolling is never hijacked or blocked**.

### Mechanics
1. **Native Document Scroll Track:** A transparent DOM spacer container (`height: 920vh` on Desktop, `840vh` on Mobile) creates a genuine browser scroll range.
2. **Normalized Progress (`u ∈ [0, 1]`):**
   $$u_{\text{target}} = \operatorname{clamp}\left(\frac{\text{window.scrollY}}{\text{scrollHeight} - \text{innerHeight}}, 0, 1\right)$$
3. **Frame-Rate Independent Damping:** Inside `useFrame((_, delta) => ...)`, a smoothed progress value `uSmooth` tracks `uTarget` using exponential damping:
   $$u_{\text{smooth}} = \operatorname{damp}(u_{\text{smooth}}, u_{\text{target}}, \lambda = 4.5, \Delta t)$$
   - `lambda = 4.5` on Desktop; `lambda = 5.5` on Mobile for tighter thumb-to-frame responsiveness.
   - Clamped `delta <= 0.05` prevents camera teleportation when switching browser tabs.
4. **Uniform Arc-Length Parameterization:** Both the **Camera Position Spline** and **Look-At Target Spline** use `THREE.CatmullRomCurve3(..., false, 'centripetal', 0.5)` sampled with `getPointAt(t)` (arc-length normalized), paired with a **piecewise time-remapping table** (`scrollToCurveT(u)`) so the camera slows naturally at portrait/schedule beats and glides briskly across long corridors without sudden velocity snaps.

---

## 2. Continuous Camera Path & Waypoint Specification

> **Rule against jumps:** All 8 scenes share a single connected spatial layout or seamless masked transition (only `Scene 1 → 2` uses an atmospheric gold-mist fade at `u = 0.09–0.11`; `Scenes 2 → 8` are 100% physically continuous 3D travel).

### Scene-by-Scene Camera Rail (Desktop `16:9` vs. Mobile `9:16`)

| Scene | `u` Range | Desktop Position `(x, y, z)` | Desktop LookAt `(x, y, z)` | Desktop FOV | Mobile Adjustments (`9:16`) | Focal Subject |
| :--- | :---: | :--- | :--- | :---: | :--- | :--- |
| **1. Royal Invitation** | `0.00 → 0.10` | `(0, 2.2, 68)` → `(0, 2.2, 61)` | `(0, 2.2, 54)` → `(0, 3.0, 40)` | `42°` | `z: 69 → 62`, `FOV: 54°` | 3D Royal Crest & surname reveal |
| **2. Palace Entrance** | `0.10 → 0.24` | `(0, 2.0, 56)` → `(0, 1.8, 30)` | `(0, 4.8, 28)` → `(0, 2.2, 18)` | `46°` | `y: +0.35m`, `FOV: 58°` | Palace facade, courtyard water, parting doors |
| **3. Wedding Hall** | `0.24 → 0.38` | `(0, 2.1, 26)` → `(-2.8, 2.4, 14)` → `(0.5, 2.0, 8)` | `(0, 5.5, 14)` → `(1.8, 2.2, 10)` | `48°` | Center path `x ∈ [-1.0, 0.5]`, `FOV: 60°` | Chandeliers, pillars, Date/Time/Venue beats |
| **4. Groom Room** | `0.38 → 0.50` | `(-2.5, 1.75, 6)` → `(-10.5, 1.65, 4)` → `(-13.2, 1.6, 1.8)` | `(-9.0, 1.7, 4)` → `(-15.5, 1.75, 1.2)` | `40°` | Pull back `+0.8m` from portrait, `FOV: 52°` | Doorway entry → `[GROOM_PORTRAIT]` |
| **5. Bride Room** | `0.50 → 0.62` | `(-10.5, 1.7, 0)` → `(0, 1.8, -1)` → `(11.5, 1.65, -3)` → `(13.8, 1.6, -5.2)` | `(2.0, 1.7, -1)` → `(16.0, 1.75, -5.8)` | `40°` | Pull back `+0.8m`, portrait upper-center, `FOV: 52°` | Archway sweep → `[BRIDE_PORTRAIT]` |
| **6. Wedding Journey** | `0.62 → 0.76` | `(9.0, 1.65, -8)` → `(0, 1.55, -14)` → `(0, 1.5, -34)` | `(0, 1.8, -22)` → `(0, 2.4, -52)` | `46°` | `y: 1.7m`, centered on `-Z` axis, `FOV: 60°` | Diya & floral colonnade toward mandap |
| **7. Grand Couple Reveal** | `0.76 → 0.89` | `(0, 1.8, -38)` → `(-3.2, 2.8, -44)` → `(0, 2.2, -46)` | `(0, 2.6, -55)` → `(0, 2.4, -56)` | `44°` | `z: -42 → -44`, `y: 2.4m`, `FOV: 56°` | Full mandap, `[COUPLE_PORTRAIT]`, Countdown |
| **8. Guest Interaction** | `0.89 → 1.00` | `(0, 2.2, -46)` → `(4.5, 4.4, -40)` | `(0, 2.4, -56)` → `(0, 2.2, -55)` | `45°` | `x: 0, y: 4.8, z: -38`, `FOV: 58°` | Elevated twilight backdrop behind finale cards |

---

## 3. Doorway & Threshold Transition Rules

To guarantee zero wall clipping or disorienting spins when entering `Scene 4 (Groom Room)` and `Scene 5 (Bride Room)`:
1. **Doorway Clearance Corridor:** Spline control points are placed strictly at `±0.9m` before and after every arch/doorway threshold along the doorway normal vector.
2. **Minimum Arch Aperture:** All traversed doorways are modeled at `2.6m width × 3.8m height` (significantly wider than the near-plane frustum radius) so neither `16:9` nor `9:16` edges clip masonry.
3. **Door Opening Synchronization (`Scene 2`):** Left/Right grand teak doors rotate around outer hinge pivots using:
   $$\theta_{\text{door}}(u) = 78^\circ \cdot \operatorname{smoothstep}(0.185, 0.235, u_{\text{smooth}})$$
   ensuring doors are fully clear before the camera passes `z = 28`.
4. **Look-At Lead:** The Look-At target spline leads the Position spline by `~2.5m` around corners so the camera banks organically like a Steadicam operator rather than crabbing sideways.

---

## 4. Micro-Parallax & Framing Safeguards

- **Desktop Pointer Parallax:** Subtle `±0.18m` X / `±0.10m` Y offset and `±1.2°` yaw/pitch micro-sway damped at `lambda = 3.0`. Automatically clamped to `0` during doorway passes (`u ∈ [0.22, 0.25], [0.38, 0.42], [0.50, 0.54]`) to prevent clipping near door jambs.
- **Mobile Touch/Orientation:** Pointer parallax disabled on touch devices to avoid fighting portrait framing or causing motion discomfort; optional gentle subtle ambient drift (`±0.03m`) only when `prefers-reduced-motion: no-preference`.

---

## 5. Scroll-Synchronized Text & UI Reveal Windows

Typography and HUD overlays follow strict windowed visibility curves (`enter → hold → exit`) so text never overlaps adjacent scenes or clutters architectural reveals:

| UI Element | Enter (`u`) | Peak Hold (`u`) | Exit (`u`) | Transition Style |
| :--- | :---: | :---: | :---: | :--- |
| Invitation Subtitle & Surname (`Scene 1`) | `0.005` | `0.02–0.075` | `0.095` | Soft upward drift + letter-spacing settle |
| Scroll Indicator (`Scene 1`) | `0.00` | `0.00–0.035` | `0.05` | Gentle pulse, fades permanently once scrolled |
| Destination Palace Title (`Scene 2`) | `0.125` | `0.14–0.18` | `0.205` | Minimal bottom-center serif caption |
| Date, Time & Venue Beat A (`Scene 3`) | `0.265` | `0.28–0.32` | `0.335` | Translucent card slide-in on negative space |
| Multi-Event Schedule Beat B (`Scene 3`) | `0.325` | `0.34–0.37` | `0.385` | Staggered event rows |
| Groom Portrait & Lineage (`Scene 4`) | `0.425` | `0.44–0.485` | `0.50` | Keyed to portrait frame center |
| Bride Portrait & Lineage (`Scene 5`) | `0.545` | `0.56–0.605` | `0.62` | Keyed to portrait frame center |
| Journey Poetic Quote (`Scene 6`) | `0.655` | `0.67–0.715` | `0.735` | Center-low subtitle, no corridor obstruction |
| Couple Reveal + Countdown + Memories CTA (`Scene 7`) | `0.785` | `0.81–0.875` | `0.89` | Editorial hero lockup + live ticking grid |
| Finale Suite: Wishes, Directions, Memories, Replay (`Scene 8`) | `0.90` | `0.92–1.00` | `—` | Interactive pavilion card deck / mobile sheet |

---

## 6. Visible Scroll Progress Indicator & Replay Control

### Royal Chapter Progress Rail
- **Desktop:** Slim vertical Antique Gold rail on the right edge (`right: 28px`) displaying 8 minimal diamond/dot chapter nodes (`I` through `VIII`) with hover tooltip labels and active glowing champagne marker. Clicking any node smoothly scrolls `window.scrollTo` to that scene's anchor `u`.
- **Mobile:** Compact horizontal top/bottom hairline progress bar (`2px` height) with subtle active chapter pill (`e.g., "IV · Groom Suite"`) expandable into a quick-jump chapter drawer on tap.

### Replay Cinematic Experience
- Triggered from `Scene 8` ("Replay Royal Journey") or the chapter menu:
  - Resets interactive modals (Memories / Wishes), smoothly scrolls to `u = 0.00` (or jumps instantaneously if `prefers-reduced-motion: reduce`), gently cross-fades audio back to intro gain (if unmuted), and re-enables the opening crest reveal.

---

## 7. Reduced-Motion Accessibility (`prefers-reduced-motion: reduce`)

When the user's OS/browser reports `prefers-reduced-motion: reduce` (or the user toggles a built-in **"Gentle / Reduced Motion"** accessibility switch):
1. **Stepped Cinematic Stills Mode:** Continuous dolly travel, pointer parallax, swaying drapes, and floating particle emitters are disabled.
2. **Instant Cross-Fade Chapter Navigation:** Scrolling or clicking chapter buttons snaps the 3D camera cleanly to each scene's hero static composition (`Scene 1 → 8` keyframe poses) with a calm `250ms` opacity cross-fade instead of continuous camera flight.
3. **Scroll Stability:** All text, countdown, Couple Memories, Guest Wishes, and Get Directions remain 100% accessible via standard scrolling and keyboard `Tab` / `Arrow` navigation.
