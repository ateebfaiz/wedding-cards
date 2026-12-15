<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Wedding Cards — Agents & Autonomous Governance Standard

Please refer to the comprehensive handbook at [agents/claude.md](file:///home/ateeb/wedding-cards/agents/claude.md) for full architectural guidelines, color tokens, and invariants.

## Core Rules & Invariants Summary:
1. **Design System:** Contemporary Heirloom Stationery (Warm Paper `#F8F5EE`, Deep Espresso Ink `#342C26`, Antique Gold `#B5965A`, Ceremony Accents: Olive `#545B43`, Burgundy `#702F3D`, Champagne `#CBB994`). Per-ceremony tokens live in `src/lib/ceremonyTheme.ts` and cascade via `--ceremony-*` CSS variables.
2. **Couples & Parentage:** **Ateeb Faiz** (`اطیب فیض`) s/o Respected Faiz Rasool Cheema & Yasmeen Tahira (`محترم فیض رسول چیمہ اور یاسمین طاہرہ`); **Nimra Javed** (`نمرہ جاوید`) d/o Javed Iqbal Sultani & Zahida Parveen (`جاوید اقبال سلطانی اور زاہدہ پروین`).
3. **Ceremony Timing Standard (Chronological):**
   - **Nikkah Ceremony:** Tuesday, 1 December 2026 — Daylight Function (11:00 AM onwards) at Javed Iqbal Sultani Sahib's House, Veroke Cheema. **Legacy path frozen; do not redesign without explicit request.**
   - **The Wedding Baraat:** Saturday, 26 December 2026 — Sehra Bandi 12:00 PM, Departure 1:00 PM at Ashraf Palace, G.T Road, Borewali (`https://share.google/JJLXjgeS1jexZjLMm`).
   - **Walima Reception:** Sunday, 27 December 2026 — Reception 1:00 PM, Lunch 2:00 PM at Ashraf Palace, G.T Road, Borewali (`https://share.google/JJLXjgeS1jexZjLMm`).
4. **Redesigned Ceremony Architecture:** Walima & Baraat render via `CeremonyInvitation` / `CeremonyHero` / `CeremonyProgression` / `RsvpSection`; Nikkah continues to use the untouched legacy `EventHero` body. Homepage uses themed ceremony cards plus the shared Contacts/RSVP sections.
5. **Unwrapped Full-Bleed Stationery:** Never box the page inside a card-inside-a-card wrapper. Content flows naturally across the screen with rotating mandalas and frosted ambient flares.
6. **Urdu Typography Standard:**
   - Primary Urdu Display Headings: `AA Sameer Zikran` (`.font-sameer-zikran` / `.font-zikran`).
   - Urdu Announcements & Subheadings: `AlQalam Taj Nastaleeq` (`.font-alqalam-taj` / `.font-taj`).
   - Intimate English ceremonial accents: `Marcellus` (`.font-marcellus`) and `Italianno` (`.font-script`) — scoped to redesigned pages/homepage only.
   - Strictly enforce `letter-spacing: normal !important; word-spacing: normal !important;` on all Nastaliq styles.
   - Urdu content aligns right-to-left (`text-start` with `dir="rtl"`).
7. **Envelope Experience:** `WaxSealEnvelope.tsx` uses `mandala-envelope-desktop/mobile.webp`, semantic keyboard-accessible activation (`role="button"`, Enter/Space), reduced-motion guards, and a `min-h-9` skip button.
8. **Sacred Marriage Verse Sticker:** Surah Ar-Rum (30:21) rendered via `/assets/calligraphy/quranic-marriage-verse.webp` on all ceremony heroes. **Never use `/assets/mandalas/geometric-star-ornament.webp` as a background/watermark — that asset is actually the "And We Created You in Pairs" sticker.** Use `decorative-golden-mandala.webp` for the golden mandala ornament.
9. **Navigation Locking:** Single-event tiers (`walima`, `nikkah`, `baraat`) are permanently locked. All invited/personalized pages (`?invite=` or `?to=`) are locked by default; navigation appears only with explicit `&nav=1` (host `/admin` link control).
10. **Audio Engine:** Default track `/assets/audio/wedding-song-opt.mp3` at 0s (Nikkah, Homepage). Walima & Baraat use `/assets/audio/mehndi-laga-ke-rakhna-instrumental.mp3` starting at **11 seconds** via `weddingAudio.setTrack(src, 11)`. Persistent `AudioController` on every page; procedural Web Audio SFX remain.
11. **Backgrounds:** `HeirloomAmbientBackground` honors `ceremony`: Walima and Baraat share the champagne-gold gradient + rotating `decorative-golden-mandala.webp`; Nikkah/default/Homepage render the legacy Moroccan pattern + dual `gdj-*` mandalas.
12. **Quality Gates Before Push:** `pnpm lint` (0 errors), `pnpm prebuild` (`tsc --noEmit`), `pnpm build` (0 errors), plus guest-lock and Nikkah-guard checks.
