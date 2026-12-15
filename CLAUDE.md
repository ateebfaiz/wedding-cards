# Claude & Agents Project Reference

Please see the comprehensive handbook at [agents/claude.md](file:///home/ateeb/wedding-cards/agents/claude.md) for full architecture standards, invariants, color tokens, and testing protocols.

### Key Commands:
- **Dev Server:** `pnpm dev`
- **Lint:** `pnpm lint`
- **Type Check (prebuild):** `pnpm prebuild` (`tsc --noEmit`)
- **Build & Type Check:** `pnpm build`

### Essential Invariants & Governance:
- **Design Standard:** Contemporary Heirloom (`#F8F5EE`, `#342C26`, `#B5965A`, `#DFBF73`, `#081226`). Full-bleed unwrapped stationery.
- **Redesigned Pages:** Walima & Baraat use `CeremonyInvitation` + theme tokens (`src/lib/ceremonyTheme.ts`), `Marcellus`/`Italianno` accents, champagne-gold shared background, and the Mehndi instrumental track from 11 seconds. **Nikkah legacy path is frozen/pixel-identical.**
- **The Couple:**
  - Groom: Ateeb Faiz (Urdu: `اطیب فیض`, shortName: `اطیب`)
  - Bride: Nimra Javed (Urdu: `نمرہ جاوید`, shortName: `نمرہ`)
  - Groom Parents: Mr. & Mrs. Faiz Rasool Cheema (Urdu: `محترم فیض رسول چیمہ اور یاسمین طاہرہ`)
  - Bride Parents: Javed Iqbal Sultani & Zahida Parveen (Urdu: `جاوید اقبال سلطانی اور زاہدہ پروین`)
- **Ceremonial Dates & Venues (Chronological):**
  - **Nikkah:** Tuesday, 1 December 2026, 11:00 AM onwards at Javed Iqbal Sultani Sahib's House, New Islamia Public Model School Building, Opposite GT Road Wazirabad, Veroke Cheema.
  - **Baraat:** Saturday, 26 December 2026 — Sehra Bandi 12:00 PM, Departure 1:00 PM at Ashraf Palace, G.T Road, Borewali (`https://share.google/JJLXjgeS1jexZjLMm`).
  - **Walima:** Sunday, 27 December 2026 — Reception 1:00 PM, Lunch 2:00 PM at Ashraf Palace, G.T Road, Borewali (`https://share.google/JJLXjgeS1jexZjLMm`).
- **Emergency / RSVP Contacts:**
  - Faiz Rasool Cheema: `0318-6587882` (Call & WhatsApp)
  - Muneeb Faiz: `0312-6587882` (Call & WhatsApp)
  - Samr Faiz: `0313-6587860` (Urdu: `ثمر فیض`, Brother, Call & WhatsApp)
  - RSVP & Well Wishers lists live in `rsvpContacts` / `wellWishers` config arrays.
- **Event Instructions:** "Please come on time and follow our lead and the details and event details on the map in your personalized invitation card."
- **Envelope Card:** `/assets/envelope/mandala-envelope-desktop.webp` + `mandala-envelope-mobile.webp`, keyboard-accessible activation, reduced-motion aware, wax crack SFX.
- **Celebratory Confetti:** Launched upon opening Nikkah and Baraat with a slight procedural delay (disabled for reduced motion).
- **Audience Governance & Navigation Lock:** Single-event tiers are permanently locked. All invited/personalized pages (`?invite=` or `?to=`) are locked by default; only `&nav=1` from `/admin` enables navigation. Zero other-event recommendations on locked pages.
- **Persistent Media & Controls:** Floating audio controller (`AudioController`) and language toggle (`LanguageSwitcher` / `Globe`) are active and accessible on EVERY page, regardless of lock status.
- **Audio:** Default track `/assets/audio/wedding-song-opt.mp3` (Nikkah/Homepage). Walima & Baraat use `/assets/audio/mehndi-laga-ke-rakhna-instrumental.mp3` starting at 11s via `weddingAudio.setTrack(src, 11)`.
- **Asset Trap:** `/assets/mandalas/geometric-star-ornament.webp` is actually the "And We Created You in Pairs" sticker — never use it as a background/watermark. Use `/assets/mandalas/decorative-golden-mandala.webp`; the verse sticker is `/assets/calligraphy/quranic-marriage-verse.webp`.
- **Urdu Typography Integrity:** Strictly `letter-spacing: normal !important;` on Urdu Nastaliq text to prevent word ligature tearing.
