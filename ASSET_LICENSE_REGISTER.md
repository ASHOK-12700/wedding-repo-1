# ASSET LICENSE REGISTER & LIVE API VERIFICATION AUDIT

> **Verification Method:** Live HTTP/JSON checks against `api.polyhaven.com/info/<id>`, `cdn.polyhaven.com/asset_img/thumbs/<id>.png`, `acg-media.struffelproductions.com/file/ambientCG-Web/media/thumbnail/2048-WEBP/<id>.webp`, and `api.sketchfab.com/v3/models/<uid>`.  
> **Strict Rule:** Nothing downloaded; nothing auto-approved; broken/unverified UIDs explicitly logged in Section 3.

---

## 1. Verified Downloadable External Assets (HTTP 200 Previews & Commercial Licenses)

| Asset Name | Platform / Creator | Exact Verified Source URL | Verified License | Commercial OK | Attr? | Verified Raw Polycount | Target Post-Opt Budget | Scene(s) |
| :--- | :--- | :--- | :--- | :---: | :---: | :--- | :--- | :--- |
| **Brass Diya Lantern** (`brass_diya_lantern`) | Poly Haven / Bhargav Kubal | https://polyhaven.com/a/brass_diya_lantern | CC0 1.0 | Yes | No | 12,742 polys | Instanced `×7`; 1K KTX2 | Scene 6 |
| **Brass Vase 03** (`brass_vase_03`) | Poly Haven / Rico Cilliers | https://polyhaven.com/a/brass_vase_03 | CC0 1.0 | Yes | No | 2,616 polys | Instanced `×6`/`×4`; 1K KTX2 | Scenes 3, 7 |
| **Brass Vase 04** (`brass_vase_04`) | Poly Haven / Rico Cilliers | https://polyhaven.com/a/brass_vase_04 | CC0 1.0 | Yes | No | 2,760 polys | Instanced; 1K KTX2 | Scene 3 |
| **Carved Wooden Elephant** (`carved_wooden_elephant`) | Poly Haven / Greg Zaal | https://polyhaven.com/a/carved_wooden_elephant | CC0 1.0 | Yes | No | 2,752 polys | 2.7k tris; 1K KTX2 | Scene 4 |
| **Classic Console 01** (`ClassicConsole_01`) | Poly Haven / Kirill Sannikov | https://polyhaven.com/a/ClassicConsole_01 | CC0 1.0 | Yes | No | 7,566 polys | 7.5k tris; 1K KTX2 | Scenes 4, 5 |
| **Classic Nightstand 01** (`ClassicNightstand_01`) | Poly Haven / Kirill Sannikov | https://polyhaven.com/a/ClassicNightstand_01 | CC0 1.0 | Yes | No | 2,002 polys | 2k tris; 1K KTX2 | Scene 5 |
| **Ottoman 01** (`Ottoman_01`) | Poly Haven / Caspian Fortune | https://polyhaven.com/a/Ottoman_01 | CC0 1.0 | Yes | No | 4,240 polys | 4.2k tris; maroon silk tint | Scene 4 |
| **Arm Chair 01** (`ArmChair_01`) | Poly Haven / Kirill Sannikov | https://polyhaven.com/a/ArmChair_01 | CC0 1.0 | Yes | No | 5,626 polys | 5.6k tris; maroon velvet tint | Scene 4 |
| **Sofa 01** (`Sofa_01`) | Poly Haven / Kirill Sannikov | https://polyhaven.com/a/Sofa_01 | CC0 1.0 | Yes | No | 4,101 polys | Instanced `×4`; maroon velvet | Scene 3 |
| **Ornate Mirror 01** (`ornate_mirror_01`) | Poly Haven / James Ray Cock | https://polyhaven.com/a/ornate_mirror_01 | CC0 1.0 | Yes | No | 14,246 polys | 14k tris + jasmine crest | Scenes 4, 5 |
| **Fancy Picture Frame 02** (`fancy_picture_frame_02`) | Poly Haven / Tuytel & Cilliers | https://polyhaven.com/a/fancy_picture_frame_02 | CC0 1.0 | Yes | No | 35,102 polys | Decimate mobile LOD `~12k` | Scenes 4, 5, 7 |
| **Fancy Picture Frame 01** (`fancy_picture_frame_01`) | Poly Haven / Tuytel & Cilliers | https://polyhaven.com/a/fancy_picture_frame_01 | CC0 1.0 | Yes | No | 938 polys | 938 tris (lightweight alt) | Scenes 4, 5 |
| **Chandelier 01 / 02** (`Chandelier_01`, `Chandelier_02`) | Poly Haven / Kirill Sannikov | https://polyhaven.com/a/Chandelier_01 / https://polyhaven.com/a/Chandelier_02 | CC0 1.0 | Yes | No | 26,860 / 21,514 | Instanced `×3`; `~12k` mobile LOD | Scenes 3, 7 |
| **Poly Haven Textures & HDRIs** (`teak_veneer`, `rosewood_veneer_02`, `granite_tile`, `patterned_terracotta_tiling`, `large_sandstone_blocks`, `marble_01`, `velour_velvet`, `evening_museum_courtyard`, `twilight_sunset`, `coastal_rocks`) | Poly Haven | https://polyhaven.com/ | CC0 1.0 | Yes | No | PBR & HDRIs | 2K Desktop / 1K Mobile KTX2 | All Scenes |
| **ambientCG Textures** (`Marble012`, `Marble006`, `Wood051`, `Fabric030`, `Metal034`, `Metal007`, `Bricks084`) | ambientCG | https://ambientcg.com/ | CC0 1.0 | Yes | No | PBR Maps | 2K Desktop / 1K Mobile KTX2 | All Scenes |
| **Kerala Lamp LowPoly Nilavilakku** | Sketchfab / `connect2vineeth` | https://sketchfab.com/3d-models/kerala-lamp-lowpoly-nilavilakku-08bf16615d7945ac9f457ac6b359f584 | CC BY 4.0 | Yes | **Yes** | **1,950 faces** (`dl=True`) | Ready as-is; `InstancedMesh` | Scenes 2, 5, 6, 7 |
| **Traditional Indian Brass Oil Lamp** | Sketchfab / `ahha.akhil` | https://sketchfab.com/3d-models/traditional-indian-brass-oil-lamp-81858880d8fa4ae5a0b491963b685190 | CC BY 4.0 | Yes | **Yes** | **1,500,000 faces** (`dl=True`) | **Mandatory retopo `≤1.5k` tris** | Scene 6 |
| **Lotus Golden Urli** | Sketchfab / `Ankush4135` | https://sketchfab.com/3d-models/lotus-golden-urli-7ff5a34eb08b496298cbe2fbf75e6aa4 | CC BY 4.0 | Yes | **Yes** | 37,692 faces (`dl=True`) | **Decimate to `≤12k` tris** | Scenes 2, 5 |
| **Puja Ghanti – Indian Ritual Bell** | Sketchfab / `akshay-chavan` | https://sketchfab.com/3d-models/puja-ghanti-traditional-indian-ritual-bell-7f310d66a1ab485fa932d7f62e4e8b79 | CC BY 4.0 | Yes | **Yes** | 68,716 faces (`dl=True`) | **Decimate to `≤8k` tris**; instanced | Scenes 3, 7 |
| **Hindu Temple Pillar (v1 / v2)** | Sketchfab / `rushatgames`, `enentee` | https://sketchfab.com/3d-models/hindu-temple-pillar-3603511f971e4379aa5ef9ec5b3b1052 / https://sketchfab.com/3d-models/hindu-temple-pillar-d9c4f0632b614e4e9bb058083632775a | CC BY 4.0 | Yes | **Yes** | 162,904 / 161,841 faces (`dl=True`) | **Decimate to `≤18k` tris**; instanced | Scenes 3, 6 |
| **Ornate Wooden Door** | Sketchfab / `pvdadhich11` | https://sketchfab.com/3d-models/ornate-wooden-door-0bb65a68c0c24a968d242a56d7f9ac39 | CC BY 4.0 | Yes | **Yes** | 19,702 faces (`dl=True`) | Split leaves + teak/brass grading | Scene 2 |
| **Banana Tree / Banana Plant** | Sketchfab / `DJMiddi`, `evolveduk` | https://sketchfab.com/3d-models/banana-tree-7186ebfc24fc42c599f81713cd28d55e / https://sketchfab.com/3d-models/banana-plant-85695b82c7ba4b3497a663616cc3bf25 | CC BY 4.0 | Yes | **Yes** | 3,332 / 4,402 faces (`dl=True`) | Ready; instanced + KTX2 | Scene 2 |
| **CC0 Star Jasmine** | Sketchfab / `ffishAsia-and-floraZia` | https://sketchfab.com/3d-models/cc0-star-jasmine-73579baad5224296b17ce522e43d6ebc | **CC0 1.0** | Yes | No | 588,517 faces (`dl=True`) | **Bake to `≤300`-tri alpha strips** | Scenes 2, 5, 6, 7 |
| **Flower of Jasminum sambac** | Sketchfab / `zoufuxian` | https://sketchfab.com/3d-models/the-flower-of-jasminum-sambac-2957a532a6f543c1bc7506af4cb6e75e | CC BY 4.0 | Yes | **Yes** | 75,333 faces (`dl=True`) | **Bake to `≤300`-tri blossom cards** | Scenes 5, 6, 7 |
| **Marsh Marigold Flowers Low-Poly** | Sketchfab / `elenaferfor` | https://sketchfab.com/3d-models/marsh-marigold-flowers-low-poly-34299f4a63d44fca8427bbad0d66ed6f | CC BY 4.0 | Yes | **Yes** | 3,006 faces (`dl=True`) | Instanced marigold clusters | Scenes 2, 6, 7 |
| **FREE Red Rose Bouquet 3D Model** | Sketchfab / `Halabalo067` | https://sketchfab.com/3d-models/free-red-rose-bouquet-3d-model-f5208903fc5b4919941bfaed0157561d | CC BY 4.0 | Yes | **Yes** | 17,006 faces (`dl=True`) | Decimate `≤4k` tris/urn cluster | Scenes 3, 7 |
| **kolam model 1** | Sketchfab / `neechalkaran` | https://sketchfab.com/3d-models/kolam-model-1-9a9951fc125541c1a9d331a3c59c4d3b | CC BY 4.0 | Yes | **Yes** | 26,856 faces (`dl=True`) | Optional or bake to alpha plane | Scene 2 |
| **Fountain \| Low Poly Stone Fountain** | Sketchfab / `modelwala` | https://sketchfab.com/3d-models/fountain-low-poly-stone-fountain-93aff8db39e84a788723ce5d891120c1 | CC BY 4.0 | Yes | **Yes** | 484,608 faces (`dl=True`) | **Mandatory decimate `≤25k` tris** | Scene 2 |

