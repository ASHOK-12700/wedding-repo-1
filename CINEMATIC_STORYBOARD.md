# CINEMATIC STORYBOARD — 8-SCENE CONTINUOUS JOURNEY

> **Format:** Single continuous scroll-controlled 3D film (`progress: 0.00 → 1.00`)  
> **Pacing Philosophy:** Unhurried editorial cadence; each scene establishes spatial context before revealing typography or portraits, then transitions organically through architectural thresholds.

---

## Master Timeline Overview

| Scene | Title | Scroll Range | Spatial Zone | Primary Narrative Beat | Audio & Mood Cue |
| :---: | :--- | :---: | :--- | :--- | :--- |
| **1** | Royal Invitation | `0.00 – 0.10` | Dark Void / Crest Threshold | Family surname, formal invite, music opt-in, scroll cue | Delicate ambient resonance / soft intro pad |
| **2** | Royal Palace Entrance | `0.10 – 0.24` | Forecourt & Grand Gates | Luxury destination arrival, fountains, floral arch, doors part | Strings / ceremonial swell as gates open |
| **3** | Wedding Hall | `0.24 – 0.38` | Grand Durbar Hall | Chandeliers, architectural scale, Date / Time / Venue reveal | Warm acoustic richness, steady lyrical pulse |
| **4** | Groom Room | `0.38 – 0.50` | Royal Groom Suite | Doorway entry, Groom portrait & family lineage reveal | Intimate melodic motif (flute/sitar or client cue) |
| **5** | Bride Room | `0.50 – 0.62` | Royal Bridal Suite | Suite entry, traditional decor, Bride portrait & family reveal | Warm romantic motif, soft ambient shimmer |
| **6** | Wedding Journey | `0.62 – 0.76` | Illuminated Colonnade | Diya-lit arches & floral path leading toward outdoor mandap | Rhythmic crescendo building anticipation |
| **7** | Grand Couple Reveal | `0.76 – 0.89` | Destination Mandap & Stage | Couple reveal, blessing message, Live Countdown, Memories trigger | Emotional peak / full arrangement |
| **8** | Guest Interaction | `0.89 – 1.00` | Terrace Pavilion / Overlay | Couple Memories, Guest Wishes, Get Directions, Thank You, Replay | Gentle resolving refrain, quiet fade floor |

---

## Scene-by-Scene Breakdown

### Scene 1 — Royal Invitation (`0.00 – 0.10`)
- **Visual Composition:** Deep Dark Brown (`#1E1410`) atmospheric void with subtle volumetric warm-gold haze. A finely embossed Antique Gold (`#C59B43`) royal crest/monogram rests in 3D space while fine Champagne Gold (`#E6CFA3`) dust/ember particles drift slowly upward. Toward `0.08–0.10`, faint carved silhouettes of the palace domes fade into view in the distance.
- **Typography & UI:**
  - `[INVITATION_SUBTITLE_PLACEHOLDER]` fades in at `0.01`.
  - `[FAMILY_SURNAME_PLACEHOLDER]` reveals at `0.03` with subtle letter-spacing settle.
  - Persistent minimal **Music Initiation Pill** ("Begin with Sound" / audio toggle) positioned unobtrusively so mobile & desktop browsers unlock audio on the visitor's first tap or scroll-button click.
  - Animated vertical **Scroll Indicator** ("Scroll to Enter the Palace") fades out smoothly once `progress > 0.04`.
- **Desktop vs. Mobile:**
  - *Desktop:* Wide crest framing with layered depth-of-field particles across `16:9`.
  - *Mobile:* Tighter central crest scale, particle count reduced by 55%, larger tap target for audio unlock.

---

### Scene 2 — Royal Palace Entrance (`0.10 – 0.24`)
- **Visual Composition:** The camera emerges from the mist onto an expansive, mirror-still forecourt reflecting the illuminated heritage destination palace. Manicured royal palms/cypress landscaping, carved sandstone jharokhas, tiered stone fountains, and warm uplighting along fluted columns frame the central grand entrance. Fresh jasmine and Deep Royal Maroon (`#4A0E1C`) rose garlands drape the upper archway.
- **Camera & Motion Beat:**
  - `0.10–0.18`: Smooth forward dolly across the reflecting courtyard along the central ceremonial carpet runner.
  - `0.18–0.24`: As the camera nears the monumental carved teak-and-brass entrance doors, both heavy door leaves swing smoothly inward (`0° → 78°`) driven directly by scroll progress, revealing the golden glow of the interior hall beyond.
- **Typography & UI:**
  - Subtle floating destination badge (`[VENUE_NAME]` — `[VENUE_CITY_REGION_PLACEHOLDER]`) appears briefly (`0.13–0.19`) in Warm Ivory (`#F5EFE6`).
