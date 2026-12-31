# CREATIVE DIRECTION — ROYAL DESTINATION WEDDING 3D EXPERIENCE

> **Project Status:** Stage 1 — Planning & Architecture (No implementation started)  
> **Workspace State:** Verified empty at `d:\my projects\wedding project` prior to Stage 1 documentation.  
> **Client Information Policy:** All couple names, family details, event schedules, photographs, videos, music tracks, and venue coordinates are represented strictly via structured placeholders until supplied by the client.

---

## 1. Executive Vision & Positioning

This project is a **luxury destination wedding invitation** delivered as a continuous, scroll-driven 3D cinematic film in the browser. Visitors do not browse a conventional multi-section web page; they are escorted through an architectural heritage palace resort—from a quiet, candlelit threshold through grand courtyards, ceremonial halls, private royal suites, an illuminated floral colonnade, and out to an open-air mandap stage—culminating in an intimate destination celebration experience.

### What This Experience IS
- **An exclusive royal destination wedding film:** Inspired by heritage palace estates (e.g., Udaipur lakefront palaces and Jaipur royal forts reimagined with contemporary international luxury hospitality standards).
- **Physically grounded 3D realism:** Believable limestone, carved sandstone, aged teakwood, brushed brass, silk drapery, crystal refraction, warm architectural uplighting, and atmospheric depth.
- **Emotionally paced storytelling:** Eight seamless spatial chapters orchestrated around typography, portraiture, heritage details, and client-provided music.

### What This Experience MUST NEVER Resemble
- An ordinary urban marriage hall, banquet tent, or community function venue.
- A rural or village wedding setup.
- A low-budget event-decorator website with garish neon lights or plastic floral arches.
- A generic flat HTML/CSS invitation template with slapped-on 3D widgets.
- Cartoonish, stylized, low-poly, or video-game-like 3D visuals.

---

## 2. Locked Aesthetic & Color System

Every material, UI surface, light source, and typographic accent is strictly governed by the five-color royal destination palette:

| Palette Role | Color Name | Reference Hex | Material & Lighting Application | UI / Typography Application |
| :--- | :--- | :--- | :--- | :--- |
| **Primary Metallic Accent** | Antique Gold | `#C59B43` | Patinated brass hardware, mandap finial carvings, jali lattice inlays, chandelier frames (`metalness: 0.85–0.95`, `roughness: 0.25–0.38`) | Primary borders, chapter markers, crest linework, primary interactive focus rings |
| **Royal Heritage Primary** | Deep Royal Maroon | `#4A0E1C` | Silk velvet upholstery, ceremonial runner carpets, groom/bride suite accents, rich rose floral clusters | Elevated overlay cards (with subtle translucency), active states, wax-seal motifs |
| **Architectural Light Base** | Warm Ivory | `#F5EFE6` | Makrana-inspired marble floors, lime-plaster domes, jasmine garlands, soft bounced ambient fill | Primary readable body copy on dark overlays, high-contrast headings |
| **Grounding Structural Dark** | Dark Brown | `#1E1410` | Aged Burma teak doors, carved walnut furnishings, deep architectural shadows, night-sky void transition | Opening backdrop (`Scene 1`), modal scrims, subtle shadow framing |
| **Luminous Highlight** | Subtle Champagne Gold | `#E6CFA3` | Warm 2700K–3000K architectural uplights, diya flame bloom, specular rims, drifting dust/ember motes | Subheadings, secondary metadata, delicate hairlines, countdown numerals |

### Atmospheric & Lighting Mood
- **Time of Day Progression:** Opens in an intimate twilight/nocturnal void (`Scene 1`), steps onto a golden-hour/blue-hour illuminated palace forecourt (`Scene 2`), moves through richly lit interiors (`Scenes 3–5`), glides along a lantern- and diya-lit colonnade (`Scene 6`), and emerges at an open-air twilight destination mandap overlooking a still reflecting pool (`Scene 7–8`).
- **Color Temperature Discipline:** Warm tungsten/candlelight (`2400K–2900K`) contrasted gently against cool twilight ambient sky fill (`5600K–6500K` at low intensity) to create cinematic depth without harsh saturation.

---

## 3. Typography & Editorial Voice

Typography must evoke engraved royal stationery paired with modern luxury hospitality editorial design:
- **Display Serif (Titles, Surname Reveal, Scene Headers):** High-contrast classical serif (e.g., *Cormorant Garamond* or *Cinzel* evaluated for crispness at large scales and Devanagari/diacritic pairing if needed). Wide letter-spacing (`0.12em–0.22em`) for ceremonial headings.
- **Editorial Serif / Humanist Sans (Storytelling Copy & Event Details):** Clean, highly legible body face (e.g., *Plus Jakarta Sans* or *Inter* for crisp mobile UI readability alongside *Cormorant* for poetic captions).
- **Tabular Numerals:** Required for the live wedding countdown (`DD : HH : MM : SS`), dates, and event times so digits never jitter during live updates.
- **Tone of Voice:** Poetic, dignified, warm, hospitable, and unhurried.

---

## 4. Required Features & Functional Scope

All 13 client-approved features are integrated directly into the 3D spatial narrative and its supporting UI layers:

