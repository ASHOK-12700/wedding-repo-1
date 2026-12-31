# Stage 2C — Acquisition Failures, Excluded Assets & Pending Work Report

**Project:** Royal Destination Wedding Invitation (Telugu / South Indian Traditional)

---

## 1. Acquisition Summary

| Group | Total | Downloaded & Verified | Failed / Blocked |
|---|---:|---:|---:|
| **Poly Haven Models (`1K GLTF`)** | `21` | **`21`** | `0` |
| **Poly Haven HDRIs (`1K HDR`)** | `5` | **`5`** | `0` |
| **Poly Haven PBR Material Sets (`1K`)** | `12` | **`12`** | `0` |
| **ambientCG PBR Material Sets (`1K-PNG`)** | `5` | **`5`** | `0` |
| **Sketchfab Approved Models (`26 CC BY` + `1 CC0`)** | `27` | **`0`** | **`27` (`HTTP 401 Unauthorized`)** |
| **Total Approved External Shortlist** | **`70`** | **`43`** | **`27`** |

---

## 2. Exact Download Failures (`27` Sketchfab Assets — Missing Auth Token)

**Exact Observed Failure:** Requesting `https://api.sketchfab.com/v3/models/08bf16615d7945ac9f457ac6b359f584/download` returned **`HTTP 401 Unauthorized`** because Sketchfab's `/download` endpoint requires an authenticated user API token (`$env:SKETCHFAB_API_TOKEN` was `NONE`). Per project rules, no auth check was bypassed and no failed asset was substituted.

| ID | Asset Name | Exact Source URL | License | Failure Reason |
|---|---|---|---|---|
| `SF-01` | `3D Mysore Palace India` | https://sketchfab.com/3d-models/3d-mysore-palace-india-0b1eb56ce690487aa2adca98bc3e9d34 | `CC BY 4.0` | `HTTP 401 Unauthorized` — Sketchfab API token required |
| `SF-02` | `Dharbarhall` | https://sketchfab.com/3d-models/dharbarhall-00f6e632bce242acb0d5a0470c290ef7 | `CC BY 4.0` | `HTTP 401 Unauthorized` — Sketchfab API token required |
| `SF-03` | `South Indian House` | https://sketchfab.com/3d-models/south-indian-house-b5b8728874464e2996758f612d347357 | `CC BY 4.0` | `HTTP 401 Unauthorized` — Sketchfab API token required |
| `SF-04` | `Ornate Wooden Door` | https://sketchfab.com/3d-models/ornate-wooden-door-0bb65a68c0c24a968d242a56d7f9ac39 | `CC BY 4.0` | `HTTP 401 Unauthorized` — Sketchfab API token required |
| `SF-05` | `Hindu Temple Pillar` (`rushatgames`) | https://sketchfab.com/3d-models/hindu-temple-pillar-3603511f971e4379aa5ef9ec5b3b1052 | `CC BY 4.0` | `HTTP 401 Unauthorized` — Sketchfab API token required |
| `SF-06` | `Hindu Temple Pillar` (`enentee`) | https://sketchfab.com/3d-models/hindu-temple-pillar-d9c4f0632b614e4e9bb058083632775a | `CC BY 4.0` | `HTTP 401 Unauthorized` — Sketchfab API token required |
| `SF-08` | `Kerala Lamp LowPoly Nilavilakku` | https://sketchfab.com/3d-models/kerala-lamp-lowpoly-nilavilakku-08bf16615d7945ac9f457ac6b359f584 | `CC BY 4.0` | `HTTP 401 Unauthorized` — Sketchfab API token required |
| `SF-09` | `Puja Ghanti – Ritual Bell` | https://sketchfab.com/3d-models/puja-ghanti-traditional-indian-ritual-bell-7f310d66a1ab485fa932d7f62e4e8b79 | `CC BY 4.0` | `HTTP 401 Unauthorized` — Sketchfab API token required |
| `SF-10` | `Lotus Golden Urli` | https://sketchfab.com/3d-models/lotus-golden-urli-7ff5a34eb08b496298cbe2fbf75e6aa4 | `CC BY 4.0` | `HTTP 401 Unauthorized` — Sketchfab API token required |
| `SF-11` | `Pooja / Aarti Thali` | https://sketchfab.com/3d-models/pooja-aarti-thali-indian-worship-plate-3d-80d655bc4751404bac1f9300f735c5fe | `CC BY 4.0` | `HTTP 401 Unauthorized` — Sketchfab API token required |
| `SF-12` | `FLOEWR GARLAND- toran` | https://sketchfab.com/3d-models/floewr-garland-toran-da8fc6650c66499481e6581dea8f3c19 | `CC BY 4.0` | `HTTP 401 Unauthorized` — Sketchfab API token required |
| `SF-13` | `Mali-malai` | https://sketchfab.com/3d-models/mali-malai-dd909c3f089a4e9785dd2c377ac3b340 | `CC BY 4.0` | `HTTP 401 Unauthorized` — Sketchfab API token required |
| `SF-14` | `CC0 Star Jasmine` | https://sketchfab.com/3d-models/cc0-star-jasmine-73579baad5224296b17ce522e43d6ebc | `CC0 1.0` | `HTTP 401 Unauthorized` — Sketchfab API token required |
| `SF-15` | `The Flower of Jasminum sambac` | https://sketchfab.com/3d-models/the-flower-of-jasminum-sambac-2957a532a6f543c1bc7506af4cb6e75e | `CC BY 4.0` | `HTTP 401 Unauthorized` — Sketchfab API token required |
| `SF-16` | `Marsh marigold flowers low-poly` | https://sketchfab.com/3d-models/marsh-marigold-flowers-low-poly-34299f4a63d44fca8427bbad0d66ed6f | `CC BY 4.0` | `HTTP 401 Unauthorized` — Sketchfab API token required |
| `SF-17` | `FREE Red Rose Bouquet 3D Model` | https://sketchfab.com/3d-models/free-red-rose-bouquet-3d-model-f5208903fc5b4919941bfaed0157561d | `CC BY 4.0` | `HTTP 401 Unauthorized` — Sketchfab API token required |
| `SF-18` | `Banana Tree` (`DJMiddi`) | https://sketchfab.com/3d-models/banana-tree-7186ebfc24fc42c599f81713cd28d55e | `CC BY 4.0` | `HTTP 401 Unauthorized` — Sketchfab API token required |
| `SF-19` | `Banana Plant` (`evolveduk`) | https://sketchfab.com/3d-models/banana-plant-85695b82c7ba4b3497a663616cc3bf25 | `CC BY 4.0` | `HTTP 401 Unauthorized` — Sketchfab API token required |
| `SF-20` | `kolam model 1` | https://sketchfab.com/3d-models/kolam-model-1-9a9951fc125541c1a9d331a3c59c4d3b | `CC BY 4.0` | `HTTP 401 Unauthorized` — Sketchfab API token required |
| `SF-21` | `Antique Wardrobe` (`matejbiskup97`) | https://sketchfab.com/3d-models/antique-wardrobe-9e194868da754d55afc876127dc8f74b | `CC BY 4.0` | `HTTP 401 Unauthorized` — Sketchfab API token required |
| `SF-22` | `Antique Wardrobe` (`DarrenMcnerney3D`) | https://sketchfab.com/3d-models/antique-wardrobe-d9892e64d3194bc3843be84ecf589b1c | `CC BY 4.0` | `HTTP 401 Unauthorized` — Sketchfab API token required |
| `SF-23` | `Antique Wooden Wardrobe` (`kuuttisiitonen`) | https://sketchfab.com/3d-models/antique-wooden-wardrobe-a3c221e5504d40a8ba019f8f1bf5ab0e | `CC BY 4.0` | `HTTP 401 Unauthorized` — Sketchfab API token required |
| `SF-24` | `Victorian dressing table` | https://sketchfab.com/3d-models/victorian-dressing-table-0bef89aafd31423ab9c5b4dcf9c5aba9 | `CC BY 4.0` | `HTTP 401 Unauthorized` — Sketchfab API token required |
| `SF-25` | `Late 1800s French Vanity Desks` | https://sketchfab.com/3d-models/late-1800s-french-vanity-desks-dressing-tables-b4193e4ae59b4756a9988d5ee1770a0e | `CC BY 4.0` | `HTTP 401 Unauthorized` — Sketchfab API token required |
| `SF-26` | `Dressing table` (`emelyarules`) | https://sketchfab.com/3d-models/dressing-table-5e4e5c07b1124dc283094860d6bbf89d | `CC BY 4.0` | `HTTP 401 Unauthorized` — Sketchfab API token required |
| `SF-27` | `Open Pavilion` | https://sketchfab.com/3d-models/open-pavilion-9759364ad33e49e79ec616caba9958e7 | `CC BY 4.0` | `HTTP 401 Unauthorized` — Sketchfab API token required |
| `SF-28` | `Fountain \| Low Poly Stone Fountain` | https://sketchfab.com/3d-models/fountain-low-poly-stone-fountain-93aff8db39e84a788723ce5d891120c1 | `CC BY 4.0` | `HTTP 401 Unauthorized` — Sketchfab API token required |

