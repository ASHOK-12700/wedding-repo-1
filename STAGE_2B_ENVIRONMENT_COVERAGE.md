# Stage 2B — Environment Coverage & Spatial Continuity Plan

**Project:** Royal Destination Wedding Invitation (Telugu / South Indian Traditional)  
**Coordinate System:** Single continuous Y-up metric world (`1 Three.js unit = 1 meter`), synchronized with Stage 1 `CAMERA_AND_SCROLL_PLAN.md`.  
**Approval State:** **UNAPPROVED — Planning & Review Only**

---

## 1. End-to-End Spatial Continuity (Scenes 1 → 8)

To guarantee a seamless, non-teleporting cinematic film across all eight scroll chapters, every structural shell docks onto one master palace axis along `-Z` with standardized **2.6m wide × 3.8m tall carved teak/sandstone arched apertures**.

```
[Scene 1: Z = +68m] Dark Twilight Crest & Golden Embers (Palace Silhouette ahead in fog)
        │  Scroll 0.00 → 0.14 (Open exterior approach)
        ▼
[Scene 2: Z = +36m] Royal Palace Entrance Courtyard & Portico (Doors open at 0.20)
        │  Scroll 0.14 → 0.22 (Pass through 2.6m × 3.8m Ornate Teak Doors)
        ▼
[Scene 3: Z = +10m] Grand Wedding Hall (Coordinated Marble & Carved Pillars, X: ±12m)
        ├─── West Portal (X = -4.5m → -9.0m, Z = -4.0m) ──► [Scene 4: Groom Suite]
        │      Camera curves smoothly in (0.38–0.49) and backs into main hall axis
        ├─── East Portal (X = +4.5m → +9.0m, Z = -18.0m) ─► [Scene 5: Bride Suite]
        │      Camera curves smoothly in (0.49–0.61) and glides back to center axis
        ▼  Scroll 0.61 → 0.72 (North Axis Arch at Z = -26m)
[Scene 6: Z = -26m → -46m] 6-Bay Floral Royal Colonnade Corridor (Framed vista directly onto Mandap)
        │  Scroll 0.72 → 0.85 (Emerge into twilight Courtyard Rotunda)
        ▼
[Scene 7: Z = -56m] Grand Couple Reveal & 4-Pillar Telugu Kalyana Mandapam
        │  Scroll 0.85 → 1.00 (Ascend gently to overlook terrace at south-west rim / Z = -66m)
        ▼
[Scene 8: Z = -66m] Destination Terrace Pavilion (Memories Wall, Wishes, Directions, Replay)
```

### Key Architectural Sightline & Occlusion Rules
1. **Hall → Suites (`Scenes 3–5`):** Side portals (`2.6m × 3.8m`) sit behind oblique carved screen walls (*jali* dividers) so Suite 4 and Suite 5 can stream in **Phase B/C** without exposing void edges from the center hall.
2. **Corridor → Mandap (`Scenes 6–7`):** The `26m` six-bay corridor terminates in a double-height archway intentionally framing the illuminated Scene 7 Telugu Mandap at `Z = -56m` from the moment the camera enters Scene 6 (`scroll = 0.62`), creating genuine cinematic anticipation.
3. **Mandap → Terrace (`Scenes 7–8`):** Scene 8 sits on a raised sandstone overlook veranda connected via wide curved steps behind the Mandap perimeter, preserving the glowing *mandapam* in the background behind the thank-you and memories framing.

---

## 2. Complete A–G Scene Coverage Matrix

