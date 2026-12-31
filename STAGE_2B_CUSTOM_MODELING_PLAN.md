# Stage 2B — Custom Blender Modeling, Optimization & Procedural Asset Plan

**Project:** Royal Destination Wedding Invitation (Telugu / South Indian Traditional)  
**Target Formats:** `GLB` (`Draco` or `Meshopt` geometry compression + embedded `KTX2` textures where applicable)  
**Purpose:** Define exact Blender authoring scopes, Sketchfab decimation/remesh targets, texture reuse pools, and Three.js procedural systems prior to Stage 2C production.

---

## 1. Custom Blender Architectural Shells & Hero Models

External repositories provide rich props and materials, **not** unified camera-navigable Telugu palace geometry. The following 9 custom Blender deliverables close every architectural and hero cultural gap while sharing one unified `1K–2K` PBR + Lightmap pipeline:

| ID | Deliverable Name | Target Scenes | Poly Budget (Desktop / Mobile) | Required Craft & Details | Lighting & UV Bake Strategy |
|---|---|---|---|---|---|
| **CBM-01** | **Telugu Royal Crest & Ornamental Arch Frame** | Scene 1 | `8,000` / `3,500` tris | Sculpted lotus-and-mango-leaf filigree crest (`#C59B43` antique gold bezel), centered around client surname typography | Tangent normal map baked from high-poly sculpt (`1K`) + `Metal048A` |
| **CBM-02** | **Palace Gatehouse & Entrance Courtyard Forecourt** | Scene 2 | `28,000` / `14,000` tris | Tiered sandstone entrance stairs, shallow lotus reflecting water strip, carved gate portico housing `Ornate Wooden Door` (`2.6m × 3.8m`), planter ledges | Cycles twilight bounce + warm courtyard diya GI lightmap (`UV2` `2K` desktop / `1K` mobile) |
| **CBM-03** | **Grand Wedding Hall Shell** | Scene 3 | `45,000` / `20,000` tris | Coffered royal ceiling bays, perimeter plinths, upper balcony cornice, oblique *jali* screens concealing West (`X=-9m`) and East (`X=+9m`) `2.6m × 3.8m` suite portals | Cycles baked chandelier warmth (`2K` UV2) + tiled `Marble021` & `Marble Mosaic Tiles` |
| **CBM-04** | **Groom Suite Architectural Enclosure** | Scene 4 | `22,000` / `10,000` tris | Teak-wainscoted luxury dressing chamber, recessed *jali* window glowing with warm courtyard light, raised portrait display alcove (`3:4` frame) | `1K` Cycles UV2 + shared `Teak Veneer` & `Herringbone Parquet` |
| **CBM-05** | **Bride Suite Architectural Enclosure** | Scene 5 | `24,000` / `11,000` tris | Champagne-ivory plastered arches, silk canopy ceiling valance, vanity spotlight niche, dedicated `3:4` Bride portrait wall frame | `1K` Cycles UV2 + shared `Plaster001` & `Crepe Satin` |
| **CBM-06** | **Corridor Modular Colonnade Bay (×6 Instanced)** | Scene 6 | `7,500` / `3,800` tris (per bay, `1` draw call!) | Single symmetrical arched structural rib, coffered overhead beam, raised runner plinth aligning cleanly at `4.33m` intervals toward Scene 7 | Shared seamless UV1 + tiled trim sheet (`Travertine009`, `Tiles074`) |
| **CBM-07** | **Hero Telugu *Kalyana Mandapam* & Dais Rotunda** | Scene 7 | `48,000` / `22,000` tris | **Highest hero priority:** Stepped raised marble dais (`1.1m` elevation), 4 South Indian carved pillars, ornamental stepped *vimana*-inspired floral canopy truss, dual couple photo pedestals, semi-open sandstone rotunda wall | `2K` hero Cycles lightmap (`UV2`) capturing warm overhead canopy + *nilavilakku* uplighting |
| **CBM-08** | **Destination Terrace Overlook Pavilion** | Scene 8 | `18,000` / `8,500` tris | Curved sandstone balustrade, open pergola/terrace beams overlooking the glowing Mandap, gently curved 3D Memories Gallery exhibition wall (`5–7` framed slots) | `1K` UV2 + reuses Scene 2/7 `Sandstone Blocks 08` & `Rosewood Veneer` |
| **CBM-09** | **Unified Portrait & Memory Frame Kit** | Scenes 4, 5, 7, 8 | `2,200` / `900` tris (base module) | Two aspect ratios (`3:4` Hero Portrait, `4:3` Gallery Frame) with inner antique brass fillet & velvet mat (`#4A0E1C`) so client photos drop into clean flat UV0 planes | Single `512px` gold trim texture shared across all frames (`InstancedMesh`) |

---

## 2. Mandatory Optimization Plan for Heavy External Models

No raw high-poly Sketchfab model may enter `public/assets/` unmodified. Every flagged asset below requires Blender pre-processing before export:

