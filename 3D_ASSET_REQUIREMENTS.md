# 3D ASSET REQUIREMENTS & REALISTIC ART DIRECTION

> **Core Strategy:** Modular heritage architecture kitbashing + GPU instancing + baked lighting. Rather than building 8 disconnected heavy scenes, all 8 environments compose a single unified luxury palace estate, maximizing texture reuse and VRAM efficiency across desktop and mobile.

---

## 1. Environment-by-Environment Art Direction

### 1.1 Palace Exterior (`Scene 2`)
- **Architecture:** Indo-Saracenic / Rajasthani luxury heritage palace facade featuring three-tiered symmetrical elevation, carved cusped arches (*mehrab*), overhanging *chhajjas* (eaves), fluted sandstone columns, domed *chhatris* along the roofline, flanked by manicured destination resort courtyards and a central dark-stone reflecting pool.
- **Materials & Textures:**
  - Warm Jodhpur/Makrana sandstone (`Roughness: 0.72–0.85`, subtle micro-pitting normal map).
  - Carved white-ivory marble trim (`Subtle specular sheen, Roughness: 0.28–0.40`).
  - Reflecting pool water plane (low-cost planar normal ripple + subtle sky/palace reflection).
  - Travertine courtyard paving with recessed brass border strips.
- **Lighting:** Blue-hour twilight sky dome (`#181D2B` zenith to `#3B2822` horizon) paired with warm `2700K` architectural wall-washers uplighting every arch and column base.
- **Decorations:** Tiered stone fountains, manicured cypress/date-palm silhouettes, carved brass standing lamps (*mashals*), fresh ivory jasmine and Deep Royal Maroon rose garlands tracing the central portico.
- **Camera Angles:** Low heroic wide approach (`y: 2.0m → 1.8m`) tracking centrally over the ceremonial maroon carpet runner.
- **Required 3D Models:** Modular facade bay (instanced ×6), corner *chhatri* dome pavilion (instanced ×2), tiered fountain, palm/cypress foliage cards/low-poly trunks, ceremonial carpet strip, exterior floral garland arch.
- **Animation Requirements:** Subtle water normal scroll, gentle flame flicker shader on *mashal* torches, slight breeze sway on palm fronds (desktop only).

### 1.2 Entrance Doors (`Scene 2 → Scene 3 Transition`)
- **Architecture:** Monumental double-leaf arched royal portal (`3.4m wide × 4.8m tall`) recessed within a deeply carved stone architrave.
- **Materials & Textures:**
  - Aged Dark Brown Burma teak wood (`Roughness: 0.48`, rich wood-grain normal & cavity AO).
  - Hammered Antique Gold/brass bosses, lotus medallions, and heavy ring knockers (`Metalness: 0.90`, `Roughness: 0.28`).
- **Lighting:** Warm interior hall glow spilling outward through the widening gap as the doors part; brass specular rim from exterior portico sconces.
- **Decorations:** Symmetrical fresh marigold/jasmine *toran* (doorway festoon) draped across the top lintel; paired brass *urli* bowls flanking the threshold.
- **Camera Angles:** Slow forward push-in framing the carved brass bosses at eye level before gliding cleanly through the opened threshold.
- **Required 3D Models:** Left & right hinged door leaves (pivot-aligned at outer jambs), carved arch frame, brass *toran* floral drape, flanking *urli* bowls.
- **Animation Requirements:** Scroll-linked hinge rotation (`0° → 78°` outward/inward swing synchronized to `u ∈ [0.185, 0.235]`).

### 1.3 Grand Wedding Hall (`Scene 3`)
- **Architecture:** High-ceilinged royal Durbar Hall (`18m × 24m × 11m height`), perimeter arcades of double-height carved pillars, central coffered dome with recessed gold-leaf ribs, polished inlaid marble floor.
- **Materials & Textures:**
  - Polished Warm Ivory marble with geometric Antique Gold brass inlay strips (`Roughness: 0.16–0.24`).
  - Gold-leaf dome ribs (`Metalness: 0.88`, `Roughness: 0.30`).
  - Deep Royal Maroon velvet acoustic drapery panels set behind perimeter arches.
