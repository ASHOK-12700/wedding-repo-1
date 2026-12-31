# Stage 2B — Missing Assets, Cultural Gaps & Unresolved Environment Report

**Project:** Royal Destination Wedding Invitation (Telugu / South Indian Traditional)  
**Purpose:** Explicitly document every structural environment, culturally authentic prop, and client deliverable that does **not** exist as a ready-to-use, commercially safe, performance-budgeted external 3D download—and specify the exact resolution strategy.

---

## 1. Summary of Missing Complete 3D Environments

> **Core Finding:** No single free or `CC0`/`CC BY 4.0` external 3D asset on Sketchfab, Poly Haven, ambientCG, or open GitHub repositories provides a unified, scroll-navigable **Telugu / South Indian luxury destination palace complex** matching our Stage 1 connected spline (`Z = +68m` → `Z = -66m`, `2.6m × 3.8m` arched doorways, and unobstructed sightlines).

| Scene | What Is Missing Ready-Made | Closest External Partial Match Found | Why External Match Is Insufficient | Recommended Resolution |
|---|---|---|---|---|
| **Scene 1 — Royal Invitation** | Custom Telugu royal floral/temple-arch emblem & filigree bezel | None (European crests break cultural direction) | Generic heraldic shields look European rather than Telugu royal | **Custom Blender Modeling** (`Crest` & `Filigree Arch`, `≤8k` tris) + Three.js GLSL embers |
| **Scene 2 — Royal Palace Entrance** | High-detail close-range Dravidian-luxury destination wedding gatehouse, grand steps & entrance portico (`Z = +36m`) | `3D Mysore Palace India` (`324k` faces, `CC BY`) & `South Indian House` (`1.82M` faces, `CC BY`) | Mysore Palace is built as a distant skyline landmark (low close-range doorway UV density); South Indian House is `1.82M` faces and closed-plan | **Hybrid:** Keep decimated `3D Mysore Palace India` as distant vista (`LOD2` `≤65k`) + build **Custom Blender Gatehouse & Portico Forecourt** (`≤28k` tris) using verified `Ornate Wooden Door` & decimated `Hindu Temple Pillar` |
| **Scene 3 — Grand Wedding Hall** | Complete photorealistic Telugu royal banquet/wedding hall shell with matching West/East room portals (`X = ±9m`) | `Dharbarhall` (`32.5k` faces, `CC BY`) | `Dharbarhall` has fixed floorplan and unaligned exit portals; material micro-detail needs verification in 3D viewer | **Custom Blender Hall Shell** (`≤45k` tris) with Cycles lightmaps + Poly Haven `Chandelier_02`/`03`, `Sofa_01` (re-skinned maroon silk), and decimated `Hindu Temple Pillar` |
| **Scene 4 — Groom Room** | Luxury South Indian teak-and-gold groom preparation suite enclosure (`X = -9m, Z = -4m`) | None (External modern bedrooms violate luxury heritage aesthetic) | Existing room props (`Antique Wardrobe`, `ClassicConsole_01`, `Carved Wooden Elephant`) have no architectural room shell | **Custom Blender Suite Shell** (`≤22k` tris, teak wainscoting + *jali* window + `2.6m × 3.8m` portal) + verified heirloom props |
| **Scene 5 — Bride Room** | Ivory-gold bridal suite enclosure with silk *pattu* alcove drapes & mirror spotlight bay (`X = +9m, Z = -18m`) | None | Verified furniture props (`Victorian dressing table` / `Late 1800s Vanity`, `Antique Wardrobe`) need a coherent South Indian palace shell | **Custom Blender Bridal Shell** (`≤24k` tris) + vertex/baked silk drapes (`crepe_satin` / `crepe_georgette`) + decimated `Mali-malai` jasmine garlands |
| **Scene 6 — Wedding Journey Corridor** | Continuous `26m` six-bay colonnade directly opening into an exterior/semi-open Mandap rotunda (`Z = -26m → -46m`) | None | External corridors lack modular repeating bay dimensions aligned with `CAMERA_AND_SCROLL_PLAN.md` | **Custom Blender Single Modular Bay (`≤7.5k` tris) × 6 `InstancedMesh` bays** + decimated `Hindu Temple Pillar`, `Nilavilakku`, `Lantern Chandelier_01`, and procedural jasmine/marigold curtains |
| **Scene 7 — Grand Couple Reveal & Telugu Mandap** | Hero realistic 4-pillar Telugu *Kalyana Mandapam*, carved canopy, raised marble dais, and palace rotunda (`Z = -56m`) | `puja mandap` (`1,574` faces, `CC BY`) | At `1,574` faces, `puja mandap` looks toy-like/low-poly and fails realistic destination-wedding standards | **Custom Blender Hero Telugu Mandap** (`≤48k` tris total with dais & rotunda) dressed with optimized `Mali-malai`, `Marsh marigold`, `Kerala Nilavilakku`, `Lotus Urli`, and `Puja Ghanti` |
| **Scene 8 — Guest Interaction** | Cohesive destination palace terrace pavilion overlooking the Scene 7 Mandap | `Open Pavilion` (`5.8k`), `Wooden veranda` (`44.7k`), `Wooden Gable Gazebo` (`5.3k`) | Wooden veranda/gazebo lean rustic-European/cottage rather than matching Telugu sandstone & teak palace walls | **Custom Blender Terrace Overlook Wing (`≤18k` tris)** sharing Scene 2/7 sandstone & rosewood textures + `Sofa_01`, decimated `Stone Fountain`, and procedural 3D gallery frames |