---

## 2. Non-Downloadable (`dl=False`) or Excluded Assets (Do Not Use for Integration)

| Asset Name | Creator / Source | Exact Status | Reason Excluded / Quarantined |
| :--- | :--- | :--- | :--- |
| **Traditional Pillars from a south Indian home** | `antariksha_sanchar` (`ebc00d155d274527ba990ae1d9bc1d6a`) | `dl=False`, Unlicensed | **Not downloadable** via Sketchfab (visual reference only). |
| **Temple pillars from Kerala** | `geoffreymarchal` (`fdb11ee1198e40b087e39be1d3002cc8`) | `dl=False`, Standard (`NoAI`) | **Not downloadable** via Sketchfab. |
| **Banana Tree** | `KailashHKanojia` (`94188560c8e1408f8760286c3878f5c1`) | `dl=False`, Standard | **Not downloadable** (`84.5k` faces). Replaced by `DJMiddi`/`evolveduk` (`dl=True`). |
| **Lehariya Gate, Jaipur** | `doron_altaratz` (`5d35c9fd2c6f4a909b2cdd96628ff379`) | `dl=False` | Rajasthani motif (excluded) + not downloadable. |
| **WoodenTable_02, brass_pot_02, vintage_day_bed, ceramic_vase_01, modern_arm_chair_01, Lantern_01, potted_plant_01** | Poly Haven (`CC0`) | HTTP 200 | **Culturally/Aesthetically Unsuitable** (rustic, cooking-pot, Scandinavian, or heavy generic plant). |

---

## 3. Broken / Invalid Sketchfab IDs Detected in Audit (404 on Live API)

The following UIDs from earlier unverified search snippets returned **HTTP 404** and have been purged from recommendations:
- `9a910aa2bfb4458b8f88fba75cbca630` *(replaced by verified `08bf16615d7945ac9f457ac6b359f584`)*
- `7f310d6411514781b0a88bf2e2b347ec` *(replaced by verified `7f310d66a1ab485fa932d7f62e4e8b79`)*
- `37fef15bca1b4395b2d87e0766a5c2d3` *(verified real UID is `37fef15fa378484085db6b8a5da4f523`, 562k faces)*
- `0cda54e602494af1873138b70de53c20`, `c3934f04c62d4e73b22cb7162607fa6d`, `a2ecfa238c924bc9842a27ffb4ae5aa2`, `1a97825592ec4917a2130e6ef3a4b953`, `f9674656c07548ec9079963e6ef61031`, `ddd7672dc6a84eb887f4e9124430f81d`, `6316279f583e47b8a7c2aa72fbcf0369`, `26c5057b545d4750a980590a56fa23d1`, `7cea777b7fcc4c98aef7ae35a1a1f592` *(all returned HTTP 404 — purged)*.