| Scene | A. Complete Env | B. Architectural Modules | C. Verified Props | D. Lighting & PBR | E. Procedural Three.js | F. Custom Blender | G. Client Content | Visual Review Ready? |
|---|---|---|---|---|---|---|---|---|
| **1. Royal Invitation** | Shared twilight sky dome + far palace silhouette | Custom crest & ornamental filigree arch | `Nilavilakku` (`1.9k` faces) subtle rim accent | `Metal048A`, `Dikhololo Night` HDRI | GLSL golden ember particle field (`220–600` pts) | Royal Telugu floral crest + gold border (`≤8k` tris) | Surnames, monogram, invitation text | **Ready (Client text pending)** |
| **2. Royal Palace Entrance** | Distant vista `3D Mysore Palace India` (`LOD2 ≤65k`) + Custom Portico Courtyard | `Ornate Wooden Door` (`19.7k`), `Hindu Temple Pillar` (`18k` decimated) | `Nilavilakku`, `Lotus Golden Urli`, `Banana Tree/Plant`, `FLOEWR Toran` | `Sandstone Blocks 08`, `Patterned Terracotta`, `Venice Sunset` / `Kiara 1 Dawn` | Instanced *Maamidi Aaku* mango-leaf toran strips, threshold *muggu* decal, diya flames | Portico steps, arch gatehouse, planter walls (`≤28k` tris) | Venue welcome signage (if used) | **Ready for Review (Custom Shell Needed)** |
| **3. Grand Wedding Hall** | Custom Hall Shell (`Dharbarhall` inspected as layout ref only) | `Hindu Temple Pillar` (opt 2 `≤15k` instanced), Coffered ceiling | `Chandelier_02`/`03`, `Puja Ghanti`, `Sofa_01`, `ArmChair_01`, `Ottoman_01` | `Marble Mosaic Tiles`, `Marble021`, `Floral Jacquard` (`#4A0E1C` tint), `Velour Velvet` | Catenary marigold/jasmine bay garlands, floating hall dust motes | Hall walls, coffered ceiling, West/East `2.6m × 3.8m` portal frames (`≤45k` tris) | Wedding date, *Muhurtham* time, venue name, event details | **Ready for Review (Custom Shell Needed)** |
| **4. Groom Room** | Custom Groom Suite Shell (No standalone env exists) | Carved teak wainscoting & arched portal | `Antique Wardrobe` (`8.4k`/`2.4k`), `ClassicConsole_01`, `Carved Wooden Elephant`, `Brass Candleholders`, `Pooja Thali` | `Teak Veneer`, `Dark Paneled Wood`, `Herringbone Parquet`, `Metal048A` | Conditional planar mirror shader (`512px` desktop / static tint mobile) | Suite room enclosure + `3:4` Hero Groom Portrait Frame (`≤25k` tris) | Groom portrait, name, family lineage | **Ready for Review (Custom Shell + Client Photo Needed)** |
| **5. Bride Room** | Custom Bridal Suite Shell (No standalone env exists) | Ivory plaster arches & silk canopy alcoves | `Victorian dressing table` / `French Vanity`, `Antique Wardrobe` (`9.2k`), `Mali-malai` (baked), `Star Jasmine`, `Throw Pillows`, `Brass Vase 02` | `Crepe Satin`, `Crepe Georgette`, `Velour Velvet`, `Plaster001` | Gently animated silk veil drift (desktop) + floral cluster cards | Bridal suite enclosure + `3:4` Hero Bride Portrait Frame (`≤27k` tris) | Bride portrait, name, family lineage | **Ready for Review (Custom Shell + Client Photo Needed)** |
| **6. Wedding Journey Corridor** | Custom Modular Bay (`1` bay × `6` `InstancedMesh` bays) | Repeated `Hindu Temple Pillar` (`≤12k`), optional museum lintel relief | `Nilavilakku`, `Lantern Chandelier_01`, `Brass Vase 01`/`03`, `FLOEWR Toran`, `Marsh Marigold` | `Tiles074`, `Travertine009`, `Marble Mosaic Tiles` | Repeated hanging flower curtain strips, procedural gold *muggu* runner, baked glow sprites | Single modular corridor bay + end Vista Portal (`≤10k` unique tris) | None (pure visual anticipation) | **Ready for Review (Custom Modular Bay Needed)** |
| **7. Grand Couple Reveal & Mandap** | Custom Telugu *Kalyana Mandapam* + Courtyard Rotunda | 4 Carved Hero Pillars (`18k` decimated or custom Dravidian), stepped dais | `Kerala Nilavilakku`, `Puja Ghanti`, `Lotus Urli`, `Banana Tree`, `Carved Plate`, `Brass Goblets`, `Mali-malai` (baked), `Marsh Marigold` | `Marble021`, `Floral Jacquard`, `Crepe Satin`, `Metal048A`, `Venice Sunset` | Rising golden celebration embers + instanced jasmine roof canopy | Hero 4-pillar Telugu Mandap, floral truss canopy, dual couple frames (`≤54k` tris) | Couple portraits, wedding message, wedding date + timezone (countdown) | **CRITICAL GAP: Custom Mandap + Client Media Pending** |
| **8. Guest Interaction** | Custom Heritage Terrace Overlook (Eval `Open Pavilion` as ref) | Sandstone balustrade & garden pavilion columns | `Sofa_01`, `Brass Vase 04`, `Antique Ceramic Vase`, decimated `Stone Fountain` (`≤14k`) | Reuses `Sandstone Blocks 08`, `Rosewood Veneer`, `Dikhololo Night` | Curved 3D Memories Gallery frame arc + celebratory gold motes | Terrace wing & curved display wall (`≤18k` tris) — **NO RSVP geometry** | Pre-wedding / engagement photos, short videos, venue GPS/address, audio track | **Ready for Review (Custom Terrace + Client Media Needed)** |