---

## 2. Missing Telugu-Specific Decorative Models (And Non-Search Resolution)

Because these items are either unavailable at reasonable polygon budgets or structurally simple to generate cleanly, we stop searching externally and resolve them via **Procedural Three.js** or **Focused Blender Modeling**:

1. **Fresh Mango-Leaf Toranam (*Maamidi Aaku Toranam*):**
   - *Gap:* Verified Sketchfab `FLOEWR GARLAND- toran` (`205,875` faces) focuses heavily on marigold balls rather than crisp *maamidi aaku* mango leaves; `mango3d` (`313k` faces) is a heavy single fruit scan.
   - *Fix:* **Procedural Three.js `InstancedMesh`** leaf cards bent along arch/door lintel splines using a single custom-painted `512px` mango leaf + marigold cluster texture atlas (`≤4k` tris across all doorways combined).
2. **Telugu *Muggu* / *Kolam* Threshold Art:**
   - *Gap:* `kolam model 1` (`26,856` faces) is unnecessarily dense as 3D extruded tubes for flat floor chalk powder.
   - *Fix:* **Custom High-Res Alpha + Normal Decal (`2` tris)** or **Procedural 2D Canvas Vector Pattern** stamped directly onto sandstone/marble floor shaders in Scenes 2, 6, and 7.
3. **Brass *Pournakumbham* / Ceremonial Coconut-Kalasham Vessels (If Confirmed):**
   - *Gap:* Sketchfab `kalash` searches returned unrelated rifle models (`Kalashnikov`).
   - *Fix:* Wait for client ritual confirmation; if approved, sculpt in **Blender** using simple lathe geometry (`≤1,800` tris per vessel + procedural mango leaf collar).
4. **Hero Portrait & Gallery Frames (Scenes 4, 5, 7, 8):**
   - *Gap:* External frames vary wildly in aspect ratio and trim finish, causing stretched client photographs.
   - *Fix:* **Blender Modular Frame Set (`1` square/portrait `3:4` frame + `1` gallery `4:3` frame)** sized cleanly to fit client media aspect ratios without cropping or distortion.

---

## 3. Assets Flagged as Unverified or Rejected

| Asset / Source | Reason Flagged | Action Required Before Use |
|---|---|---|
| CGTrader Search Results (Pillars / Mandap / Nilavilakku) | `UNVERIFIED` (Exact direct URLs, commercial rights, format, polycount unconfirmed via API) | Treat as excluded unless the user provides direct verified purchase/license links |
| `South Indian House` (`1,818,933` faces) | Exceeds entire mobile + desktop scene budget (`4×` total desktop limit!) | Extract carved pillar sub-mesh only and retopo in Blender (`≤12k`), or skip completely |
| `Traditional Indian Brass Oil Lamp` (`1,500,000` faces) | Extremely high triangle count for a prop | Prefer verified `1,950`-face `Kerala Lamp LowPoly Nilavilakku` (`08bf16615d7945ac9f457ac6b359f584`) |
| `Mali-malai` (`358,236` faces) & `CC0 Star Jasmine` (`588,517` faces) | Dense botanical micro-mesh | Bake normal/alpha clusters onto `≤5k`-tri catenary ropes/garlands in Blender before export |

---

## 4. Pending Client-Provided Assets (Mandatory Blockers Before Launch)

Nothing below may be invented, auto-generated, or substituted with stock people/songs:

1. **Couple Identity & Copy:** Groom name, Bride name, family surnames, parent/elder welcome lines, and wedding invitation verse/blessing.
2. **Event Schedule & Countdown Target:** Exact wedding *Muhurtham* date, start time, timezone (e.g., `Asia/Kolkata` / IST), pre-events (if any), and venue display name.
3. **Hero Portraits (3+):** High-resolution Groom solo portrait (`Scene 4`), Bride solo portrait (`Scene 5`), and Couple portrait(s) (`Scene 7`).
4. **Couple Memories Media (`Scene 8`):** Engagement / pre-wedding photographs and optional short highlight videos.
5. **Wedding Venue Location (`Scene 8` Get Directions):** Verified street address, Google Maps URL, and exact latitude/longitude coordinates.
6. **Ceremonial Music Track:** Client-provided instrumental or vocal audio file (`MP3`/`AAC` + `OGG`) with usage clearance.
7. **Telugu Ceremony Specifics (Strict Cultural Boundary):** Confirmation of whether specific *mandapam* props (*jeelakarra-bellam*, *talambralu* bowls, *agni kundam*, *pournakumbham*) should be visually displayed on the Scene 7 dais.