| Verified External Asset | Raw Face Count | Target `LOD0` (Desktop) | Target `LOD1` (Mobile) | Optimization Technique |
|---|---:|---:|---:|---|
| `3D Mysore Palace India` (`0b1eb56...`) | `324,086` | `≤ 65,000` tris | `≤ 25,000` tris | Strip interior hidden faces; planar decimate background facade; bake diffuse atlas (`1K` KTX2) |
| `Hindu Temple Pillar` (`3603511...` / `d9c4f06...`) | `162,904` / `161,841` | `≤ 18,000` tris | `≤ 6,500` tris | Bake high-poly stone carvings onto clean base cylinder/capital normal map (`1K`); use `InstancedMesh` (`1` draw call) |
| `Mali-malai` Jasmine Garland (`dd909c3...`) | `358,236` | `≤ 4,500` tris/strand | `≤ 1,600` tris/strand | Bake jasmine bud cluster normal + alpha onto curved catenary cross-planes / low-poly cylinder |
| `FLOEWR GARLAND- toran` (`da8fc66...`) | `205,875` | `≤ 6,500` tris | `≤ 2,200` tris | Bake flower cluster volume to normal-mapped garland strip + alpha petal fringes |
| `CC0 Star Jasmine` (`73579ba...`) | `588,517` | `≤ 3,500` tris/cluster | `≤ 1,200` tris/cluster | Convert dense individual petals to baked alpha billboard sprayers for Scene 5 & 7 bouquets |
| `Low Poly Stone Fountain` (`93aff8d...`) | `484,608` | `≤ 14,000` tris | `≤ 6,000` tris | Remesh/decimate water basin + sculpted tiers; bake edge normal detail (`1K`) |
| `Puja Ghanti` (`7f310d6...`) | `68,716` | `≤ 6,000` tris | `≤ 2,400` tris | Decimate handle reliefs into normal map; instance all hanging bells |
| `Lotus Golden Urli` (`7ff5a34...`) | `37,692` | `≤ 8,000` tris | `≤ 3,200` tris | Smooth lathe retopo on bowl + preserve lotus petal silhouette cleanly |
| `Brass Candleholders` (`Poly Haven`) | `41,936` | `≤ 8,000` tris | `≤ 3,500` tris | Use Poly Haven `1K` GLTF LOD or apply `0.2` Blender Decimate modifier |
| `Brass Vase 01` (`Poly Haven`) | `21,440` | `≤ 5,000` tris | `≤ 2,000` tris | Export `1K` GLTF mesh variant |
| `Victorian` / `French Vanity` (`0bef89a...` / `b4193e4...`) | `22.5k` / `27.5k` | `≤ 15,000` tris | `≤ 7,500` tris | Remove unseen back panels; merge drawer hardware into single trim material |
| `Chandelier_02` / `Chandelier_03` (`Poly Haven`) | `21.5k` / `29.3k` | `≤ 10,000` tris | `≤ 4,500` tris | Replace high-subdivision refractive crystal beads with crisp specular/env-mapped prism cards on mobile |

---

## 3. Procedural Three.js & Instanced Systems (Zero External Model Searches)

To preserve GPU frame times and eliminate needless asset bloat, build these elements procedurally in R3F / Three.js:

1. **Mango-Leaf *Toranam* (*Maamidi Aaku*) Generator:** Curve-placed `THREE.InstancedMesh` leaf pairs + alternating marigold beads generated from doorway lintel bounding coordinates (`Scene 2`, `Scene 3`, `Scene 6`). Total triangle cost across the entire palace: `~4,000` tris (`2` draw calls).
2. **Telugu *Muggu* / *Kolam* Floor Decals:** Crisp vector-drawn alpha + subtle roughness contrast map generated onto an offscreen canvas (`1024px`) and projected onto `y = 0.004` decals at threshold zones (`Scene 2`, `Scene 6`, `Scene 7`).
3. **Diya / *Nilavilakku* Animated Flame Sprites:** Single shared `InstancedMesh` billboard quad with custom GLSL noise flicker (`uTime` uniform) + additive warm halo, completely replacing expensive per-lamp dynamic `PointLight`s.
4. **Royal Golden Dust & Celebration Embers:** Custom `ShaderMaterial` `Points` system (`600` particles desktop / `220` mobile) colored in `#E6CFA3` and `#C59B43` with scroll-velocity parallax.
5. **Conditional Mirror Reflection (`Scene 4` & `Scene 5`):** Desktop uses a capped `512×512` `MeshReflectorMaterial` inside dressing-table mirror frames; Mobile disables secondary render target passes and falls back to subtle env-mapped gilded glass tint to protect 60fps stability.

---

## 4. Shared Texture Reuse & Atlas Discipline

Every custom shell and re-skinned Poly Haven furniture piece pulls from a locked pool of **12 shared `KTX2` material sets** so GPU texture memory never spikes during scroll transitions:
- **Palace Stone & Floor (4):** `Sandstone Blocks 08`, `Marble021`, `Marble Mosaic Tiles`, `Travertine009`
- **Heritage Wood (3):** `Teak Veneer`, `Rosewood Veneer 1`, `Herringbone Parquet`
- **Royal Silk & Plaster (3):** `Crepe Satin` (ivory/champagne tinted), `Floral Jacquard` (`#4A0E1C` maroon tinted), `Plaster001`
- **Ceremonial Metals (2):** `Metal048A` (Antique Gold `#C59B43` & Brass variants) + custom `1K` Baked Floral/Mango Leaf Atlas
