# Wedding Cards — Agents & Claude System Handbook
*Comprehensive Technical Blueprint, Behavioral Standards, Design Governance, and Architecture Registry for Autonomous Agents and Human Engineers.*

---

## 🏛️ 1. Project Overview & Vision

**Repository:** `ateebfaiz/wedding-cards`  
**Active Production Branch:** `ateeb-nimra-invitation` (PR #2)  
**Primary Stack:** Next.js 16.4.6 (Turbopack, React 19, TypeScript, Tailwind CSS v4)  
**Design Standard:** Contemporary Heirloom Stationery (Refined, cultural, authentic subcontinental Pakistani wedding aesthetics)

The objective of this project is to build an interactive, bilingual (English & Urdu Nastaliq), audio-enriched digital wedding invitation experience for the wedding festivities of **Ateeb Faiz** and **Nimra Javed**.

The experience delivers the intimacy of physical heirloom stationery combined with modern web capabilities:
- **Wax-Sealed Mandala Envelope:** Interactive unsealing sequence with procedural wax-crack physics, realistic atmospheric drop shadows, and confetti blast.
- **Dual Rotating Celestial Mandalas:** Arabesque disc and geometric mandala watermarks with frosted ambient light flares.
- **Per-Ceremony Visual Identity (Walima & Baraat):** Dedicated champagne-gold evening aesthetic (Walima) and burgundy-gold celebration chrome (Baraat) over a shared champagne-gold mandala backdrop, driven by `src/lib/ceremonyTheme.ts`.
- **Nikkah Legacy Path (Frozen):** `/nikkah` renders the original `EventHero` stationery path and must remain pixel-identical unless explicitly requested.
- **Authentic Islamic Calligraphy:** Bismillah Al-Rahman Al-Raheem vector banner and the Surah Ar-Rum (30:21) sacred marriage verse sticker (`quranic-marriage-verse.webp`).
- **Multi-tier Audience Access Controls:** Invited/personalized pages are navigation-locked by default (zero navigation bar, zero recommendations) unless explicitly unlocked with `&nav=1` by the host/admin tool.
- **Persistent Media Controls:** Audio controller and language switcher are permanently accessible on all invitation pages.
- **Host Private Portal (`/admin`):** Deterministic link generation, navigation control, and WhatsApp invitation dispatch.

---

## 🌿 2. The Contemporary Heirloom Design System

The visual identity combines traditional stationery craftsmanship with contemporary typography. Avoid dark saturated gradients everywhere, heavy gaming aesthetics, or generic templated UI.

### Color Tokens
```css
:root {
  --color-paper: #F8F5EE;        /* Primary warm stationery background */
  --color-paper-deep: #EFE8DA;   /* Secondary paper accent & borders */
  --color-surface: #FCFAF6;      /* High-clarity card canvas surface */
  --color-ink: #342C26;          /* Deep espresso primary text ink */
  --color-ink-muted: #5A4D41;    /* Muted espresso secondary text */
  --color-antique-gold: #B5965A; /* Restrained metallic filigree & dividers */
  --color-bright-gold: #DFBF73;  /* Luminous accent gold */
  --color-royal-navy: #081226;   /* Envelope & background depth */
  --color-olive: #545B43;        /* Nikkah ceremonial accent */
  --color-burgundy: #702F3D;     /* Baraat ceremonial accent */
  --color-champagne: #CBB994;    /* Walima ceremonial accent */
}
```

### Per-Ceremony Theme Map (`src/lib/ceremonyTheme.ts`)
- Every redesigned section reads from CSS custom properties (`--ceremony-accent`, `--ceremony-accent-deep`, `--ceremony-accent-soft`, `--ceremony-accent-border`, `--ceremony-accent-contrast`, `--ceremony-label`, `--ceremony-surface`, `--ceremony-wash`, `--ceremony-gold`, `--ceremony-gold-bright`).
- **Walima:** antique gold/bronze chrome (`#B5965A`, `#8A6A32`) with champagne wash (`#CBB994`).
- **Baraat:** burgundy chrome (`#702F3D`, `#4A1B26`) with bright gold accents (`#DFBF73`).
- **Nikkah:** theme map mirrors the legacy resolved values; the legacy JSX branch in `EventClientView` is rendered untouched.
- Shared components (`ScheduleTimeline`, `VenueCard`, `CountdownTimer`, `MeetingPointCard`) use `var(--ceremony-*, <legacy-literal>)` so unthemed legacy pages compute identical colors.

### Typography Hierarchy
- **English Display & Headings:** `Playfair Display` / `Cinzel` / `Cormorant Garamond`.
- **Intimate Ceremony Editorial (Walima, Baraat, Homepage accents):** `Marcellus` (`.font-marcellus`) and `Italianno` (`.font-script`). Loaded via the Google Fonts link in `src/app/layout.tsx`; never applied to legacy Nikkah-only markup.
- **Urdu Display & Titles:** `AA Sameer Zikran` (`.font-sameer-zikran` / `.font-zikran`).
- **Urdu Subheadings & Announcements:** `AlQalam Taj Nastaleeq` (`.font-alqalam-taj` / `.font-taj`).
- **English Body & UI Accents:** `Plus Jakarta Sans` / `DM Sans`.
- **Urdu Ligature Integrity Rule:** **NEVER** apply positive `letter-spacing` to Urdu Nastaliq text. Always enforce `letter-spacing: normal !important; word-spacing: normal !important;`.
- **Reading Direction Rule:** Urdu text flows right-to-left (`dir="rtl"` with logical `text-start`).

---

## 👥 3. Verified Entities, Parentage & Event Registry

### The Couple
- **Groom:** **Ateeb Faiz** (`اطیب فیض`, shortName: `اطیب`)
  - Parents: Respected Faiz Rasool Cheema & Yasmeen Tahira (`محترم فیض رسول چیمہ اور یاسمین طاہرہ`)
- **Bride:** **Nimra Javed** (`نمرہ جاوید`, shortName: `نمرہ`)
  - Parents: Javed Iqbal Sultani & Zahida Parveen (`جاوید اقبال سلطانی اور زاہدہ پروین`)

### Emergency / RSVP Contacts
- **Faiz Rasool Cheema:** `0318-6587882` (Father, Call & WhatsApp)
- **Muneeb Faiz:** `0312-6587882` (Brother, Call & WhatsApp)
- **Samr Faiz:** `0313-6587860` (Brother, Urdu: `ثمر فیض`, Call & WhatsApp)

### RSVP & Well Wishers (from printed card, configured in `rsvpContacts` / `wellWishers`)
- **R.S.V.P:** Shahzad Cheema (UK), Nadeem Bhatti (Sialkot), Hazeef Faiz Cheema, Muneeb Faiz Cheema, Samr Faiz Cheema, Abdul Hadi Cheema, Abdul Moiz Cheema.
- **Well Wishers:** Sikandar Dhillu (Saudi Arabia), Jamshaid Bajwa (Italy), Shahzaib Bajwa (Dubai), Shafaqat Rasool Cheema, Saeed Rasool Cheema, Zahid Rasool Cheema.

### Event Instructions
- *"Please come on time and follow our lead and the details and event details on the map in your personalized invitation card."*  
- (Urdu: `براہِ کرم وقت کی پابندی فرمائیں، ہماری رہنمائی پر عمل کریں اور اپنے ذاتی دعوتی کارڈ پر دیے گئے نقشے اور تقریب کی تفصیلات ملاحظہ فرمائیں۔`)

### The Ceremonies (Chronological Order)

| Ceremony | Route | Date | Time | Venue & Location | Ceremonial Theme |
|---|---|---|---|---|---|
| **Nikkah Ceremony** | `/nikkah` | Tuesday, 1 December 2026 | Daylight (11:00 AM onwards) | Javed Iqbal Sultani Sahib's House, New Islamia Public Model School Building, Opposite GT Road Wazirabad, Veroke Cheema | Olive / legacy frozen path |
| **The Wedding Baraat** | `/baraat` | Saturday, 26 December 2026 | Sehra Bandi 12:00 PM • Departure 1:00 PM | Ashraf Palace, G.T Road, Borewali (`https://share.google/JJLXjgeS1jexZjLMm`) | Burgundy & gold — redesigned ceremonial page |
| **Walima Reception** | `/walima` | Sunday, 27 December 2026 | Reception 1:00 PM • Lunch 2:00 PM | Ashraf Palace, G.T Road, Borewali (`https://share.google/JJLXjgeS1jexZjLMm`) | Champagne & gold — redesigned ceremony page |

**Chronological Order:** `nikkah` (1 Dec) → `baraat` (26 Dec) → `walima` (27 Dec).

---

## ✉️ 4. Envelope & Opening Experience

1. **Assets:** `/assets/envelope/mandala-envelope-desktop.webp` (landscape) and `/assets/envelope/mandala-envelope-mobile.webp` (portrait).
2. **Interactive States (`WaxSealEnvelope.tsx`):**
   - **Idle:** Soft hover drift with a pulsing seal hotspot (`motion-safe:animate-ping`).
   - **Activation:** Semantic `role="button"` container with `tabIndex={0}`, Enter/Space keyboard support, and `aria-label`; clicking or keyboard activation plays wax crack SFX and starts the configured ceremony track.
   - **Confetti:** For Nikkah and Baraat, metallic confetti launches with a slight delay; disabled when `prefers-reduced-motion: reduce`.
   - **Open Transition:** Scales/fades to reveal the invitation canvas.
   - **Skip Option:** Accessible skip button (`min-h-9` touch target) reveals the card immediately and starts music.

---

## 🔒 5. Audience Governance & Navigation Security Matrix

### Guest Access Tiers
- `walima`: Single ceremony (Colleagues, professional network, acquaintances).
- `nikkah`: Single ceremony (Close family & elders).
- `baraat`: Single ceremony (Close family & wedding party).
- `reception`: Multi-ceremony (Walima & Baraat).
- `all`: Full celebration (Family and closest friends).

### Strict Navigation Lock (Invariant)
1. **Single-event tiers (`walima`, `nikkah`, `baraat`) are permanently locked:** `allowNavigation = false` regardless of params. No top navbar, no *"Explore Other Ceremonies"*, no *"Back to Main Wedding Card"*.
2. **All invited / personalized pages (`?invite=` or `?to=`) are locked by default:** navigation only appears when the link explicitly includes `&nav=1` (generated by `/admin` for multi-event guests when enabled).
   - Explicit `&nav=0` always disables navigation.
   - Unpersonalized direct visits without invitation params may show navigation.
3. **Out-of-Scope Gate Protection:** Tampering with a locked guest URL to another ceremony shows the dignified `Ceremony Specific Invitation` notice with a button back to their designated ceremony.
4. **Single-event admin links** always append `&nav=0`; multi-event links explicitly set `&nav=1` or `&nav=0`.

### Persistent Audio & Language Controls (Mandatory)
On ALL pages — including locked invitations — the floating audio controller (`AudioController`) and language toggle are ALWAYS visible, interactive, and playable.

---

## 🎵 6. Audio Engine & Ceremony Music

- **`src/lib/audio.ts` (`weddingAudio`):** Procedural Web Audio SFX (wax crack, chimes, tactile plucks) + looping HTMLAudio background track.
- **Default track:** `/assets/audio/wedding-song-opt.mp3` starting at 0s (used by Nikkah and Homepage).
- **Redesigned ceremony track (Walima & Baraat):** `/assets/audio/mehndi-laga-ke-rakhna-instrumental.mp3` starting at **11 seconds**.
  - Configured on route mount via `weddingAudio.setTrack(src, startAtSeconds)`; `EventClientView` resets the default track for non-redesigned routes so Nikkah is unaffected.
  - Start offset is applied once metadata is loaded (`loadedmetadata` or immediate seek if `readyState >= 1`), guarded by `isPlaying` to avoid restarts after stop.
  - `toggleMusic`, `toggleMute`, and `AudioController` remain compatible with whichever track is configured.

---

## 🎨 7. Redesigned Ceremony Architecture (Walima & Baraat)

- **Route gating:** `EventClientView.tsx` computes `isRedesignedCeremony = event.slug === 'walima' || event.slug === 'baraat'` and renders `<CeremonyInvitation>` for those slugs. The legacy Nikkah JSX branch remains untouched.
- **Components:**
  - `src/components/events/CeremonyInvitation.tsx` — themed page body with `data-ceremony` CSS variables, guest heading, hero, countdown, actions, progression, venue, contacts, RSVP, optional nav.
  - `src/components/events/CeremonyHero.tsx` — Bismillah banner, couple script line, detailed ceremony title, date pill, time spotlight chips, unboxed invitation note, and the Surah Ar-Rum (30:21) verse sticker.
  - `src/components/events/CeremonyProgression.tsx` — hairline step rail rendering the ceremony schedule milestones with status note.
  - `src/components/events/RsvpSection.tsx` — two-column `R.S.V.P` / `Well Wishers` hairline lists.
  - `src/components/common/ContactsSection.tsx` — shared contacts cards used by Homepage and redesigned ceremony pages (Nikkah keeps its inline legacy markup).
- **Homepage:** ceremony cards use `getCeremonyTheme` + `ceremonyCssVars`, shared contacts, and the RSVP/Well Wishers section; script ampersand accent.

### ⚠️ Asset Trap (Verified)
- **`public/assets/mandalas/geometric-star-ornament.webp` is NOT a geometric star — it is the "And We Created You in Pairs" verse sticker (600×600).** Never use it as a background watermark or rotating ornament.
- The proper verse sticker is `public/assets/calligraphy/quranic-marriage-verse.webp`.
- The proper golden mandala ornament is `public/assets/mandalas/decorative-golden-mandala.webp`.
- `HeirloomAmbientBackground.tsx` honors `ceremony`: `walima` and `baraat` share the champagne-gold gradient + rotating `decorative-golden-mandala.webp`; undefined/`nikkah` and the homepage render the legacy `moroccan-pattern-bg.webp` + dual `gdj-*` mandala layout.

---

## 🧪 8. Quality Gates & Verification Protocol

Before shipping changes:
1. `pnpm lint`: ESLint must pass with **0 errors**.
2. `pnpm prebuild`: `tsc --noEmit` must pass with 0 type errors (also runs automatically before `pnpm build`).
3. `pnpm build`: Next.js Turbopack compilation must pass with 0 TypeScript/ESLint errors.
4. Verify with headless Chrome at Mobile (390×844) and Desktop (1440×900) for `/`, `/nikkah`, `/walima`, `/baraat` (with `?opened=true` and guest params).
5. **Nikkah guard:** `/nikkah` legacy render path must remain unchanged; remember animated backgrounds/countdown create pixel noise in screenshot diffs — confirm DOM markers (`data-ceremony`, `R.S.V.P`) are absent on Nikkah and config nikkah block is untouched.
6. Verify guest-locked routes: `?invite=reception&to=Guest` (no nav) vs `&nav=1` (nav shown); audience gate still works.
7. Zero occurrences of legacy names (`عاطب`, `Mian`, `Ahmad`, `Arfa`); strict Urdu spelling `اطیب فیض`, `نمرہ جاوید`.
8. Zero placeholder copy such as "will be updated soon" in `src/`.