- **Desktop vs. Mobile:**
  - *Desktop:* Low heroic angle capturing full palace facade width, flanking pavilions, and water reflections.
  - *Mobile:* Slightly elevated central dolly path (`+0.35m` Y) keeping the grand arch and opening doors centered within `9:16`.

---

### Scene 3 — Wedding Hall (`0.24 – 0.38`)
- **Visual Composition:** Passing through the parted doors, the visitor enters an opulent palace Durbar Hall: high coffered domes with gold leaf inlays, towering carved marble-and-sandstone pillars, cascading crystal-and-brass chandeliers, and symmetrical luxury floral installations in ivory and deep maroon.
- **Camera & Motion Beat:**
  - `0.24–0.29`: Sweeping entrance reveal lifting slightly to admire chandelier height and hall symmetry.
  - `0.29–0.38`: Gentle lateral arc around the central ceremonial seating/aisle, pausing smoothly on two architectural anchor planes where ceremonial details surface.
- **Typography & UI (Scroll-Anchored Beats):**
  - Beat A (`0.28–0.33`): **Ceremony Date & Time** (`[WEDDING_DATE_DISPLAY]`, `[WEDDING_TIME_DISPLAY]`, `[WEDDING_TIMEZONE_LABEL]`).
  - Beat B (`0.33–0.38`): **Venue & Multi-Event Schedule** (`[VENUE_NAME]`, `[VENUE_ADDRESS]`, `[EVENT_SCHEDULE_PLACEHOLDER]` cards with clean glassmorphic Dark Brown/Maroon backing).
- **Desktop vs. Mobile:**
  - *Desktop:* Dual-column split—3D hall architecture occupies left/center 60%, event typography floats cleanly over negative space on the right.
  - *Mobile:* Camera angles slightly down/right to create clean negative floor space in the lower 45% for readable stacked schedule cards.

---

### Scene 4 — Groom Room (`0.38 – 0.50`)
- **Visual Composition:** The camera glides toward an arched side portal off the main hall and enters the Royal Groom Suite: dark walnut paneling, Deep Royal Maroon (`#4A0E1C`) velvet seating, brass lantern sconces, an heirloom console displaying subtle traditional groom attire/turban silhouette props (abstracted/tasteful), and an ornate Antique Gold standing frame holding `[GROOM_PORTRAIT_PLACEHOLDER]`.
- **Camera & Motion Beat:**
  - `0.38–0.43`: Controlled doorway pass-through (preventing wall clipping via exact spline control points) with warm room interior blooming into focus.
  - `0.43–0.50`: Slow three-quarter push-in toward the framed Groom portrait.
- **Typography & UI:**
  - `[GROOM_FULL_NAME]` + ceremonial title (`[GROOM_TITLE_PLACEHOLDER]`).
  - `[GROOM_FAMILY_PLACEHOLDER]` (parents/grandparents lineage) revealed in staggered fade-up (`0.44–0.49`).
- **Desktop vs. Mobile:**
  - *Desktop:* Portrait framed on left third; family typography balanced on right third.
  - *Mobile:* Portrait centered in upper 55% of viewport; typography anchored cleanly in lower 35%.

---

### Scene 5 — Bride Room (`0.50 – 0.62`)
- **Visual Composition:** Exiting through an adjoining private veranda/archway, the camera enters the Royal Bridal Suite: Warm Ivory (`#F5EFE6`) carved plaster arches, sheer champagne silk drapes swaying gently in a breeze, brass urli bowls filled with floating rose petals and glowing diyas, and a richly carved gilt mirror/easel presenting `[BRIDE_PORTRAIT_PLACEHOLDER]`.
- **Camera & Motion Beat:**
  - `0.50–0.55`: Seamless corridor-to-suite entry sweep, framing sheer drapery parting softly to the sides.
  - `0.55–0.62`: Intimate slow push-in toward the Bride portrait with soft golden rim-light speculars.
- **Typography & UI:**
  - `[BRIDE_FULL_NAME]` + ceremonial title (`[BRIDE_TITLE_PLACEHOLDER]`).
  - `[BRIDE_FAMILY_PLACEHOLDER]` revealed cleanly (`0.56–0.61`).
- **Desktop vs. Mobile:**
  - *Desktop:* Asymmetric composition showcasing silk drapes and diya reflections alongside portrait.
  - *Mobile:* Tight portrait framing with high-contrast ivory-on-dark-scrim text card below.

---