- **Lighting:** Baked global illumination lightmaps capturing warm chandelier bounce + 2–3 real-time point/spot accents highlighting central floral pedestals.
- **Decorations:** Three tiered crystal-and-brass chandeliers, tall pedestal floral urns (roses, hydrangeas, tuberoses), luxury lounge seating clusters along outer bays, warm uplights at every pillar base.
- **Camera Angles:** Grand upward entrance reveal sweeping into a smooth lateral arc past the central floral aisle, creating clean screen-space pockets for event date/time/venue cards.
- **Required 3D Models:** Hall shell (modular wall/dome bays), fluted carved pillar (instanced ×12), grand crystal-brass chandelier (hero + 2 instanced), floral urn pedestal (instanced ×6), velvet banquet sofa set (instanced ×4).
- **Animation Requirements:** Subtle chandelier crystal glint (bloom/emissive modulation), gentle drifting golden dust motes.

### 1.4 Corridors — Wedding Journey (`Scene 6`)
- **Architecture:** Open-sided luxury colonnade walkway (`3.6m wide × 26m long`) connecting the royal suites to the lakeside/courtyard mandap, rhythmic series of 7 sandstone cusped arches opening onto twilight gardens on one side and carved palace wall niches on the other.
- **Materials & Textures:**
  - Honed travertine/sandstone floor (`Roughness: 0.38`) catching warm diya reflections.
  - Carved sandstone arch masonry and lattice *jali* screens casting warm geometric shadows.
- **Lighting:** Rhythmic pools of warm `2400K` lantern light along the ceiling + low floor-level diya glow lines guiding the eye down the perspective axis.
- **Decorations:** Hanging pierced-brass Moroccan/Rajasthani lanterns suspended from each arch apex, dense floral garlands spiraled around columns, recessed wall niches holding brass diyas, scattered rose petals along walkway edges.
- **Camera Angles:** Smooth, steady central tracking shot (`y: 1.55m`) aligned to the vanishing point where the illuminated mandap glows ahead.
- **Required 3D Models:** Repeating colonnade arch bay (instanced ×7), hanging brass lantern (instanced ×7), floor diya cluster (instanced ×14), spiraled pillar floral garland (instanced ×7).
- **Animation Requirements:** Gentle pendulum sway (`±1.5°`) on hanging lanterns, subtle emissive candle flicker via vertex/fragment shader (zero per-diya real-time lights), slow petal/spark drift.

### 1.5 Groom Room (`Scene 4`)
- **Architecture:** Intimate royal gentleman's heritage suite (`7m × 8m × 4.2m`) accessed via an arched teak doorway off the main hall; wood-paneled wainscoting, arched wall alcoves, herringbone timber/marble border flooring.
- **Materials & Textures:**
  - Dark walnut/teak paneling (`#1E1410`, satin lacquer `Roughness: 0.35`).
  - Deep Royal Maroon tufted velvet armchair & bolster cushions (`Sheen/Roughness: 0.78`).
  - Antique Gold picture frame & brushed brass sconce hardware.
- **Lighting:** Moody, editorial warm key light (`2800K`) illuminating `[GROOM_PORTRAIT_PLACEHOLDER]`, soft ambient sconce fill, subtle cool moonlight rim from a lattice window.
- **Decorations:** Ornate full-height Antique Gold easel/standing frame displaying `[GROOM_PORTRAIT_PLACEHOLDER]`, carved console table with brass tray, crystal decanter prop, subtle heirloom *safa*/brocade textile accent folded neatly on an ottoman.
- **Camera Angles:** Controlled doorway entry gliding smoothly into a three-quarter push-in toward the portrait frame (`FOV 40°` desktop / `52°` mobile).
- **Required 3D Models:** Suite room shell + doorway arch, ornate portrait frame + `PlaneGeometry` photo receiver, velvet armchair, console table, brass wall sconce (instanced ×4), subtle decorative props.
- **Animation Requirements:** Static architectural grace; gentle light-dust motes in the key-light cone.

