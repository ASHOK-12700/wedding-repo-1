# Royal Telugu Wedding Experience — Visual Redesign Documentation

## 1. Existing Architecture & Preserved Capabilities
Built directly inside the existing React 18 + TypeScript + Vite + Three.js (`HeroAmbientCanvas`) application without restarting or replacing core modules:
- **Preserved Hero (`#section-invitation`):** Retained existing emerald-arch photography, layout, maroon *toranam* valance, typography, and CTAs verbatim.
- **Preserved Core Controls:** `AudioManager.ts` / `AudioControlPill.tsx`, `ChapterRail.tsx` (`2D Calm` toggle + 8-chapter progress indicator), `CountdownTimer.tsx` (IST tabular-numerals countdown), `MemoriesGalleryDialog.tsx`, `CreditsDialog.tsx` (`prefers-reduced-motion` toggle), `DirectionsCard.tsx`, `CustomWeddingCursor.tsx`, and configurable `WEDDING_CONFIG` placeholders with zero invented personal details or RSVP controls.

## 2. Integrated Verified Assets & Fallback Note
- **Previously Staged Scene Artwork (`public/assets/images/scenes/`):** `ganesha-sculptural-hero.jpg`, `hero-emerald-arch.jpg`, `venue-palace-courtyard.jpg`, `details-floral-sanctum.jpg`, `journey-colonnade.jpg`, `mandap-kalyana-stage.jpg`.
- **Newly Integrated Verified Local CC0 1.0 PBR Material Maps (`public/assets/materials/`, Poly Haven):**
  - `ph_crepe_satin/crepe_satin_diff_1k.png` — Kanjeevaram crimson silk texture on Hero Ribbon Curtain.
  - `ph_floral_jacquard/floral_jacquard_diff_1k.png` — Embossed weave on Chapter III Folded Patrika flaps.
  - `ph_quatrefoil_jacquard_fabric/quatrefoil_jacquard_fabric_diff_1k.png` — Emerald brocade panels on Chapter IV Groom Stage.
  - `ph_rosewood_veneer1/rosewood_veneer1_diff_1k.png` & `ph_velour_velvet/velour_velvet_diff_1k.png` — Carved rosewood chest lid and crimson velvet bridal framing in Chapter V.
- **Image Generation Limitation:** Four additional custom generation calls via `gemini-nano-banana-3` returned `HTTP 503 UNAVAILABLE`; resolved without degrading quality by layering existing studio scenes with verified Poly Haven CC0 textile/wood maps and custom South Indian SVG architectural/ceremonial motifs (`TeluguSvgMotifs.tsx`).

## 3. Chapter-by-Chapter Redesign & Components
| Chapter | Component | Key Visual & Interactive Treatment |
| :--- | :--- | :--- |
| Intro | `src/ui/GaneshaIntro.tsx` | Full-screen opaque emerald shrine with feathered mask fusion, dual flickering *nilavilakku* diya haloes, slow camera push-in, pointer parallax, jasmine petals, and `HeroAmbientCanvas`. |
| Hero Cover | `src/ui/HeroRibbonCurtain.tsx` | Pleated Kanjeevaram crimson silk curtain with zari borders covering `#section-invitation`; click or horizontal swipe-to-cut ceremonial ribbon parts curtains to reveal the Hero. |
| Chapter II | `src/ui/DestinationArrivalStage.tsx` | Layered 2.5D courtyard approach with carved sandstone pillar rails, mango-leaf *toranam*, twilight lamp glows, scroll-driven `view()` zoom, and floating venue plaque. |
| Chapter III | `src/ui/FoldedInvitationCard.tsx` | 3D perspective royal maroon & gold-foil tri-fold patrika (click or drag to unfold) revealing an expanding gold lotus-heart motif, Ceremony Date/Time, `CountdownTimer`, and Schedule. |
| Chapter IV | `src/ui/GroomSilkStage.tsx` | Royal emerald-gold jacquard silk curtains parting horizontally to uncover the rosewood-framed Groom portrait slot and family lineage. |
| Chapter V | `src/ui/BrideJewelleryStage.tsx` | Distinct hinged carved rosewood & temple-gold *kasu mala* jewellery chest lifting upward (`rotateX`) to reveal the jasmine-adorned Bride showcase. |
| Chapter VI | `src/ui/ProcessionCorridorStage.tsx` | Three-plane twilight colonnade procession featuring scroll-panned *Nadaswaram*, *Thavil*, and *Chatri* silhouettes, foreground garlands, and falling golden petals. |
| Chapter VII | `src/ui/MandapamRevealStage.tsx` | Four-pillar sandstone Kalyana Mandapam portal framing with swaying brass temple bells, flickering diya sparks, mandap camera settle, Couple reveal, and Memories trigger. |
| Chapter VIII | `src/ui/ClosingFinaleSection.tsx` | Removed the Chapter 8 "Sending Messages" (`GuestWishesPanel`) form completely; replaced with twilight floral courtyard finale featuring dual brass lamps, Memories highlights, `DirectionsCard`, family blessing, and **Replay Experience**. |

## 4. Motion, Performance & Responsive Decisions
- **Performance (`16 GB RAM` + integrated GPU Chrome):** Single WebGL canvas at any time (`introUnlocked` handoff between `GaneshaIntro` and `#section-invitation`); GPU-composited `transform`/`opacity` transitions; `content-visibility: auto; contain-intrinsic-block-size: auto 720px` on below-the-fold sections; `IntersectionObserver`-paused `PetalAtmosphere`; native CSS `@supports ((animation-timeline: view()) and (animation-range: entry))` for scroll depth; `prefers-reduced-motion` and `2D Calm` parity.
- **QA Verification (`tsc -b && vite build` + Headless Chrome CDP):**
  - Build: `52` modules compiled cleanly (`dist/index.html`, `dist/assets/`).
  - Desktop (`1280×800`) & Mobile (`390×844`): `0` console errors, zero horizontal overflow (`scrollWidth: 1265/1280` desktop, `390/390` mobile), `html.intro-locked` + `inert` lock enforced through Ganesha Intro and Crimson Silk Ribbon states, custom cursor disabled automatically on mobile (`< 900px`), `sendMessagesRemoved: true`, `rsvpMatch: false`, `rawBrackets: []`, and Replay cleanly returns to the locked Ganesha shrine.
- **Known Limitations / Pending Client Content:** External Google Fonts stylesheet requests returned `net::ERR_NAME_NOT_RESOLVED` inside the offline sandbox (system serif/sans fallbacks rendered cleanly). Client couple names, ceremony ISO date/timezone, venue coordinates/address, portrait URLs, gallery media, and ceremonial audio track remain cleanly configurable placeholders in `src/config/weddingConfig.ts`.