**How to Resolve Sketchfab Acquisition:** Set `$env:SKETCHFAB_API_TOKEN` in a local session (from your free Sketchfab account settings) OR manually download the GLB files from the links above into `assets-pipeline/original-downloads/` before decimation.

---

## 3. Excluded Assets (`By Approval Scope`)
- `SF-07` (`25a297d4d0954fbd820a8a3ae751dc36` — *Shiva And Pavarti Lintel*, `artsmia`, `VERIFY MUSEUM NOTE`).
- All `3` `CGTrader` search listings (`UNVERIFIED`).
- `Sofa_02`/`Sofa_03` (`PH-ERR`), `Ancient Rajmahal` (Mughal mismatch), `puja mandap` (`1.5k` low-detail), `kalash` gun hits, and `dl=False` models.

---

## 4. Remaining Pending Work (`Custom Blender` & `Client Media`)
- **Custom Blender Models (`9` Pending):** `CBM-01`..`CBM-09` (`blender` CLI unavailable on local PATH; briefs locked in [STAGE_2C_CUSTOM_MODELING_CHECKLIST.md](file:///d:/my%20projects/wedding%20project/STAGE_2C_CUSTOM_MODELING_CHECKLIST.md)).
- **Client Assets (`Pending Delivery`):** Family surnames & couple names, *Muhurtham* date + timezone, Groom/Bride/Couple portraits, Engagement memories photos/videos, Venue GPS/address, Music audio track, and confirmation of Scene 7 ritual items. *(Zero RSVP functionality included.)*
