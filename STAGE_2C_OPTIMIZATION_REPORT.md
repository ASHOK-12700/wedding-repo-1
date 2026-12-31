# Stage 2C — Asset Optimization Report (Verified Metrics, Unprocessed State)

**Project:** Royal Destination Wedding Invitation (Telugu / South Indian Traditional)  
**Strict Honesty Statement:** **ZERO assets have been decimated, Draco-compressed, or KTX2-transcoded yet.** All `43` downloaded assets sit cleanly verified in `assets-pipeline/original-downloads/` and staged in `public/assets/` as raw `1K` GLTF/PNG/HDR files (`assets-pipeline/optimized-exports/` contains `0` processed outputs).

---

## 1. Optimization Findings From Local Disk Inspection (`43` Verified Assets)

### A. Downloaded Poly Haven Models (`21` Checked — Exact Local Metrics)

| Model ID | Scene(s) | Exact Tris | Primitives | Mats | Textures | Package Size | Mobile Compatibility | Optimization Needed Before Stage 3 |
|---|---|---:|---:|---:|---:|---:|---|---|
| `vintage_cabinet_01` | Scene 3 (Opt) | **`61,096`** | **`12`** | `3` | `7` (`1024px`) | `2.87 MB` | **Too Heavy Raw** (`34%` of mobile tri cap) | **Decimate `≤15k` tris** + merge materials (`12 → 2` draw calls) or replace with lighter cabinet |
| `brass_candleholders` | Scene 4 | **`41,936`** | **`7`** | `5` | `14` (`1024px`) | **`9.50 MB`** | **Heavy Texture/Geo** | **Decimate `≤8k` tris**, merge brass sub-materials (`5 → 2`), `KTX2` compress (`9.5MB → ~1.2MB`) |
| `Chandelier_03` | Scene 3 | **`29,301`** | `2` | `2` | `4` (`1024px`) | `1.36 MB` | **Heavy Instanced** (`×3` = `87.9k`) | **Decimate `≤10k` / `≤4.5k` mobile LOD** + `InstancedMesh` + fake crystal reflection on mobile |
| `Chandelier_02` | Scene 3 | **`21,514`** | `2` | `2` | `3` (`1024px`) | `1.18 MB` | **Heavy Instanced** | **Decimate `≤10k` / `≤4.5k` mobile LOD** + `InstancedMesh` |
| `brass_vase_01` | Shared | **`21,440`** | `1` | `1` | `3` (`1024px`) | `0.84 MB` | Moderate | **Decimate lathe loops `≤5k` tris** before instancing |
| `GothicCabinet_01` | Scene 4 (Opt) | `12,170` | `5` | `1` | `3` (`1024px`) | `1.02 MB` | Moderate (`5` prims) | Merge sub-primitives + `Draco`/`KTX2` |
| `brass_goblets` | Scene 7 | `9,600` | `3` | `3` | `9` (`1024px`) | **`4.78 MB`** | Texture Heavy | Pack textures into `KTX2` (`4.78MB → ~0.7MB`) |
| `antique_ceramic_vase_01` | Scene 8 | `9,408` | `1` | `1` | `3` (`1024px`) | `0.53 MB` | Mobile Ready | `Draco` + `KTX2` pack |
| `ClassicConsole_01` | Scene 4 | `7,566` | `1` | `1` | `3` (`1024px`) | `0.74 MB` | Mobile Ready | Re-tint gold brass hardware + `Draco`/`KTX2` |
| `brass_vase_02` | Shared | `6,890` | `1` | `1` | `3` (`1024px`) | `1.83 MB` | Mobile Ready | `KTX2` pack |
| `throw_pillows_01` | Scene 5 | `6,362` | `2` | `1` | `3` (`1024px`) | `1.19 MB` | Mobile Ready | Re-skin onto shared `crepe_satin` / `floral_jacquard` silk atlas |
| `lantern_chandelier_01` | Scene 6 | `5,971` | `3` | `3` | `7` (`1024px`) | `1.48 MB` | Mobile Ready (Instance) | Use `InstancedMesh` (`×6` bays) + `KTX2` |
| `ArmChair_01` | Scene 4 | `5,626` | `1` | `1` | `3` (`1024px`) | `0.77 MB` | Mobile Ready | Swap upholstery onto `#4A0E1C` `floral_jacquard` silk |
| `Ottoman_01` | Scene 4 | `4,240` | `1` | `1` | `3` (`1024px`) | `0.65 MB` | Mobile Ready | Swap upholstery onto `#4A0E1C` maroon velvet |
| `Sofa_01` | Scenes 3, 8 | `4,101` | `1` | `1` | `3` (`1024px`) | `0.52 MB` | Mobile Ready | Re-skin maroon silk + `InstancedMesh` |
| `GothicCommode_01` | Scene 5 (Opt) | `3,897` | `4` | `1` | `3` (`1024px`) | `0.60 MB` | Mobile Ready | Merge `4` primitives -> `1` |
| `brass_vase_04` | Shared | `2,760` | `1` | `1` | `3` (`1024px`) | `0.39 MB` | Mobile Ready | `Draco`/`KTX2` |
| `carved_wooden_elephant` | Scene 4 | `2,752` | `1` | `1` | `3` (`1024px`) | `1.86 MB` | Mobile Ready | `KTX2` compress texture (`1.86MB → ~0.35MB`) |
| `brass_vase_03` | Shared | `2,616` | `1` | `1` | `3` (`1024px`) | `1.58 MB` | Mobile Ready | `KTX2` compress + `InstancedMesh` |
| `carved_wooden_plate` | Scene 7 | `2,112` | `1` | `1` | `3` (`1024px`) | `1.56 MB` | Mobile Ready | `KTX2` compress |
| `ClassicNightstand_01` | Scene 5 | `2,002` | `1` | `1` | `3` (`1024px`) | `0.44 MB` | Mobile Ready | `Draco`/`KTX2` |

