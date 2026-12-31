# STAGE 2A — COMPLETE 8-SCENE ASSET SELECTION REPORT (VERIFIED)

> **Creative Direction:** **ROYAL LUXURY + AUTHENTIC TELUGU / SOUTH INDIAN TRADITIONAL WEDDING**  
> **Audit Status:** All URLs, `isDownloadable` flags, licenses, polygon counts, and thumbnail HTTP 200 statuses verified live against Poly Haven, ambientCG, and Sketchfab APIs (`ZERO` assets downloaded; `ZERO` Stage 1 files altered; `ZERO` assets marked approved).  
> **Visual Contact Sheet:** [ASSET_VISUAL_REVIEW.html](file:///d:/my%20projects/wedding%20project/ASSET_VISUAL_REVIEW.html)

---

## 1. Root-Cause Audit of Previous Preview & Link Failures

| Defect Found | Root Cause | Resolution Applied (No Silent Substitutions) |
| :--- | :--- | :--- |
| **Poly Haven 404s (`chandelier_01`, `arm_chair_01`, `sofa_01`, `lantern_01`)** | Poly Haven asset IDs are **case-sensitive** | Corrected to verified IDs: `Chandelier_01`, `ArmChair_01`, `Sofa_01`, `Lantern_01`, `WoodenTable_02` (all HTTP 200). |
| **Broken/404 Sketchfab UIDs (`9a910aa2...`, `0cda54e6...`, `7f310d64...`, `c3934f04...`, `a2ecfa23...`, `1a978255...`, `f9674656...`, `37fef15b...`, `ddd7672d...`, `6316279f...`, `26c5057b...`, `7cea777b...`)** | Search snippets truncated/corrupted hex UIDs | Replaced broken references transparently with live Sketchfab API-verified UIDs (`08bf16615d7945ac9f457ac6b359f584` for `Kerala Lamp LowPoly Nilavilakku`, `7f310d66a1ab485fa932d7f62e4e8b79` for `Puja Ghanti`, `37fef15fa378484085db6b8a5da4f523` for `Antique Unlit Brass Chandelier`, `0bb65a68c0c24a968d242a56d7f9ac39` for `Ornate Wooden Door`), and quarantined invalid UIDs in Group F. |
| **Misidentified UID (`05b419a8...`, `f5208903...`)** | UID belonged to a different model title/author | Corrected `05b419a8345c446ca7e1d631760cc3e5` to *Loka 02 — Bhuvar Kolam V2 | PAPP* (`consciousfractal`, `CC BY`) and `f5208903fc5b4919941bfaed0157561d` to *FREE Red Rose Bouquet 3D Model* (`Halabalo067`, `CC BY`). |
| **Non-Downloadable Models (`dl=False`)** | `Traditional Pillars from a south Indian home`, `Temple pillars from Kerala`, `Banana Tree (KailashHKanojia)`, `Lehariya Gate` | Flagged as **not downloadable (`dl=False`)**; identified verified downloadable (`dl=True`, `CC BY`) alternatives (`Hindu Temple Pillar`, `Banana Tree` by `DJMiddi`, `Banana Plant` by `evolveduk`) + Custom Blender kits. |
| **Blank Sketchfab Viewers on `file://`** | 10+ simultaneous WebGL `<iframe>` embeds exhausted GPU contexts | Replaced auto-loading iframes with verified direct `HTTP 200` `media.sketchfab.com` `<img>` thumbnails + **single-slot click-to-load `Inspect 3D ↻`** viewer. |

---

## 2. Classification Key (Per Scene A–F)

- **A. Verified Downloadable 3D Models** (`dl=True`, verified `CC0` / `CC BY 4.0`, HTTP 200 thumbnail)
- **B. Verified Textures & Materials** (`CC0` Poly Haven & ambientCG, HTTP 200 thumbnail)
- **C. Procedural Three.js Elements** (shaders, particles, water, reflections, lighting)
- **D. Custom Blender Modeling Required** (architectural shells, Telugu mandap, toranams, spun-brass props, retopology/decimation)
- **E. Client-Provided Assets Still Pending** (portraits, couple memories, music track, venue/date details)
- **F. Broken Links / Non-Downloadable / Unsuitable Assets** (explicitly quarantined, never hidden)

---

## 3. Scene-by-Scene Complete Asset Plan (All 8 Scenes)

### Scene 1 — Royal Invitation (`u: 0.00 – 0.10`)
- **A (3D Models):** None required externally (lightweight custom crest keeps Phase A boot `≤5 MB`).
- **B (Textures/Materials):** `Metal034` (Smooth Gold, `CC0`), `Metal007` (Antique Gold, `CC0`), `evening_museum_courtyard` HDRI (`CC0`).
- **C (Procedural Three.js):** Dark Brown (`#1E1410`) twilight atmospheric gradient backdrop, warm volumetric haze planes, Champagne Gold (`#E6CFA3`) drifting particle shader (`600` desktop / `240` mobile, disabled on `prefers-reduced-motion`), key/rim lighting rig, and engraved HTML/CSS/SVG invitation typography (`[FAMILY_SURNAME_PLACEHOLDER]`, `[INVITATION_SUBTITLE_PLACEHOLDER]`).
- **D (Custom Blender):** Extruded 3D Telugu royal monogram/crest (`1.4m × 1.4m`, `< 5k` tris, beveled Antique Gold PBR).
- **E (Client Pending):** `[FAMILY_SURNAME_PLACEHOLDER]`, `[INVITATION_SUBTITLE_PLACEHOLDER]`, `[CLIENT_MUSIC_TRACK_URL]`.
- **F (Quarantined):** None.

### Scene 2 — Royal Palace Entrance (`u: 0.10 – 0.24`)
- **A (3D Models):**
  - `Kerala Lamp LowPoly Nilavilakku` (`connect2vineeth`, `CC BY 4.0`, `1,950` faces, `dl=True`) — flanking steps & entrance.
  - `Lotus Golden Urli` (`Ankush4135`, `CC BY 4.0`, `37,692` faces, `dl=True` → **decimate to `≤12k` tris**).
  - `Ornate Wooden Door` (`pvdadhich11`, `CC BY 4.0`, `19,702` faces, `dl=True`) — culturally generic carved door (if selected over custom South Indian doors, split into hinged leaves, stain dark teak, add brass bosses).
  - `Banana Tree` (`DJMiddi`, `CC BY 4.0`, `3,332` faces, `dl=True`) or `Banana Plant` (`evolveduk`, `CC BY 4.0`, `4,402` faces, `dl=True`) — ceremonial entrance plantains.
  - `kolam model 1` (`neechalkaran`, `CC BY 4.0`, `26,856` faces, `dl=True`) — courtyard *muggu* reference/accent (or use procedural alpha decal).
  - `Fountain | Low Poly Stone Fountain` (`modelwala`, `CC BY 4.0`, `484,608` faces, `dl=True` → **mandatory decimate `≤25k` tris**).
  - `Marsh marigold flowers low-poly` (`elenaferfor`, `CC BY 4.0`, `3,006` faces, `dl=True`) — *banti* marigold garland base.
- **B (Textures/Materials):** `teak_veneer`, `granite_tile`, `large_sandstone_blocks`, `marble_01`, `velour_velvet` (maroon carpet `#4A0E1C`), `patterned_terracotta_tiling` (Poly Haven `CC0`); `Marble006` (pool border), `Bricks084`, `Metal034` (ambientCG `CC0`); `evening_museum_courtyard` / `twilight_sunset` HDRIs (`CC0`).
- **C (Procedural Three.js):** Reflecting pool water normal-ripple shader, warm *deepam* flame sprites, twilight sky dome, scroll-driven door hinge animation (`0° → 78°`).
- **D (Custom Blender):** **Complete South Indian Heritage Palace Exterior Kit** (modular facade bays `×6`, stepped Dravidian/Chettinad cornice parapets, grand entrance gate arch, entrance steps & courtyard pathways, carved teak/stone portico pillars, custom carved Chettinad/Telugu double teak doors alternative, mango-leaf *toranam* / *mamidi aaku* arch drape, baked uplight maps).
- **E (Client Pending):** `[VENUE_NAME]` & `[VENUE_CITY_REGION_PLACEHOLDER]`.
- **F (Quarantined):** `Lehariya Gate` (`dl=False`, Rajasthani), `Mughal Palace` (`404` + cartoon), `Banana Tree (KailashHKanojia)` (`dl=False`), `Brass Pot 02` (rustic cooking-pot handles).

### Scene 3 — Wedding Hall (`u: 0.24 – 0.38`)
- **A (3D Models):**
  - `Hindu Temple Pillar` (`rushatgames`, `CC BY 4.0`, `162,904` faces, `dl=True` → **decimate to `≤18k` tris**, instanced `×12`) or `Hindu Temple Pillar` (`enentee`, `CC BY 4.0`, `161,841` faces, `dl=True` → **decimate to `≤18k` tris**).
  - `Puja Ghanti – Traditional Indian Ritual Bell` (`akshay-chavan`, `CC BY 4.0`, `68,716` faces, `dl=True` → **decimate to `≤8k` tris**, instanced).
  - `Chandelier_01` (`Kirill Sannikov`, `CC0`, `26,860` polys) or `Chandelier_02` (`21,514` polys, `CC0`) — European heritage chandeliers (use only paired with South Indian brass bells/carved pillars; mobile LOD `~12k`).
  - `brass_vase_03` (`2,616` polys, `CC0`) & `brass_vase_04` (`2,760` polys, `CC0`) — aisle floral pedestal urns (`×6`).
  - `Sofa_01` (`Kirill Sannikov`, `CC0`, `4,101` polys) — outer arcade lounge seating (`×4`, re-skinned in Maroon `#4A0E1C` silk-velvet).
  - `FREE Red Rose Bouquet 3D Model` (`Halabalo067`, `CC BY 4.0`, `17,006` faces, `dl=True` → decimate/bake for urns).
- **B (Textures/Materials):** `Marble012`, `marble_01`, `teak_veneer`, `velour_velvet` (Kanchipuram maroon drapery), `Metal034`, `Metal007` (`CC0`).
- **C (Procedural Three.js):** Floating golden dust motes, subtle emissive chandelier crystal shimmer, HTML/CSS glassmorphic Date/Time/Venue/Schedule cards anchored to camera beats.
- **D (Custom Blender):** **Complete Durbar Hall Architectural Shell** (`18m × 24m × 11m` coffered dome, inlaid marble floor, perimeter arches, Kanchipuram-style silk wall drapes, Cycles baked GI lightmaps, pillar decimation/LODs).
- **E (Client Pending):** `[WEDDING_DATE_DISPLAY]`, `[WEDDING_TIME_DISPLAY]`, `[WEDDING_TIMEZONE_LABEL]`, `[VENUE_NAME]`, `[VENUE_ADDRESS]`, `[EVENT_SCHEDULE_PLACEHOLDER]`.
- **F (Quarantined):** `Traditional Pillars from a south Indian home` (`dl=False`), `Temple pillars from Kerala` (`dl=False`), `Manor Brass Chandelier` (`404`), `ceramic_vase_01` (modern minimal).

### Scene 4 — Groom Room (`u: 0.38 – 0.50`)
- **A (3D Models):**
  - `ClassicConsole_01` (`Kirill Sannikov`, `CC0`, `7,566` polys) — heritage dressing console (replaces rustic `WoodenTable_02`).
  - `ArmChair_01` (`Kirill Sannikov`, `CC0`, `5,626` polys) — re-skinned in Maroon silk-velvet + gold piping.
  - `Ottoman_01` (`Caspian Fortune`, `CC0`, `4,240` polys) — matching dressing ottoman.
  - `carved_wooden_elephant` (`Greg Zaal`, `CC0`, `2,752` polys) — authentic Indian heritage table accent.
  - `fancy_picture_frame_02` (`Rob Tuytel, Rico Cilliers`, `CC0`, `35,102` polys → **decimate mobile LOD to `~12k` tris**; nest inside custom teakwood arch) or `fancy_picture_frame_01` (`938` polys, `CC0`).
  - `ornate_mirror_01` (`James Ray Cock`, `CC0`, `14,246` polys) — dressing mirror (`Scene 4` dressing area).
- **B (Textures/Materials):** `rosewood_veneer_02`, `teak_veneer`, `Wood051`, `velour_velvet`, `Metal034` (`CC0`).
- **C (Procedural Three.js):** Key-light cone dust particles, dedicated `2800K` portrait spotlight, `[GROOM_PORTRAIT_PLACEHOLDER]` framed plane (`4:5`), lineage typography overlay.
- **D (Custom Blender):** **Complete Groom Suite Architectural Room** (`7m × 8m × 4.2m` rosewood/teak paneling, `2.6m × 3.8m` arched doorway, lattice *jali* window, dressing alcove, baked lightmaps, South Indian teakwood portrait arch molding).
- **E (Client Pending):** `[GROOM_PORTRAIT_PLACEHOLDER]` (`4:5` photo), `[GROOM_FULL_NAME]`, `[GROOM_FAMILY_PLACEHOLDER]`.
- **F (Quarantined):** `WoodenTable_02` (rustic rural table), `modern_arm_chair_01` (modern Scandinavian).

### Scene 5 — Bride Room (`u: 0.50 – 0.62`)
- **A (3D Models):**
  - `ornate_mirror_01` (`James Ray Cock`, `CC0`, `14,246` polys) — bridal dressing vanity mirror (adorn crest with custom *malle* jasmine garland).
  - `ClassicNightstand_01` (`Kirill Sannikov`, `CC0`, `2,002` polys) or `ClassicConsole_01` (`CC0`) — bridal dressing console.
  - `Lotus Golden Urli` (`Ankush4135`, `CC BY 4.0`, decimated `≤12k` tris) + `Kerala Lamp LowPoly Nilavilakku` (`connect2vineeth`, `CC BY 4.0`, `1,950` faces).
  - `fancy_picture_frame_02` (`CC0`, shared with Scene 4) — `[BRIDE_PORTRAIT_PLACEHOLDER]` frame.
  - `CC0 Star Jasmine` (`ffishAsia-and-floraZia`, `CC0`, `588,517` raw faces) / `The Flower of Jasminum sambac` (`zoufuxian`, `CC BY 4.0`, `75,333` raw faces) → **bake into `≤300`-tri *malle* jasmine garland strips**.
- **B (Textures/Materials):** `Fabric030` (sheer champagne silk base), `rosewood_veneer_02`, `teak_veneer`, `marble_01`, `velour_velvet`, `Metal034` (`CC0`).
- **C (Procedural Three.js):** Vertex-shader silk curtain breeze ripple (disabled on reduced motion), diya shimmer, `[BRIDE_PORTRAIT_PLACEHOLDER]` plane (`4:5`), family typography overlay.
- **D (Custom Blender):** **Complete Bridal Suite Architectural Room** (`7m × 8m × 4.2m` scalloped Warm Ivory plaster & carved teak arches, animated curtain meshes, custom carved rosewood/ivory-gold Kanchipuram-silk bridal *diwan* replacing `vintage_day_bed`, jasmine garland dressing-mirror drape, baked `2900K` lightmaps).
- **E (Client Pending):** `[BRIDE_PORTRAIT_PLACEHOLDER]` (`4:5` photo), `[BRIDE_FULL_NAME]`, `[BRIDE_FAMILY_PLACEHOLDER]`.
- **F (Quarantined):** `vintage_day_bed` (worn/sagging rustic quilt), `brass_pot_02` (rustic cooking pot).

### Scene 6 — Wedding Journey Corridor (`u: 0.62 – 0.76`)
- **A (3D Models):**
  - `brass_diya_lantern` (`Bhargav Kubal`, `CC0`, `12,742` polys) — hanging arch lanterns (`×7` instanced).
  - `Traditional Indian Brass Oil Lamp` (`@ahha.akhil`, `CC BY 4.0`, `1,500,000` raw faces → **retopo `≤1.5k` tris**, `×14` instanced) OR `Kerala Lamp LowPoly Nilavilakku` (`1,950` faces, `CC BY`).
  - `Hindu Temple Pillar` (`rushatgames` / `enentee`, decimated `≤18k` tris, `CC BY`) — pillar relief reference/module.
  - `Marsh marigold flowers low-poly` (`3,006` faces, `CC BY`) + baked `CC0 Star Jasmine` garlands.
- **B (Textures/Materials):** `large_sandstone_blocks`, `Bricks084`, `teak_veneer`, `granite_tile`, `Marble012`, `Metal007` (`CC0`).
- **C (Procedural Three.js):** Pendulum lantern micro-sway, shader-based diya flame flicker (zero real-time point lights), drifting rose/jasmine petal particles, poetic transition quote.
- **D (Custom Blender):** **Complete Colonnade Architectural Bay (`×7` Instanced)** (`3.6m × 26m` corridor, carved South Indian pillars, coffered/wooden-beam ceiling, inlaid granite/marble floor border, spiraled floral garlands).
- **E (Client Pending):** Optional `[JOURNEY_QUOTE_PLACEHOLDER]`.
- **F (Quarantined):** `Lantern_01` (rustic colonial style), `Merigold Yellow` (`404`), `Golden Ritual Lamp` (`404`), `Jali Old Indian House` (`404`).

### Scene 7 — Grand Couple Reveal and Mandap (`u: 0.76 – 0.89`)
- **A (3D Models):**
  - `Kerala Lamp LowPoly Nilavilakku` (`1,950` faces, `CC BY`) — flanking stage steps.
  - `Puja Ghanti – Traditional Indian Ritual Bell` (`68,716` faces → decimate `≤8k` tris, `CC BY`) — hanging mandap brass bells (`×8` instanced).
  - `brass_vase_03` (`2,616` polys, `CC0`) — corner stage floral urns (`×4`).
  - `Chandelier_01` (`CC0`, optional center canopy accent).
  - `fancy_picture_frame_02` (`CC0`, shared) or custom carved gold arch — framing `[COUPLE_PORTRAIT_PLACEHOLDER]`.
  - `Marsh marigold flowers low-poly` + baked `CC0 Star Jasmine` + `FREE Red Rose Bouquet` (decimated).
- **B (Textures/Materials):** `Marble012` (stepped dais), `Marble006` (reflecting pool rim), `velour_velvet` (maroon stage runner `#4A0E1C`), `Fabric030` (champagne canopy silk), `teak_veneer`, `Metal034` (`CC0`).
- **C (Procedural Three.js):** Reflecting pool water ripples, subtle step-edge cove glow, twilight sky horizon, Live Wedding Countdown (`Days/Hours/Min/Sec` in `[WEDDING_TIMEZONE]`), Couple Reveal lockup & "View Couple Memories" trigger.
- **D (Custom Blender):** **Complete Telugu Traditional Mandap & Raised Wedding Dais** (`6.5m × 6.5m × 5.8m` 4-pillar carved mandap, dense jasmine/marigold/rose canopy, hanging floral strings, `8m × 5m × 0.45m` stepped marble dais, couple portrait arch). *Zero invented ritual props.*
- **E (Client Pending):** `[COUPLE_PORTRAIT_PLACEHOLDER]`, `[BRIDE_FULL_NAME]`, `[GROOM_FULL_NAME]`, `[WEDDING_DATETIME_ISO]`, `[WEDDING_TIMEZONE]`, `[WEDDING_MESSAGE_PLACEHOLDER]`, `[COUPLE_MEMORIES_MEDIA]`.
- **F (Quarantined):** `potted_plant_01` (`96k` tris generic indoor plant).

### Scene 8 — Guest Interaction (`u: 0.89 – 1.00`)
- **A (3D Models):** Reuses Scene 7's illuminated Mandap & Stage seen from an elevated terrace pavilion angle (`x: 4.5, y: 4.4, z: -40`) — zero extra heavy geometry required!
- **B (Textures/Materials):** `Marble012`, `Marble006`, `Metal034` (terrace balustrade & frame trims), `evening_museum_courtyard` HDRI (`CC0`).
- **C (Procedural Three.js & React/DOM Composition):**
  - Elevated 3D terrace camera pose keeping the glowing mandap & reflecting pool alive behind a refined glassmorphic Dark Brown/Maroon pavilion UI deck.
  - **Couple Memories Gallery Layout:** Swipeable lightbox + photo frames + optional short MP4/WebM video player (client-provided assets only).
  - **Guest Wishes Area:** Read & submit congratulatory blessings (`Guest Name`, optional city/relation, `Wish Message`) — **strictly NO RSVP, attendance confirmation, or guest count**.
  - **Get Directions Presentation:** Venue card + one-tap Google Maps & Apple Maps launcher using actual `[VENUE_LAT], [VENUE_LNG]` and `[VENUE_ADDRESS]`.
  - **Thank-You & Replay Composition:** `[THANK_YOU_MESSAGE_PLACEHOLDER]` + **"Replay Royal Journey"** reset to `u = 0.00`.
- **D (Custom Blender):** Optional low-poly foreground terrace parapet/balustrade framing (`≤3k` tris) in `wedding_stage_dais.glb`.
- **E (Client Pending):** `[COUPLE_MEMORIES_MEDIA]`, `[VENUE_NAME]`, `[VENUE_ADDRESS]`, `[VENUE_LAT]`, `[VENUE_LNG]`, `[THANK_YOU_MESSAGE_PLACEHOLDER]`.
- **F (Quarantined):** None (explicitly excludes all RSVP forms/tables).
