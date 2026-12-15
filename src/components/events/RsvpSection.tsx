'use client';

import React from 'react';
import { NamedGuest, SupportedLanguage } from '@/types/wedding';
import { CeremonyTheme } from '@/lib/ceremonyTheme';

interface RsvpSectionProps {
  rsvpContacts?: NamedGuest[];
  wellWishers?: NamedGuest[];
  lang: SupportedLanguage;
  theme: CeremonyTheme;
}

function GuestList({
  titleEn,
  titleUr,
  guests,
  lang,
  theme,
}: {
  titleEn: string;
  titleUr: string;
  guests: NamedGuest[];
  lang: SupportedLanguage;
  theme: CeremonyTheme;
}) {
  const isUrdu = lang === 'ur';

  return (
    <div className="flex flex-col items-center sm:items-start text-center sm:text-start">
      <h3
        className={`mb-2 ${
          isUrdu
            ? 'font-sameer-zikran text-2xl sm:text-3xl tracking-normal'
            : 'font-script text-4xl sm:text-5xl leading-none'
        }`}
        style={{ color: theme.accentDeep }}
      >
        {isUrdu ? titleUr : titleEn}
      </h3>
      <span className="w-12 h-[1px] mb-3" style={{ backgroundColor: theme.gold }} />

      <ul className="w-full space-y-2">
        {guests.map((guest, idx) => (
          <li
            key={idx}
            className="flex items-center justify-center sm:justify-start gap-2.5 text-[#2E050B]"
          >
            <span className="text-[10px]" style={{ color: theme.gold }}>
              ✦
            </span>
            <span
              className={`${
                isUrdu
                  ? 'font-alqalam-taj text-lg sm:text-xl leading-loose tracking-normal'
                  : 'font-serif text-base sm:text-lg'
              }`}
            >
              {guest.name[lang]}
            </span>
            {guest.location && (
              <span
                className={`text-[10px] sm:text-[11px] uppercase tracking-[0.12em] font-semibold ${
                  isUrdu ? 'font-alqalam-taj normal-case tracking-normal text-xs' : 'font-sans'
                }`}
                style={{ color: theme.label }}
              >
                ({guest.location[lang]})
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function RsvpSection({ rsvpContacts, wellWishers, lang, theme }: RsvpSectionProps) {
  const hasRsvp = rsvpContacts && rsvpContacts.length > 0;
  const hasWishers = wellWishers && wellWishers.length > 0;

  if (!hasRsvp && !hasWishers) return null;

  const isUrdu = lang === 'ur';

  return (
    <section className="w-full my-6 pt-6 border-t border-[#B5965A]/30 text-center">
      <div className="flex items-center justify-center gap-3 mb-4">
        <span className="w-10 h-[1px] bg-[#B5965A]/50" />
        <span
          className={`text-xs uppercase tracking-[0.24em] font-semibold ${
            isUrdu ? 'font-sameer-zikran text-base tracking-normal' : 'font-marcellus'
          }`}
          style={{ color: theme.label }}
        >
          {isUrdu ? 'رابطہ و نیک تمناؤں کے ساتھ' : 'With Warm Regards'}
        </span>
        <span className="w-10 h-[1px] bg-[#B5965A]/50" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10">
        {hasRsvp && (
          <GuestList
            titleEn="R.S.V.P"
            titleUr="آر ایس وی پی"
            guests={rsvpContacts}
            lang={lang}
            theme={theme}
          />
        )}
        {hasWishers && (
          <GuestList
            titleEn="Well Wishers"
            titleUr="نیک تمنائیں"
            guests={wellWishers}
            lang={lang}
            theme={theme}
          />
        )}
      </div>
    </section>
  );
}