---

## 3. Progressive Streaming & Performance Budgets

Following `TECHNICAL_ARCHITECTURE.md` Phases A–D and `3D_ASSET_REQUIREMENTS.md` strict caps:

| Metric | Desktop Budget (Stage 1 Target) | Mobile Budget (Stage 1 Target) | Stage 2B Allocation Strategy |
|---|---:|---:|---|
| **Simultaneous Active Triangles** | `≤ 450,000` tris | `≤ 180,000` tris | Phase eviction unloads `Scene 1–2` exterior once camera clears Hall portal (`Z < +2m`); distance LOD swaps `Hindu Temple Pillar` & `Mali-malai` |
| **Simultaneous Draw Calls** | `≤ 110` calls | `≤ 55` calls | All pillars, lamps, chandeliers, vases, and corridor bays use `THREE.InstancedMesh`; architecture merged per lightmap group |
| **VRAM Texture Pool** | `≤ 256 MB` | `≤ 120 MB` | Shared material library across all 8 scenes (`Crepe Satin`, `Teak Veneer`, `Sandstone_08`, `Marble021`, `Metal048A`) encoded in `KTX2` (`ETC1S` / `UASTC`) |
| **Payload Download Phases** | Phase A `≤4 MB` (S1–S2), Phase B `≤8 MB` (S3), Phase C `≤6 MB` (S4–S6), Phase D `≤8 MB` (S7–S8 + gallery) | Scaled via `1K` textures & `LOD1` GLBs (`~45%` smaller) | Draco/Meshopt compression; client video & high-res gallery fetched strictly on Phase D scroll trigger |

---

## 4. Scene Readiness Verdict

- **Ready for Visual Review (`STAGE_2B_VISUAL_REVIEW.html`):** **All 8 scenes** have verified reference imagery, curated `CC0` PBR materials, verified `CC0`/`CC BY 4.0` props, and explicit custom/procedural fallback specs.
- **Blocked on Custom Blender Production (Stage 2C):** Architectural shells (Scenes 2 forecourt, 3 hall, 4 & 5 suites, 6 corridor bay, **7 Hero Telugu Mandap**, 8 terrace), royal Telugu crest, and decimation/baking of dense Sketchfab scans (`3D Mysore Palace India`, `Hindu Temple Pillar`, `Mali-malai`, `FLOEWR GARLAND- toran`, `Stone Fountain`).
- **Blocked on Client Delivery:** All couple photography, names, dates, venue coordinates, music track, and confirmation of Scene 7 dais ritual props.
