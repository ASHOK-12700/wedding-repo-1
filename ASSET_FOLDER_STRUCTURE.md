# ASSET FOLDER STRUCTURE & LOADING MANIFEST (TELUGU / SOUTH INDIAN)

> **Purpose:** Clean, progressive-loading asset structure aligned with the verified Stage 2A audit (`Phase A–D`), separating verified 3D assets, Blender custom builds, and pending client media.

---

## 1. Complete `public/assets/` Directory Tree

```text
public/
├── wasm/
│   ├── draco/                    # Self-hosted Google Draco GLTF decoders
│   └── basis/                    # Self-hosted Binomial BasisU/KTX2 transcoders
└── assets/
    ├── models/
    │   ├── invitation/
    │   │   └── royal_telugu_crest.glb         # Scene 1 custom extruded monogram (<5k tris, Phase A)
    │   ├── palace/
    │   │   ├── palace_exterior_kit.glb        # South Indian facade bays, stepped parapets, courtyard (Phase A)
    │   │   ├── courtyard_fountain.glb         # Decimated Low Poly Stone Fountain (≤25k tris, Phase A/B)
    │   │   └── banana_plantain.glb            # Verified Banana Tree / Plant (3.3k–4.4k tris, Phase A)
    │   ├── entrance/
    │   │   ├── entrance_doors_rigged.glb      # Hinged South Indian teak doors or retopo'd Ornate Door (Phase A)
    │   │   ├── mango_leaf_toranam.glb         # Custom mamidi aaku + marigold/jasmine lintel arch (Phase A)
    │   │   ├── lotus_golden_urli.glb          # Decimated Lotus Golden Urli (≤12k tris, Phase A)
    │   │   └── nilavilakku_deepam.glb         # Kerala Lamp LowPoly Nilavilakku (1,950 faces, Phase A)
    │   ├── wedding-hall/
    │   │   ├── wedding_hall_shell.glb         # Durbar hall dome, walls, inlaid marble floor (Phase B)
    │   │   ├── south_indian_pillar.glb        # Decimated Hindu Temple Pillar (≤18k tris, instanced ×12, Phase B)
    │   │   ├── chandelier_hero.glb            # Chandelier_01 / Chandelier_02 + 12k mobile LOD (Phase B)
    │   │   ├── puja_ghanti_bell.glb           # Decimated Puja Ghanti brass bell (≤8k tris, Phase B)
    │   │   └── hall_lounge_sofa.glb           # Sofa_01 re-skinned maroon silk-velvet (Phase B)
    │   ├── groom-room/
    │   │   ├── groom_suite_shell.glb          # Rosewood/teak suite shell + 2.6×3.8m doorway (Phase B)
    │   │   ├── groom_console.glb              # ClassicConsole_01 (7.5k tris, Phase B)
    │   │   ├── groom_armchair_ottoman.glb     # ArmChair_01 + Ottoman_01 maroon velvet (Phase B)
    │   │   └── carved_wooden_elephant.glb     # Carved Wooden Elephant heritage accent (2.7k tris, Phase B)
    │   ├── bride-room/
    │   │   ├── bride_suite_shell.glb          # Ivory/teak suite + animated silk curtains + custom diwan (Phase B)
    │   │   ├── bride_vanity_mirror.glb        # ornate_mirror_01 + baked jasmine crest drape (Phase B)
    │   │   └── bride_nightstand.glb           # ClassicNightstand_01 (2k tris, Phase B)
    │   ├── corridors/
    │   │   ├── corridor_arch_bay.glb          # Single South Indian colonnade bay, instanced ×7 (Phase C)
    │   │   ├── brass_diya_lantern.glb         # Hanging Poly Haven diya lantern (12.7k tris, ×7, Phase C)
    │   │   └── floor_oil_lamp.glb             # Retopo'd Traditional Brass Oil Lamp (≤1.5k tris, ×14, Phase C)
    │   ├── mandap/
    │   │   ├── mandap_canopy.glb              # 4-pillar Telugu mandap, jasmine/marigold canopy & bells (Phase C)
    │   │   └── wedding_stage_dais.glb         # Stepped marble dais, couple arch & Scene 8 balustrade (Phase C)
    │   └── decorations/
    │       ├── portrait_frame_hero.glb        # fancy_picture_frame_02 (+ 12k mobile LOD, shared Scenes 4, 5, 7)
    │       ├── brass_urns.glb                 # brass_vase_03 & brass_vase_04 (shared Scenes 3, 7)
    │       └── floral_clusters_instanced.glb  # Baked CC0 Star Jasmine, Marigold & Red Rose cards
    ├── textures/
    │   ├── ktx2/                              # Compressed KTX2 maps (UASTC normals / ETC1S albedo)
    │   │   ├── teak_veneer_albedo.ktx2
    │   │   ├── rosewood_veneer_albedo.ktx2
    │   │   ├── granite_sandstone_albedo.ktx2
    │   │   ├── marble_ivory_albedo.ktx2
    │   │   ├── maroon_velvet_albedo.ktx2
    │   │   ├── antique_gold_orm.ktx2
    │   │   ├── muggu_kolam_alpha.ktx2
    │   │   └── lightmaps/                     # Pre-baked Cycles GI lightmaps per zone
    │   └── fallback/                          # Curated 2D WebP stills for WebGL fallback mode
    ├── images/
    │   ├── couple/                            # CLIENT-PROVIDED ONLY (Empty until delivery)
    │   │   ├── groom-portrait.webp            # [GROOM_PORTRAIT_PLACEHOLDER]
    │   │   ├── bride-portrait.webp            # [BRIDE_PORTRAIT_PLACEHOLDER]
    │   │   └── couple-stage-portrait.webp     # [COUPLE_PORTRAIT_PLACEHOLDER]
    │   └── memories/                          # CLIENT-PROVIDED ONLY (Empty until delivery)
    │       ├── pre-wedding/                   # WebP/AVIF photos + optional MP4/WebM
    │       ├── engagement/                    # WebP/AVIF photos
    │       └── moments/                       # Couple memories + poster thumbnails
    ├── audio/                                 # CLIENT-PROVIDED ONLY (Empty until delivery)
    │   ├── wedding-theme.mp3                  # [CLIENT_MUSIC_TRACK_URL]
    │   └── wedding-theme.m4a                  # iOS Safari AAC companion encode
    └── environment/
        ├── evening_courtyard_2k.hdr           # Desktop HDRI (Poly Haven CC0)
        └── evening_courtyard_1k.hdr           # Mobile HDRI (Poly Haven CC0)
```

---

## 2. Progressive Chunk Loading & Client Rules
- **Phase A (Critical Boot, `≤5 MB` mobile / `≤8 MB` desktop):** WASM decoders, HDRI, `royal_telugu_crest.glb`, `palace_exterior_kit.glb`, `entrance_doors_rigged.glb`, `mango_leaf_toranam.glb`, `nilavilakku_deepam.glb`, `lotus_golden_urli.glb`.
- **Phase B (Hall & Suites, background once `Scene 1` opens):** `wedding-hall/*`, `groom-room/*`, `bride-room/*`, `portrait_frame_hero.glb`, `images/couple/*`.
- **Phase C (Corridor & Mandap, starts at `u ≥ 0.25`):** `corridors/*`, `mandap/*`, `decorations/floral_*`.
- **Phase D (On-Demand):** `images/memories/*` and `audio/wedding-theme.*` stream strictly on user interaction.
- **No fabricated photos or random music:** `images/` and `audio/` remain empty until client assets are supplied.