### 1.6 Bride Room (`Scene 5`)
- **Architecture:** Luminous, romantic royal bridal suite (`7m × 8m × 4.2m`) with scalloped ivory plaster arches, recessed vanity alcove, and a breezy veranda opening toward the garden corridor.
- **Materials & Textures:**
  - Warm Ivory lime-plaster walls (`#F5EFE6`, `Roughness: 0.65`) with delicate gold hand-painted border motifs.
  - Translucent Champagne Gold sheer silk curtains (`Transmission/Alpha-blended double-sided`, subtle weave normal).
  - Hammered brass *urli* bowls and antique gilt mirror/easel frame.
- **Lighting:** Soft, flattering golden-hour/candlelight illumination (`2900K`) with luminous bounce off ivory walls, creating a soft romantic glow around `[BRIDE_PORTRAIT_PLACEHOLDER]`.
- **Decorations:** Grand carved Antique Gold frame presenting `[BRIDE_PORTRAIT_PLACEHOLDER]`, sheer champagne drapes framing the entry, floral arrangement of white jasmine, blush/ivory roses, and maroon accents, floating candle *urli* bowl.
- **Camera Angles:** Smooth archway entry parting past sheer drapery into an intimate push-in centering the Bride portrait.
- **Required 3D Models:** Bridal suite shell, sheer curtain drapes (2 hero meshes), ornate gilt portrait frame + photo receiver, tufted ivory daybed/settee, brass *urli* with floating petals & candles.
- **Animation Requirements:** Subtle vertex-shader breeze ripple on sheer silk curtains (disabled under `prefers-reduced-motion`).

### 1.7 Wedding Mandap (`Scene 7`)
- **Architecture:** Open-air luxury destination mandap (`6.5m × 6.5m × 5.8m`) elevated over a tranquil reflecting terrace overlooking the palace silhouette; four heavily carved sandstone-and-gold columns supporting a multi-tiered domed canopy draped in champagne silk and lush florals.
- **Materials & Textures:**
  - Carved ivory-sandstone columns with Antique Gold leaf capitals.
  - Flowing Champagne Gold & Warm Ivory sheer canopy textiles.
  - Dense layered floral canopy clusters (ivory mogra/jasmine strings, deep maroon & blush roses).
- **Lighting:** Dramatic twilight hero lighting—warm interior mandap chandelier & uplights contrasting against deep indigo twilight sky and subtle rim light outlining the canopy silhouette.
- **Decorations:** Suspended floral strings (jasmine curtain tassels), hanging brass temple bells, four corner floral pillars, sacred ceremonial fire-pit (*havan kund*) base motif subtly integrated in front/below, glowing fairy-light canopy micro-points.
- **Camera Angles:** Crane-up reveal upon exiting the corridor (`Scene 6 → 7`), settling into a balanced hero composition showcasing both the mandap majesty and the couple stage inside.
- **Required 3D Models:** Mandap canopy roof + silk drape mesh, carved mandap pillar (instanced ×4), floral ceiling cluster + hanging jasmine tassel curtains (instanced), central brass mandap chandelier.
- **Animation Requirements:** Gentle breeze sway on hanging jasmine curtains and sheer canopy valances; subtle golden ember/petal float.

### 1.8 Wedding Stage (`Scene 7 & Scene 8 Backdrop`)
- **Architecture:** Raised ceremonial marble dais (`8m × 5m × 0.45m` stepped plinth) integrated inside and framing the mandap, backed by a carved floral-and-gold jaali backdrop and flanked by reflecting water channels.
- **Materials & Textures:**
  - Honed white marble stepped platform with inlaid Antique Gold trim.
  - Deep Royal Maroon silk ceremonial carpet leading up the three steps.
  - Museum-grade backlit/spotlit portrait display housing `[COUPLE_PORTRAIT_PLACEHOLDER]`.
