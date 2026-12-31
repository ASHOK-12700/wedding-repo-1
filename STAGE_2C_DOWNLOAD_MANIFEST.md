# Stage 2C — Asset Acquisition & Download Manifest

**Project:** Royal Destination Wedding Invitation (Telugu / South Indian Traditional)  
**Approval Authority:** [STAGE_2C_APPROVAL_RECORD.md](file:///d:/my%20projects/wedding%20project/STAGE_2C_APPROVAL_RECORD.md) (`70` Approved `CC0` / `CC BY 4.0` Assets)  
**Execution Date:** 2026-12-27

---

## 1. Execution Summary

| Category | Approved | Downloaded | Blocked / Failed | Verified on Disk | Notes |
|---|---:|---:|---:|---:|---|
| **Poly Haven 3D Models (`1K GLTF`)** | `21` | **`21`** | `0` | **`21` PASS** | Preserved untouched in `assets-pipeline/original-downloads/ph_model_*` + staged cleanly under `public/assets/models/` |
| **Poly Haven HDRIs (`1K HDR`)** | `5` | **`5`** | `0` | **`5` PASS** | Preserved in `assets-pipeline/original-downloads/` + `public/assets/environment/` |
| **Poly Haven PBR Material Sets (`1K`)** | `12` | **`12`** | `0` | **`12` PASS** | Stored raw in `assets-pipeline/original-downloads/` + `public/assets/materials/ph_*` (`PNG`/`JPG` pre-`KTX2`) |
| **ambientCG PBR Material Sets (`1K-PNG`)** | `5` | **`5`** | `0` | **`5` PASS** | Raw `.zip` preserved in `assets-pipeline/original-downloads/` + extracted into `public/assets/materials/acg_*` |
| **Sketchfab Approved Models (`26 CC BY` + `1 CC0`)** | `27` | **`0`** | **`27` (`HTTP 401`)** | `0` | Blocked on Sketchfab API token (`SKETCHFAB_TOKEN=NONE` -> `/download` returned `401 Unauthorized`) |
| **Total Approved External Assets** | **`70`** | **`43`** | **`27`** | **`43` PASS** | Zero unapproved, excluded (`SF-07` `artsmia`), or `UNVERIFIED` assets fetched |

---

## 2. Successfully Downloaded & Verified Poly Haven 3D Models (`21` of `21`)

*Every entry below was verified locally via Node.js (`v24.19.0`) across both original and runtime directories.*

| Asset Name | Scene(s) | Source URL | License | Original Path (`assets-pipeline/original-downloads/...`) | Runtime Path (`public/assets/...`) | Format | Package Size (Bytes) | Download Status | Verification Status |
|---|---|---|---|---|---|---|---:|---|---|
| `Chandelier_02` | Scene 3 | https://polyhaven.com/a/Chandelier_02 | `CC0 1.0` | `ph_model_Chandelier_02/Chandelier_02_1k.gltf` | `models/wedding-hall/Chandelier_02/Chandelier_02_1k.gltf` | `GLTF` | `1,182,054` | `DOWNLOADED` | `PASS (21,514 tris)` |
| `Chandelier_03` | Scene 3 | https://polyhaven.com/a/Chandelier_03 | `CC0 1.0` | `ph_model_Chandelier_03/Chandelier_03_1k.gltf` | `models/wedding-hall/Chandelier_03/Chandelier_03_1k.gltf` | `GLTF` | `1,364,013` | `DOWNLOADED` | `PASS (29,301 tris)` |
| `Sofa_01` | Scenes 3, 8 | https://polyhaven.com/a/Sofa_01 | `CC0 1.0` | `ph_model_Sofa_01/Sofa_01_1k.gltf` | `models/wedding-hall/Sofa_01/Sofa_01_1k.gltf` | `GLTF` | `517,935` | `DOWNLOADED` | `PASS (4,101 tris)` |
| `vintage_cabinet_01` | Scene 3 (Opt) | https://polyhaven.com/a/vintage_cabinet_01 | `CC0 1.0` | `ph_model_vintage_cabinet_01/vintage_cabinet_01_1k.gltf` | `models/wedding-hall/vintage_cabinet_01/vintage_cabinet_01_1k.gltf` | `GLTF` | `2,870,976` | `DOWNLOADED` | `PASS (61,096 tris)` |
| `ArmChair_01` | Scene 4 | https://polyhaven.com/a/ArmChair_01 | `CC0 1.0` | `ph_model_ArmChair_01/ArmChair_01_1k.gltf` | `models/groom-room/ArmChair_01/ArmChair_01_1k.gltf` | `GLTF` | `769,144` | `DOWNLOADED` | `PASS (5,626 tris)` |
| `Ottoman_01` | Scene 4 | https://polyhaven.com/a/Ottoman_01 | `CC0 1.0` | `ph_model_Ottoman_01/Ottoman_01_1k.gltf` | `models/groom-room/Ottoman_01/Ottoman_01_1k.gltf` | `GLTF` | `652,112` | `DOWNLOADED` | `PASS (4,240 tris)` |
| `ClassicConsole_01` | Scene 4 | https://polyhaven.com/a/ClassicConsole_01 | `CC0 1.0` | `ph_model_ClassicConsole_01/ClassicConsole_01_1k.gltf` | `models/groom-room/ClassicConsole_01/ClassicConsole_01_1k.gltf` | `GLTF` | `740,693` | `DOWNLOADED` | `PASS (7,566 tris)` |
| `carved_wooden_elephant` | Scene 4 | https://polyhaven.com/a/carved_wooden_elephant | `CC0 1.0` | `ph_model_carved_wooden_elephant/carved_wooden_elephant_1k.gltf` | `models/groom-room/carved_wooden_elephant/carved_wooden_elephant_1k.gltf` | `GLTF` | `1,863,924` | `DOWNLOADED` | `PASS (2,752 tris)` |
| `brass_candleholders` | Scene 4 | https://polyhaven.com/a/brass_candleholders | `CC0 1.0` | `ph_model_brass_candleholders/brass_candleholders_1k.gltf` | `models/groom-room/brass_candleholders/brass_candleholders_1k.gltf` | `GLTF` | `9,502,440` | `DOWNLOADED` | `PASS (41,936 tris)` |
| `GothicCabinet_01` | Scene 4 (Opt) | https://polyhaven.com/a/GothicCabinet_01 | `CC0 1.0` | `ph_model_GothicCabinet_01/GothicCabinet_01_1k.gltf` | `models/groom-room/GothicCabinet_01/GothicCabinet_01_1k.gltf` | `GLTF` | `1,015,446` | `DOWNLOADED` | `PASS (12,170 tris)` |
| `ClassicNightstand_01` | Scene 5 | https://polyhaven.com/a/ClassicNightstand_01 | `CC0 1.0` | `ph_model_ClassicNightstand_01/ClassicNightstand_01_1k.gltf` | `models/bride-room/ClassicNightstand_01/ClassicNightstand_01_1k.gltf` | `GLTF` | `444,940` | `DOWNLOADED` | `PASS (2,002 tris)` |
| `throw_pillows_01` | Scene 5 | https://polyhaven.com/a/throw_pillows_01 | `CC0 1.0` | `ph_model_throw_pillows_01/throw_pillows_01_1k.gltf` | `models/bride-room/throw_pillows_01/throw_pillows_01_1k.gltf` | `GLTF` | `1,194,408` | `DOWNLOADED` | `PASS (6,362 tris)` |
| `GothicCommode_01` | Scene 5 (Opt) | https://polyhaven.com/a/GothicCommode_01 | `CC0 1.0` | `ph_model_GothicCommode_01/GothicCommode_01_1k.gltf` | `models/bride-room/GothicCommode_01/GothicCommode_01_1k.gltf` | `GLTF` | `604,161` | `DOWNLOADED` | `PASS (3,897 tris)` |
| `lantern_chandelier_01` | Scene 6 | https://polyhaven.com/a/lantern_chandelier_01 | `CC0 1.0` | `ph_model_lantern_chandelier_01/lantern_chandelier_01_1k.gltf` | `models/corridors/lantern_chandelier_01/lantern_chandelier_01_1k.gltf` | `GLTF` | `1,480,125` | `DOWNLOADED` | `PASS (5,971 tris)` |
| `carved_wooden_plate` | Scene 7 | https://polyhaven.com/a/carved_wooden_plate | `CC0 1.0` | `ph_model_carved_wooden_plate/carved_wooden_plate_1k.gltf` | `models/mandap/carved_wooden_plate/carved_wooden_plate_1k.gltf` | `GLTF` | `1,564,238` | `DOWNLOADED` | `PASS (2,112 tris)` |
| `brass_goblets` | Scene 7 | https://polyhaven.com/a/brass_goblets | `CC0 1.0` | `ph_model_brass_goblets/brass_goblets_1k.gltf` | `models/mandap/brass_goblets/brass_goblets_1k.gltf` | `GLTF` | `4,776,478` | `DOWNLOADED` | `PASS (9,600 tris)` |
| `antique_ceramic_vase_01` | Scene 8 | https://polyhaven.com/a/antique_ceramic_vase_01 | `CC0 1.0` | `ph_model_antique_ceramic_vase_01/antique_ceramic_vase_01_1k.gltf` | `models/terrace/antique_ceramic_vase_01/antique_ceramic_vase_01_1k.gltf` | `GLTF` | `525,941` | `DOWNLOADED` | `PASS (9,408 tris)` |
| `brass_vase_01` | Shared Decor | https://polyhaven.com/a/brass_vase_01 | `CC0 1.0` | `ph_model_brass_vase_01/brass_vase_01_1k.gltf` | `models/decorations/brass_vase_01/brass_vase_01_1k.gltf` | `GLTF` | `842,226` | `DOWNLOADED` | `PASS (21,440 tris)` |
| `brass_vase_02` | Shared Decor | https://polyhaven.com/a/brass_vase_02 | `CC0 1.0` | `ph_model_brass_vase_02/brass_vase_02_1k.gltf` | `models/decorations/brass_vase_02/brass_vase_02_1k.gltf` | `GLTF` | `1,830,716` | `DOWNLOADED` | `PASS (6,890 tris)` |
| `brass_vase_03` | Shared Decor | https://polyhaven.com/a/brass_vase_03 | `CC0 1.0` | `ph_model_brass_vase_03/brass_vase_03_1k.gltf` | `models/decorations/brass_vase_03/brass_vase_03_1k.gltf` | `GLTF` | `1,581,617` | `DOWNLOADED` | `PASS (2,616 tris)` |
| `brass_vase_04` | Shared Decor | https://polyhaven.com/a/brass_vase_04 | `CC0 1.0` | `ph_model_brass_vase_04/brass_vase_04_1k.gltf` | `models/decorations/brass_vase_04/brass_vase_04_1k.gltf` | `GLTF` | `394,381` | `DOWNLOADED` | `PASS (2,760 tris)` |

---

## 3. Successfully Downloaded & Verified HDRIs (`5` of `5`) & PBR Texture Sets (`17` of `17`)

| Group | Asset ID | Scene(s) | Source URL | License | Original Path | Runtime Path (`public/assets/...`) | Format | Size (Bytes) | Download Status | Verification Status |
|---|---|---|---|---|---|---|---|---:|---|---|
| **HDRI** | `venice_sunset` | Scenes 2, 7 | https://polyhaven.com/a/venice_sunset | `CC0 1.0` | `ph_hdri_venice_sunset/venice_sunset_1k.hdr` | `environment/venice_sunset_1k.hdr` | `HDR` | `1,440,400` | `DOWNLOADED` | `PASS (1024x512)` |
| **HDRI** | `kiara_1_dawn` | Scene 2 | https://polyhaven.com/a/kiara_1_dawn | `CC0 1.0` | `ph_hdri_kiara_1_dawn/kiara_1_dawn_1k.hdr` | `environment/kiara_1_dawn_1k.hdr` | `HDR` | `1,475,077` | `DOWNLOADED` | `PASS (1024x512)` |
| **HDRI** | `dikhololo_night` | Scenes 1, 8 | https://polyhaven.com/a/dikhololo_night | `CC0 1.0` | `ph_hdri_dikhololo_night/dikhololo_night_1k.hdr` | `environment/dikhololo_night_1k.hdr` | `HDR` | `1,745,132` | `DOWNLOADED` | `PASS (1024x512)` |
| **HDRI** | `sunset_fairway` | Scenes 2, 8 | https://polyhaven.com/a/sunset_fairway | `CC0 1.0` | `ph_hdri_sunset_fairway/sunset_fairway_1k.hdr` | `environment/sunset_fairway_1k.hdr` | `HDR` | `1,478,460` | `DOWNLOADED` | `PASS (1024x512)` |
| **HDRI** | `studio_small_09` | Light Bake | https://polyhaven.com/a/studio_small_09 | `CC0 1.0` | `ph_hdri_studio_small_09/studio_small_09_1k.hdr` | `environment/studio_small_09_1k.hdr` | `HDR` | `1,615,248` | `DOWNLOADED` | `PASS (1024x512)` |
| **PH PBR** | `crepe_satin` | Scenes 5, 7 | https://polyhaven.com/a/crepe_satin | `CC0 1.0` | `ph_pbr_crepe_satin/` (`5` PNGs) | `materials/ph_crepe_satin/` | `PNG` | `21,817,699` | `DOWNLOADED` | `PASS (1024px)` |
| **PH PBR** | `crepe_georgette` | Scene 5 | https://polyhaven.com/a/crepe_georgette | `CC0 1.0` | `ph_pbr_crepe_georgette/` (`5` PNGs) | `materials/ph_crepe_georgette/` | `PNG` | `20,924,076` | `DOWNLOADED` | `PASS (1024px)` |
| **PH PBR** | `floral_jacquard` | Scenes 3, 7 | https://polyhaven.com/a/floral_jacquard | `CC0 1.0` | `ph_pbr_floral_jacquard/` (`5` PNGs) | `materials/ph_floral_jacquard/` | `PNG` | `34,176,627` | `DOWNLOADED` | `PASS (1024px)` |
| **PH PBR** | `quatrefoil_jacquard_fabric` | Scene 3 | https://polyhaven.com/a/quatrefoil_jacquard_fabric | `CC0 1.0` | `ph_pbr_quatrefoil_jacquard_fabric/` (`4` PNGs) | `materials/ph_quatrefoil_jacquard_fabric/` | `PNG` | `14,950,190` | `DOWNLOADED` | `PASS (1024px)` |
| **PH PBR** | `velour_velvet` | Scenes 3, 5, 7 | https://polyhaven.com/a/velour_velvet | `CC0 1.0` | `ph_pbr_velour_velvet/` (`5` PNGs) | `materials/ph_velour_velvet/` | `PNG` | `20,591,822` | `DOWNLOADED` | `PASS (1024px)` |
| **PH PBR** | `teak_veneer` | Scenes 2–6 | https://polyhaven.com/a/teak_veneer | `CC0 1.0` | `ph_pbr_teak_veneer/` (`5` PNGs) | `materials/ph_teak_veneer/` | `PNG` | `18,113,821` | `DOWNLOADED` | `PASS (1024px)` |
| **PH PBR** | `rosewood_veneer1` | Scenes 4, 5, 8 | https://polyhaven.com/a/rosewood_veneer1 | `CC0 1.0` | `ph_pbr_rosewood_veneer1/` (`5` PNGs) | `materials/ph_rosewood_veneer1/` | `PNG` | `17,289,965` | `DOWNLOADED` | `PASS (1024px)` |
| **PH PBR** | `dark_paneled_wood` | Scene 4 | https://polyhaven.com/a/dark_paneled_wood | `CC0 1.0` | `ph_pbr_dark_paneled_wood/` (`5` PNGs) | `materials/ph_dark_paneled_wood/` | `PNG` | `18,671,292` | `DOWNLOADED` | `PASS (1024px)` |
| **PH PBR** | `herringbone_parquet` | Scene 4 | https://polyhaven.com/a/herringbone_parquet | `CC0 1.0` | `ph_pbr_herringbone_parquet/` (`5` PNGs) | `materials/ph_herringbone_parquet/` | `PNG` | `18,503,018` | `DOWNLOADED` | `PASS (1024px)` |
| **PH PBR** | `marble_mosaic_tiles` | Scenes 3, 6 | https://polyhaven.com/a/marble_mosaic_tiles | `CC0 1.0` | `ph_pbr_marble_mosaic_tiles/` (`5` PNGs) | `materials/ph_marble_mosaic_tiles/` | `PNG` | `19,171,013` | `DOWNLOADED` | `PASS (1024px)` |
| **PH PBR** | `patterned_terracotta_tiling` | Scene 2 | https://polyhaven.com/a/patterned_terracotta_tiling | `CC0 1.0` | `ph_pbr_patterned_terracotta_tiling/` (`5` PNGs) | `materials/ph_patterned_terracotta_tiling/` | `PNG` | `16,079,559` | `DOWNLOADED` | `PASS (1024px)` |
| **PH PBR** | `sandstone_blocks_08` | Scenes 2, 8 | https://polyhaven.com/a/sandstone_blocks_08 | `CC0 1.0` | `ph_pbr_sandstone_blocks_08/` (`5` PNGs) | `materials/ph_sandstone_blocks_08/` | `PNG` | `5,234,090` | `DOWNLOADED` | `PASS (1024px)` |
| **ACG PBR** | `Metal048A` | Scenes 1, 4, 5, 7 | https://ambientcg.com/view?id=Metal048A | `CC0 1.0` | `acg_Metal048A/Metal048A_1K-PNG.zip` | `materials/acg_Metal048A/` (`7` PNGs) | `PNG` | `5,261,684` | `DOWNLOADED` | `PASS (1024px)` |
| **ACG PBR** | `Marble021` | Scenes 3, 7 | https://ambientcg.com/view?id=Marble021 | `CC0 1.0` | `acg_Marble021/Marble021_1K-PNG.zip` | `materials/acg_Marble021/` (`6` PNGs) | `PNG` | `10,844,852` | `DOWNLOADED` | `PASS (1024px)` |
| **ACG PBR** | `Travertine009` | Scenes 2, 6 | https://ambientcg.com/view?id=Travertine009 | `CC0 1.0` | `acg_Travertine009/Travertine009_1K-PNG.zip` | `materials/acg_Travertine009/` (`7` PNGs) | `PNG` | `9,299,244` | `DOWNLOADED` | `PASS (1024px)` |
| **ACG PBR** | `Tiles074` | Scene 6 | https://ambientcg.com/view?id=Tiles074 | `CC0 1.0` | `acg_Tiles074/Tiles074_1K-PNG.zip` | `materials/acg_Tiles074/` (`6` PNGs) | `PNG` | `10,871,946` | `DOWNLOADED` | `PASS (1024px)` |
| **ACG PBR** | `Plaster001` | Scenes 4, 5 | https://ambientcg.com/view?id=Plaster001 | `CC0 1.0` | `acg_Plaster001/Plaster001_1K-PNG.zip` | `materials/acg_Plaster001/` (`6` PNGs) | `PNG` | `16,614,092` | `DOWNLOADED` | `PASS (1024px)` |

---

## 4. Approved Sketchfab Assets Blocked on Authentication (`27` of `27`)

All `27` approved Sketchfab models (`SF-01`..`SF-06`, `SF-08`..`SF-28` from [STAGE_2C_APPROVAL_RECORD.md](file:///d:/my%20projects/wedding%20project/STAGE_2C_APPROVAL_RECORD.md)) failed programmatic fetch because `https://api.sketchfab.com/v3/models/<uid>/download` returned **`HTTP 401 Unauthorized`** (no `$env:SKETCHFAB_API_TOKEN` configured). See [STAGE_2C_FAILURES_AND_PENDING_ASSETS.md](file:///d:/my%20projects/wedding%20project/STAGE_2C_FAILURES_AND_PENDING_ASSETS.md) for the exact per-model table and simple token/manual download instructions.
