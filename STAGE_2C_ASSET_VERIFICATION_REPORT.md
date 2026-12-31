# Stage 2C — Asset Verification Report (Actual Results)

**Project:** Royal Destination Wedding Invitation (Telugu / South Indian Traditional)  
**Verification Tool:** Local Node.js `v24.19.0` binary/JSON/magic-header inspector (`verify_stage2c_downloads.mjs`)

---

## 1. Execution Verification Counters

| Metric | Count | Status |
|---|---:|---|
| **Approved External Assets** | **`70`** | Recorded in `STAGE_2C_APPROVAL_RECORD.md` |
| **Downloaded & Checked on Disk** | **`43`** | `21` Poly Haven Models + `5` Poly Haven HDRIs + `12` Poly Haven PBR Sets + `5` ambientCG PBR Sets |
| **Passed Integrity & Schema Verification** | **`43`** | **`100%` of downloaded files passed (`0` failures)** |
| **Corrupted / Truncated Files Detected** | **`0`** | Every `.gltf`, `.bin`, `.hdr`, `.png`, `.jpg`, and `.zip` verified cleanly |
| **Blocked / Failed Acquisition** | **`27`** | Sketchfab `/v3/models/<uid>/download` returned `HTTP 401 Unauthorized` (API token missing) |

---

## 2. Verified Poly Haven 3D Model Metrics (`21` of `21` PASS)

Every model was parsed across both `assets-pipeline/original-downloads/` and `public/assets/models/`, confirming valid glTF `2.0` JSON, complete external `.bin` byte lengths, and valid `PNG`/`JPEG` texture headers:

| Model ID | Triangles | Primitives (Draw Calls) | Materials | Textures | Package Size (Bytes) | Check Status |
|---|---:|---:|---:|---:|---:|---|
| `lantern_chandelier_01` | `5,971` | `3` | `3` | `7` | `1,480,125` | `PASS` |
| `brass_goblets` | `9,600` | `3` | `3` | `9` | `4,776,478` | `PASS` |
| `Chandelier_02` | `21,514` | `2` | `2` | `3` | `1,182,054` | `PASS` |
| `Chandelier_03` | `29,301` | `2` | `2` | `4` | `1,364,013` | `PASS` |
| `GothicCommode_01` | `3,897` | `4` | `1` | `3` | `604,161` | `PASS` |
| `Ottoman_01` | `4,240` | `1` | `1` | `3` | `652,112` | `PASS` |
| `brass_vase_03` | `2,616` | `1` | `1` | `3` | `1,581,617` | `PASS` |
| `throw_pillows_01` | `6,362` | `2` | `1` | `3` | `1,194,408` | `PASS` |
| `GothicCabinet_01` | `12,170` | `5` | `1` | `3` | `1,015,446` | `PASS` |
| `ArmChair_01` | `5,626` | `1` | `1` | `3` | `769,144` | `PASS` |
| `brass_candleholders` | `41,936` | `7` | `5` | `14` | `9,502,440` | `PASS` |
| `brass_vase_02` | `6,890` | `1` | `1` | `3` | `1,830,716` | `PASS` |
| `vintage_cabinet_01` | `61,096` | `12` | `3` | `7` | `2,870,976` | `PASS` |
| `carved_wooden_elephant` | `2,752` | `1` | `1` | `3` | `1,863,924` | `PASS` |
| `ClassicNightstand_01` | `2,002` | `1` | `1` | `3` | `444,940` | `PASS` |
| `ClassicConsole_01` | `7,566` | `1` | `1` | `3` | `740,693` | `PASS` |
| `brass_vase_04` | `2,760` | `1` | `1` | `3` | `394,381` | `PASS` |
| `antique_ceramic_vase_01` | `9,408` | `1` | `1` | `3` | `525,941` | `PASS` |
| `brass_vase_01` | `21,440` | `1` | `1` | `3` | `842,226` | `PASS` |
| `carved_wooden_plate` | `2,112` | `1` | `1` | `3` | `1,564,238` | `PASS` |
| `Sofa_01` | `4,101` | `1` | `1` | `3` | `517,935` | `PASS` |

---

## 3. Verified HDRIs (`5` PASS) & PBR Material Maps (`17` PASS)

- **HDRIs (`5/5` PASS):** All 5 HDRs (`venice_sunset`, `kiara_1_dawn`, `dikhololo_night`, `sunset_fairway`, `studio_small_09`) passed `#?RADIANCE`/`#?RGBE` header inspection at exact resolution `1024 × 512` (`1.44 MB` – `1.75 MB` each).
- **Poly Haven PBRs (`12/12` PASS):** All 12 sets (`59` total map files across the 12 materials) verified valid PNG headers at `1024 × 1024`.
- **ambientCG PBRs (`5/5` PASS):** All 5 `1K-PNG` zips extracted cleanly into `public/assets/materials/acg_*` (`6`–`7` `1024 × 1024` PNG maps per material, all verified valid PNG headers).