1. **Royal Cinematic Wedding Invitation:** Engraved-feel dark opening (`Scene 1`) revealing family surname and formal invitation typography.
2. **Scroll-Controlled 3D Palace Journey:** Continuous camera glide across all eight scenes synchronized to natural page scroll.
3. **Wedding Date, Time & Venue Information:** Revealed spatially within the Grand Wedding Hall (`Scene 3`) at dedicated camera beats.
4. **Groom Room & Photograph Reveal:** Intimate suite transition (`Scene 4`) framing `[GROOM_PORTRAIT_PLACEHOLDER]` and `[GROOM_FAMILY_PLACEHOLDER]`.
5. **Bride Room & Photograph Reveal:** Intimate suite transition (`Scene 5`) framing `[BRIDE_PORTRAIT_PLACEHOLDER]` and `[BRIDE_FAMILY_PLACEHOLDER]`.
6. **Grand Wedding Mandap Journey:** Illuminated corridor traversal (`Scene 6`) building anticipation toward the ceremonial mandap.
7. **Bride & Groom Grand Reveal:** Hero arrival at the destination wedding stage (`Scene 7`) showcasing `[COUPLE_PORTRAIT_PLACEHOLDER]` and blessing message.
8. **Live Wedding Countdown:** Real-time countdown synchronized to `[WEDDING_DATETIME_ISO]` in `[WEDDING_TIMEZONE]`, anchored in `Scene 7`.
9. **Cinematic Background Music (Client-Provided Track):** Custom audio controller (Play/Pause, Mute/Unmute, Volume slider, smooth fade transitions, mobile gesture unlock, zero auto-selected stock tracks).
10. **Couple Memories Gallery:** Curated luxury viewer for `[PRE_WEDDING_PHOTOS]`, `[ENGAGEMENT_PHOTOS]`, `[COUPLE_MEMORIES_MEDIA]`, and optional short videos—strictly client-provided assets.
11. **Guest Wishes Section:** Warm digital guestbook experience in `Scene 8` allowing guests to leave blessings/wishes (no RSVP or attendance fields).
12. **Get Directions:** Direct navigation action using actual client-provided `[VENUE_NAME]`, `[VENUE_ADDRESS]`, and `[VENUE_LAT]` / `[VENUE_LNG]` coordinates.
13. **Replay Cinematic Experience:** Smooth reset control in `Scene 8` (and accessible via chapter navigation) returning the visitor cleanly to `Scene 1`.

---

## 5. Explicitly Excluded Scope (Hard Constraints)

Per final client requirements, the following **MUST NOT** be designed, modeled, or built:
- **No RSVP Forms** of any kind.
- **No Attendance Confirmation** toggles ("Attending / Not Attending", "Accept / Decline").
- **No Guest Count Collection** (adult/child counts, plus-one inputs, meal preferences, or accommodation forms).
- **No RSVP Database Tables or RSVP Backend Endpoints.**

> **Guest Wishes vs. RSVP Distinction:** The Guest Wishes section collects only congratulatory messages/blessings and an optional display name—never attendance status, headcount, or contact/logistics confirmation.

---

## 6. Client Asset & Placeholder Registry

Nothing is fabricated. Development in Stage 2 will bind all dynamic content to a single typed configuration manifest (`weddingConfig.ts`) populated when the client delivers assets:

| Placeholder Token | Asset / Data Type | Used In | Client Delivery Requirement |
| :--- | :--- | :--- | :--- |
| `[FAMILY_SURNAME_PLACEHOLDER]` | Text string | Scene 1 | Official host family surname / invitation crest title |
| `[INVITATION_SUBTITLE_PLACEHOLDER]` | Text string | Scene 1 | Formal invitation opening line |
| `[BRIDE_FULL_NAME]` / `[GROOM_FULL_NAME]` | Text strings | Scenes 1, 4, 5, 7 | Official display names |
| `[GROOM_FAMILY_PLACEHOLDER]` | Structured text | Scene 4 | Parents / family lineage text |
| `[BRIDE_FAMILY_PLACEHOLDER]` | Structured text | Scene 5 | Parents / family lineage text |
| `[EVENT_SCHEDULE_PLACEHOLDER]` | Array of events | Scene 3 | Date, time, dress code/ceremony notes per function |
| `[VENUE_NAME]` / `[VENUE_ADDRESS]` | Text strings | Scenes 3, 8 | Actual destination palace/resort name & postal address |
| `[VENUE_LAT]` / `[VENUE_LNG]` | Coordinates (float) | Scene 8 | Exact map pin coordinates for Get Directions |
| `[WEDDING_DATETIME_ISO]` / `[WEDDING_TIMEZONE]` | ISO-8601 + IANA TZ | Scene 7 | Target ceremony timestamp & local venue timezone |
| `[GROOM_PORTRAIT_PLACEHOLDER]` | High-res photo | Scene 4 | Vertical/4:5 portrait, color-graded to warm ivory/gold |
| `[BRIDE_PORTRAIT_PLACEHOLDER]` | High-res photo | Scene 5 | Vertical/4:5 portrait, color-graded to warm ivory/gold |
| `[COUPLE_PORTRAIT_PLACEHOLDER]` | High-res photo | Scene 7 | Hero couple portrait for grand stage reveal |
| `[COUPLE_MEMORIES_MEDIA]` | Photos + optional MP4/WebM | Scenes 7–8 | Pre-wedding, engagement, and couple memory assets |
| `[CLIENT_MUSIC_TRACK_URL]` | Audio (MP3/AAC/OGG) | Global | Client-licensed ceremonial soundtrack |
| `[WEDDING_MESSAGE_PLACEHOLDER]` | Text string | Scene 7 | Personal welcome/blessing quote from couple/families |
| `[THANK_YOU_MESSAGE_PLACEHOLDER]` | Text string | Scene 8 | Closing gratitude note |
