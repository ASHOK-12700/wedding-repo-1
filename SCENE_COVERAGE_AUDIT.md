# STAGE 2A — SCENE COVERAGE AUDIT (ALL 8 SCENES)

> **Audit Date:** 2026-12-27  
> **Cultural Direction:** Royal Luxury + Authentic Telugu / South Indian Traditional Wedding  
> **Purpose:** Explicitly report completeness across all 8 storyboard scenes, distinguish verified external assets vs. custom Blender builds vs. pending client deliverables, and surface all remaining blockers before Stage 2B.

---

## 1. Executive Coverage Status Table

| Scene | Storyboard Title | External Props & Materials Ready? | Complete Room/Environment Coverage | Overall Stage 2A Status | Remaining Blockers / Action Required |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **1** | **Royal Invitation** | **Yes** (`Metal034`, `Metal007`, `evening_museum_courtyard` `CC0`) | Procedural Three.js backdrop/particles + Custom Blender extruded Telugu crest | **Complete (Pending Client Copy/Audio)** | 1. Client `[FAMILY_SURNAME_PLACEHOLDER]` & `[INVITATION_SUBTITLE_PLACEHOLDER]`<br>2. Client `[CLIENT_MUSIC_TRACK_URL]` |
| **2** | **Royal Palace Entrance** | **Yes** (`Nilavilakku`, `Lotus Golden Urli`, `Ornate Wooden Door` / custom, `Banana Tree`, `kolam model 1`, `Stone Fountain`, `Marigold`, `CC0` wood/stone) | Custom Blender South Indian Palace Exterior Kit + Mango-leaf *toranam* + courtyard reflecting pool | **Architecture Custom-Dependent (Pending Approval)** | 1. User asset approval<br>2. Blender custom Palace Facade, *Toranam*, and decimation of Fountain (`484k→25k`) & Urli (`37k→12k`)<br>3. Client `[VENUE_NAME]` |
| **3** | **Wedding Hall** | **Yes** (`Hindu Temple Pillar`, `Puja Ghanti`, `Chandelier_01`/`02`, `brass_vase_03`, `Sofa_01`, `Red Rose Bouquet`, `CC0` marble/teak/velvet) | Custom Blender Durbar Hall Shell (`18m×24m×11m`) + Cycles GI lightmaps + `×12` instanced carved pillars | **Architecture Custom-Dependent (Pending Approval)** | 1. User approval (confirm `Chandelier_01` vs pure Indian brass chandeliers)<br>2. Blender Hall Shell + decimation of `Hindu Temple Pillar` (`162k→18k`) & `Puja Ghanti` (`68k→8k`)<br>3. Client Date/Time/Schedule |
| **4** | **Groom Room** | **Yes** (`ClassicConsole_01`, `ArmChair_01`, `Ottoman_01`, `carved_wooden_elephant`, `ornate_mirror_01`, `fancy_picture_frame_02`, `CC0` rosewood/teak) | Custom Blender Groom Suite (`7m×8m×4.2m`) w/ `2.6×3.8m` portal & dressing alcove | **Architecture Custom-Dependent (Pending Client Photo)** | 1. User approval<br>2. Blender Groom Suite Shell + maroon silk re-skin<br>3. Client `[GROOM_PORTRAIT_PLACEHOLDER]` & `[GROOM_FAMILY_PLACEHOLDER]` |
| **5** | **Bride Room** | **Yes** (`ornate_mirror_01`, `ClassicNightstand_01`, `Lotus Golden Urli`, `Nilavilakku`, `CC0 Star Jasmine`, `Jasminum sambac`, `Fabric030`) | Custom Blender Bridal Suite (`7m×8m×4.2m`), animated silk curtains & custom Kanchipuram-silk bridal *diwan* | **Architecture Custom-Dependent (Pending Client Photo)** | 1. User approval<br>2. Blender Bridal Suite + custom *diwan* + jasmine strip bake (`588k→300` tris)<br>3. Client `[BRIDE_PORTRAIT_PLACEHOLDER]` & `[BRIDE_FAMILY_PLACEHOLDER]` |
| **6** | **Wedding Journey Corridor** | **Yes** (`brass_diya_lantern`, `Traditional Indian Brass Oil Lamp`, `Hindu Temple Pillar`, `CC0 Star Jasmine`, `Marsh Marigold`, `CC0` sandstone/granite) | Custom Blender Colonnade Arch Bay (`×7` instanced) + coffered beam ceiling + floor *muggu*/granite border | **Architecture Custom-Dependent (Pending Approval)** | 1. User approval<br>2. Blender Colonnade Bay + heavy retopo of `Brass Oil Lamp` (`1.5M→1.5k` tris) |
| **7** | **Grand Couple Reveal & Mandap** | **Yes** (`Nilavilakku`, `Puja Ghanti`, `brass_vase_03`, `fancy_picture_frame_02`, `Marsh Marigold`, `CC0 Star Jasmine`, `Marble012`, `velour_velvet`) | Custom Blender Telugu Mandap (`6.5×6.5×5.8m`) + stepped marble dais (`8×5×0.45m`) + React Live Countdown | **Architecture Custom-Dependent (Pending Client Media/Date)** | 1. User approval + confirmation of whether any specific Telugu mandap props should be added<br>2. Blender Mandap & Stage build<br>3. Client `[COUPLE_PORTRAIT_PLACEHOLDER]`, `[WEDDING_DATETIME_ISO]`, `[WEDDING_TIMEZONE]` |
| **8** | **Guest Interaction** | **Yes** (Reuses Scene 7 Mandap & Stage + `Marble012`/`Metal034` balustrade + React UI Pavilion) | Elevated terrace 3D backdrop + Couple Memories Gallery, Guest Wishes (no RSVP), Get Directions, Thank-You & Replay | **Ready for UI Build (Pending Client Media/Venue)** | 1. Client `[COUPLE_MEMORIES_MEDIA]` (photos + optional short videos)<br>2. Client `[VENUE_ADDRESS]`, `[VENUE_LAT]`, `[VENUE_LNG]`<br>3. Confirm Guest Wishes storage choice (static vs Firestore wishes-only) |