### B. Downloaded PBR Texture Sets (`17` Sets = `~280 MB` Uncompressed PNGs!)
- **Observed Raw Footprint:** The `12` Poly Haven sets (`~226 MB`) and `5` ambientCG extracted sets (`~53 MB` zipped / raw PNGs extracted) are clean `1024×1024` PNG source maps.
- **Optimization Requirement:** Uncompressed PNGs would blow mobile VRAM and network budgets. Before Stage 3 integration, transcode only the active channels (`Diffuse`, `nor_gl`, `arm`/`rough`) to **`KTX2` (`ETC1S` / `UASTC`)** into `public/assets/textures/ktx2/` (`~85–90%` download & VRAM savings) and remove raw intermediate PNG folders from runtime shipping paths.

### C. Pending Sketchfab Models Still Requiring Heavy Optimization (`Once Acquired`)
- **`SF-03` `South Indian House`** (`1,818,933` faces — pillar extract only), **`SF-14` `Star Jasmine`** (`588,517`), **`SF-28` `Stone Fountain`** (`484,608` -> `≤14k`), **`SF-13` `Mali-malai`** (`358,236` -> `≤4.5k`), **`SF-01` `3D Mysore Palace India`** (`324,086` -> `≤65k`), **`SF-12` `FLOEWR Toran`** (`205,875` -> `≤6.5k`), **`SF-05`/`06` `Hindu Temple Pillar`** (`162k` -> `≤18k`), **`SF-15` `Jasminum sambac`** (`75k` -> alpha cards), **`SF-09` `Puja Ghanti`** (`68.7k` -> `≤6k`), **`SF-10` `Lotus Golden Urli`** (`37.7k` -> `≤8k`), **`SF-20` `kolam model 1`** (`26.8k` -> `2`-tri decal), **`SF-24`/`25` Vanities** (`22.5k`/`27.5k` -> `≤15k`), **`SF-04` `Ornate Wooden Door`** (`19.7k` hinge split), **`SF-17` `Red Rose Bouquet`** (`17k` -> `≤4.5k`).

---

## 2. Environment Constraint Note
- **`blender` CLI:** Not detected on shell `PATH`; optimization & `CBM-01`..`CBM-09` export steps remain queued for Blender authoring + `gltf-transform` pipeline execution.