- **Lighting:** Dedicated crisp three-point warm spotlighting on `[COUPLE_PORTRAIT_PLACEHOLDER]` and subtle linear LED-style warm cove lighting tucked beneath each marble step edge.
- **Decorations:** Hero couple portrait in an architectural Antique Gold arch frame, flanking symmetrical floral pedestals, low brass diya clusters lining the water edge, distant palace silhouette lights reflected in the pool.
- **Camera Angles:**
  - `Scene 7`: Hero front-three-quarter framing of stage + portrait + countdown space.
  - `Scene 8`: Pulled-back elevated terrace angle (`y: 4.4m`) holding the softly illuminated stage as a serene cinematic backdrop behind Couple Memories, Guest Wishes, and Get Directions.
- **Required 3D Models:** Stepped marble dais, carved stage backdrop arch + hero couple frame, floral stage urns (instanced ×4), reflecting pool border.
- **Animation Requirements:** Gentle water shimmer, soft candle/diya glow oscillation, subtle camera micro-drift in `Scene 8` (paused if reduced motion is active).

---

## 2. Technical Asset Pipeline & Performance Budgets

### Asset Format & Compression
- **3D Format:** `.glb` (binary glTF 2.0) authored in Blender 4.x.
- **Geometry Compression:** **Meshopt** or **Draco** compression (`gltf-transform` pipeline).
- **Texture Compression:** **KTX2 (Basis Universal — UASTC for normal/metallic/hero portraits, ETC1S for diffuse/AO)** to cut GPU VRAM footprint by ~70% compared to PNG/JPEG.
- **Packed ORM Maps:** Combine Occlusion (R), Roughness (G), and Metallic (B) into a single texture per material to minimize texture sampler lookups.

### Polygon, Draw Call & Memory Budgets

| Metric | Desktop Target | Mobile Target | Enforcement Strategy |
| :--- | :---: | :---: | :--- |
| **Total Visible Triangles (per view)** | `≤ 450,000 tris` | `≤ 180,000 tris` | Zone-based visibility culling + LOD1 architectural trims on mobile |
| **Draw Calls (per frame)** | `≤ 110` | `≤ 55` | `THREE.InstancedMesh` for pillars, arches, lanterns, floral clusters, diyas |
| **Texture VRAM Footprint** | `≤ 250 MB` | `≤ 95 MB` | Max `2048px` hero textures (Desktop) / `1024px` cap (Mobile) via KTX2 mipmaps |
| **Total Initial Download (Critical)** | `≤ 8 MB` | `≤ 5 MB` | Progressive chunk loading (Shell + Scene 1–2 first; Suites/Mandap stream in background) |
| **Real-Time Shadow-Casting Lights** | `≤ 2` | `0–1` (Baked shadows) | Pre-baked Blender Cycles lightmaps (`2nd UV channel`) + planar contact shadow decals |

---

## 3. External Assets & Client Media Policy

### External 3D Assets Vetting Rule
- **No unvetted random downloads.** Any third-party architectural ornament, floral scan, or HDRI environment map used in Stage 2 must pass a documented audit before import:
  1. **License:** Explicit commercial-free/royalty-free license (CC0 / verified purchased commercial license retained in project records).
  2. **PBR Calibration:** Validated albedo luminance (`< 0.85` for non-metals, real-world sRGB) and non-inverted OpenGL normal maps.
  3. **Topology:** Clean quads/tris under budget, zero uncollapsed modifiers, real-world metric scale.

### Client-Provided Media Specifications (Placeholders Until Delivered)

| Media Slot | Required Format | Recommended Resolution / Spec |
| :--- | :--- | :--- |
| **Groom / Bride / Couple Portraits** | WebP / AVIF (JPEG fallback) | `1600 × 2000px` (`4:5` vertical), sRGB, warm neutral color grade |
| **Couple Memories — Photos** | WebP / AVIF | Up to `2000px` long edge, compressed `< 350 KB` each, pre-wedding & engagement sets |
| **Couple Memories — Optional Short Videos** | MP4 (H.264) + WebM (VP9) | `720p/1080p`, `≤ 15–30s` clips, fast-start moov atom, poster thumbnail image |
| **Client Wedding Music Track** | MP3 (192kbps) + AAC/M4A | Single cohesive client-supplied file with normalized `-14 LUFS` loudness |