---

## 2. Summary of Gaps Resolved in This Audit

1. **All 8 Scenes Now Explicitly Covered:** Previously `Scene 1` and `Scene 8` lacked dedicated visual review sections and full environment/UI breakdowns. Both now have complete asset, procedural, custom-Blender, and client-pending specifications.
2. **Broken & Non-Downloadable Assets Identified & Replaced Transparently:**
   - Fixed 4 case-sensitive Poly Haven 404s (`Chandelier_01`, `ArmChair_01`, `Sofa_01`, `Lantern_01`).
   - Replaced 12 broken/404 Sketchfab UIDs and 4 `dl=False` Sketchfab models with **live API-verified `dl=True`, `CC0`/`CC BY 4.0`, HTTP 200-thumbnail models** (including `Kerala Lamp LowPoly Nilavilakku` at `1,950` faces, `Lotus Golden Urli`, `Hindu Temple Pillar`, `Puja Ghanti`, `Banana Tree` at `3,332` faces, `CC0 Star Jasmine`, `Marsh marigold`, and `ClassicConsole_01`).
3. **Complete Room Strategy Enforced:** No scene relies solely on floating props; every interior/exterior scene (`Scenes 2–7`) pairs verified external hero props with a complete modular Blender architectural shell and baked GI lightmaps.

---

## 3. Remaining Blockers Before Asset Download & Stage 2B

1. **User Visual Review & Approval:** Explicit sign-off on [ASSET_VISUAL_REVIEW.html](file:///d:/my%20projects/wedding%20project/ASSET_VISUAL_REVIEW.html) (specifically Group B European-leaning items like `Chandelier_01`, `ArmChair_01`, `Sofa_01`, `ornate_mirror_01`, `fancy_picture_frame_02` vs. pure custom South Indian Blender replacements).
2. **Blender Optimization & Modeling Effort (Stage 2B):** Heavy Sketchfab models (`Brass Oil Lamp` 1.5M faces, `Stone Fountain` 484k faces, `CC0 Star Jasmine` 588k faces, `Hindu Temple Pillar` 162k faces, `Puja Ghanti` 68k faces) must go through Blender decimation/baking + `gltf-transform` Draco/KTX2 compression before web integration.
3. **Client Content & Media Delivery (Can proceed with typed placeholders in Stage 2B if approved, or populate directly):** Portraits (`4:5`), Couple Memories photos/videos, Wedding Music track, Venue address & GPS coordinates, Wedding Date/Timezone, and Couple/Family names.