### Scene 6 — Wedding Journey (`0.62 – 0.76`)
- **Visual Composition:** The camera steps out into a dramatic, open-sided royal colonnade corridor overlooking twilight palace gardens. Repeating sandstone cusped arches are wrapped in dense ivory jasmine and maroon rose garlands; brass hanging lanterns and floor diyas line a glowing travertine pathway that leads straight toward the illuminated outdoor mandap shimmering at the corridor's end.
- **Camera & Motion Beat:**
  - `0.62–0.76`: Continuous rhythmic glide down the colonnade aisle, slightly accelerating through the rhythmic repetition of arches before decelerating as the corridor opens onto the grand courtyard stage. Subtle rose-petal particles drift across the light beams.
- **Typography & UI:**
  - Brief poetic transition line (`[JOURNEY_QUOTE_PLACEHOLDER]`) centered lightly at `0.66–0.72`, leaving the perspective vanishing point unobstructed.
- **Desktop vs. Mobile:**
  - *Desktop:* Low-to-eye-level tracking shot (`1.45m` Y) emphasizing colonnade perspective depth.
  - *Mobile:* Narrower vertical framing (`FOV 62°`) centering the distant mandap glow like a natural proscenium.

---

### Scene 7 — Grand Couple Reveal (`0.76 – 0.89`)
- **Visual Composition:** The colonnade opens onto a breathtaking lakeside/courtyard **Destination Wedding Mandap & Grand Stage**: four intricately carved sandstone-and-gold pillars supporting a floral-draped canopy, suspended brass bells, warm golden chandeliers, a softly reflective water border, and palace battlements glowing in the twilight background. At the heart of the grand stage stands the hero couple showcase framing `[COUPLE_PORTRAIT_PLACEHOLDER]` in museum-grade warm key lighting.
- **Camera & Motion Beat:**
  - `0.76–0.81`: Grand reveal crane-up and gentle lateral arc revealing the full mandap scale against the night sky.
  - `0.81–0.89`: Settles into a majestic hero framing of the couple stage with gentle ambient breathing/orbit micro-motion.
- **Typography & UI:**
  - `[BRIDE_FULL_NAME] & [GROOM_FULL_NAME]` hero lockup.
  - `[WEDDING_MESSAGE_PLACEHOLDER]` blessing quote.
  - **Live Wedding Countdown** (`Days • Hours • Minutes • Seconds`) computed dynamically against `[WEDDING_DATETIME_ISO]` in `[WEDDING_TIMEZONE]`.
  - **"View Couple Memories" CTA Pill** launching the curated **Couple Memories Gallery** modal/drawer (pre-wedding photos, engagement photos, couple memories, and optional short videos—using client-provided assets only) without losing scroll position.
- **Desktop vs. Mobile:**
  - *Desktop:* Mandap centered/slightly left; hero title + live countdown + Memories trigger neatly stacked in balanced right/bottom-left editorial zones.
  - *Mobile:* Mandap framed in upper half; compact 4-cell countdown + "Couple Memories" button anchored in lower half.

---

### Scene 8 — Guest Interaction (`0.89 – 1.00`)
- **Visual Composition:** The camera pulls back slightly and rises to an elevated terrace pavilion angle (`0.89–0.95`), keeping the softly glowing mandap and palace reflections alive as a living, serene 3D backdrop (`0.95–1.00`).
- **Interactive Destination Finale (Strictly No RSVP):**
  1. **Couple Memories Gallery Access:** Direct button/preview strip to browse `[COUPLE_MEMORIES_MEDIA]` (photos + optional short videos).
  2. **Guest Wishes Section:** Elegant card where guests can read blessings and submit a personal wish (`Guest Name` + `Blessing/Wish Message` — **strictly NO attendance confirmation, NO guest count, NO RSVP fields**).
  3. **Get Directions:** Venue card displaying `[VENUE_NAME]` and `[VENUE_ADDRESS]` with a one-click **"Get Directions"** button opening Google Maps / Apple Maps directly to `[VENUE_LAT], [VENUE_LNG]`.
  4. **Thank-You Screen & Replay Experience:** `[THANK_YOU_MESSAGE_PLACEHOLDER]` paired with a prominent **"Replay Royal Journey"** button that smoothly resets music/scroll back to `Scene 1 (0.00)`.
- **Desktop vs. Mobile:**
  - *Desktop:* Multi-card luxury glassmorphic pavilion panel (`backdrop-filter: blur(16px)`, Dark Brown/Maroon tint with Antique Gold hairline borders) floating gracefully over the live illuminated mandap.
  - *Mobile:* Tabbed or vertically scrollable drawer sheet (Wishes / Memories / Directions / Replay) nested cleanly inside the final `0.89–1.00` scroll zone without breaking scroll lock or trapping touch gestures.
