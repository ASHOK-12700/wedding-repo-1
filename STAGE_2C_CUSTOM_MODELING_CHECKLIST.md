# Stage 2C — Custom Blender Modeling Checklist & Briefs (`CBM-01` – `CBM-09`)

**Project:** Royal Destination Wedding Invitation (Telugu / South Indian Traditional)  
**Source of Truth:** [STAGE_2B_CUSTOM_MODELING_PLAN.md](file:///d:/my%20projects/wedding%20project/STAGE_2B_CUSTOM_MODELING_PLAN.md) & [CAMERA_AND_SCROLL_PLAN.md](file:///d:/my%20projects/wedding%20project/CAMERA_AND_SCROLL_PLAN.md)  
**Production Directory:** `assets-pipeline/custom-blender-models/` -> `assets-pipeline/optimized-exports/` -> `public/assets/models/`  
**Environment Check:** `blender` CLI was not found on local PATH (`0` of `9` custom models built yet; all briefs verified & queued).

---

## Global Authoring Standards (All 9 Briefs)
- **Units & Axes:** Blender `1 unit = 1 meter`, Y-up on GLB export (`+Y Up` enabled), grounded cleanly with floor plane at `Y = 0.0`.
- **Cultural Constraint:** Strictly **Royal Luxury Telugu / South Indian** architectural proportions (stepped Dravidian cornices, carved teakwood panels, lotus/kalasha brackets, *jali* latticework). **Zero Rajasthani/Mughal onion domes** on hero structures, and **zero unconfirmed ritual props**.
- **Color Palette Anchor:** Antique Gold `#C59B43`, Deep Royal Maroon `#4A0E1C`, Warm Ivory `#F5EFE6`, Dark Brown `#1E1410`, Subtle Champagne Gold `#E6CFA3`.
- **Downloaded Material Inputs Available Now (`public/assets/materials/`):** `ph_sandstone_blocks_08`, `ph_patterned_terracotta_tiling`, `ph_marble_mosaic_tiles`, `ph_teak_veneer`, `ph_rosewood_veneer1`, `ph_dark_paneled_wood`, `ph_herringbone_parquet`, `ph_crepe_satin`, `ph_crepe_georgette`, `ph_floral_jacquard`, `ph_quatrefoil_jacquard_fabric`, `ph_velour_velvet`, `acg_Metal048A`, `acg_Marble021`, `acg_Travertine009`, `acg_Tiles074`, `acg_Plaster001` + `5` downloaded `1K` HDRIs (`public/assets/environment/`).

---

## Custom Blender Production Checklist (`9` Pending Builds)

- [ ] **`CBM-01` — Telugu Royal Crest & Ornamental Arch Frame (`Scene 1`)**
  - Target Output: `public/assets/models/invitation/royal_telugu_crest.glb` | Anchor `(0, 2.2, +64.5m)` | Budget: `≤8k` desktop / `≤3.5k` mobile | Carved lotus + mango-leaf filigree using `acg_Metal048A`.
- [ ] **`CBM-02` — Palace Gatehouse & Entrance Courtyard Forecourt (`Scene 2`)**
  - Target Output: `public/assets/models/palace/palace_exterior_kit.glb` | Anchor `(0, 0, +36m)` | Budget: `≤28k` / `≤14k` | Sandstone grand steps, water basins, `2.6m × 3.8m` clear doorway framing `Ornate Wooden Door`, UV2 Cycles lightmap.
- [ ] **`CBM-03` — Grand Wedding Hall Shell (`Scene 3`)**
  - Target Output: `public/assets/models/wedding-hall/wedding_hall_shell.glb` | Span `Z: +26m → -24m` | Budget: `≤45k` / `≤20k` | Coffered ceiling (`Chandelier_02`/`03` mounts), inlaid `acg_Marble021` + `ph_marble_mosaic_tiles`, West (`X=-9m, Z=-4m`) & East (`X=+9m, Z=-18m`) `2.6m × 3.8m` suite portals, North exit portal.
- [ ] **`CBM-04` — Groom Suite Architectural Enclosure (`Scene 4`)**
  - Target Output: `public/assets/models/groom-room/groom_suite_shell.glb` | Anchor `(-9m, 0, -4m)` | Budget: `≤22k` / `≤10k` | `ph_teak_veneer`, `ph_dark_paneled_wood`, `ph_herringbone_parquet`, *jali* lattice window, sized for `ClassicConsole_01`, `ArmChair_01`, `Ottoman_01`, `brass_candleholders`.
- [ ] **`CBM-05` — Bride Suite Architectural Enclosure (`Scene 5`)**
  - Target Output: `public/assets/models/bride-room/bride_suite_shell.glb` | Anchor `(+9m, 0, -18m)` | Budget: `≤24k` / `≤11k` | `acg_Plaster001` scalloped ivory arches, `ph_crepe_satin` silk canopy valance, vanity niche, `1K` `2900K` lightmap.
- [ ] **`CBM-06` — Modular Royal Corridor Bay (`Scene 6` × `6` Instanced)**
  - Target Output: `public/assets/models/corridors/corridor_arch_bay.glb` | Axis `Z: -26m → -46m` (`4.33m` pitch) | Budget: `≤7.5k` / `≤3.8k` per bay (`1` draw call) | Houses instanced `lantern_chandelier_01`, trimmed in `acg_Travertine009` & `acg_Tiles074`, framing vista directly into Scene 7 Mandap.
- [ ] **`CBM-07` — Hero Telugu *Kalyana Mandapam* & Dais Rotunda (`Scene 7` — CRITICAL HERO)**
  - Target Output: `public/assets/models/mandap/mandap_canopy.glb` & `wedding_stage_dais.glb` | Anchor `(0, 0, -56m)` | Budget: `≤48k` / `≤22k` combined | 3-step `acg_Marble021` dais (`1.1m` height), 4 Dravidian-heritage pillars, stepped *vimana*-inspired Telugu canopy truss (`ph_floral_jacquard` & floral drapes), dual couple photo pedestals. **Strictly Telugu traditional; zero Rajasthani domes or unconfirmed rituals.**
- [ ] **`CBM-08` — Heritage Terrace Overlook Pavilion & Gallery Wall (`Scene 8`)**
  - Target Output: `public/assets/models/terrace/terrace_overlook.glb` | Anchor `(Z = -66m)` | Budget: `≤18k` / `≤8.5k` | Curved `ph_sandstone_blocks_08` balustrade overlooking Mandap + arc wall holding `5–7` `4:3` Gallery Frames. **Strictly NO RSVP structures.**
- [ ] **`CBM-09` — Unified Antique Brass Portrait & Memory Frame Kit (`Scenes 4, 5, 7, 8`)**
  - Target Output: `public/assets/models/decorations/portrait_frame_hero.glb` | Budget: `≤2.2k` / `≤900` | Clean `3:4` Hero Portrait & `4:3` Gallery variants with `#4A0E1C` velvet mat (`ph_velour_velvet`), `acg_Metal048A` fillet, and unstretched `[0..1]` UV0 photo planes.
