'use client';

import React from 'react';
import Image from 'next/image';
import { Calendar } from 'lucide-react';
import { WeddingConfig, WeddingEvent, SupportedLanguage } from '@/types/wedding';
import { CeremonyTheme } from '@/lib/ceremonyTheme';
import { weddingAudio } from '@/lib/audio';

interface CeremonyHeroProps {
  event: WeddingEvent;
  couple: WeddingConfig['couple'];
  lang: SupportedLanguage;
  theme: CeremonyTheme;
}

export function CeremonyHero({ event, couple, lang, theme }: CeremonyHeroProps) {
  const isUrdu = lang === 'ur';

  const coupleLine = isUrdu
    ? `${couple.groom.fullName.ur} اور ${couple.bride.fullName.ur}`
    : `${couple.groom.shortName?.en || couple.groom.fullName.en} & ${couple.bride.shortName?.en || couple.bride.fullName.en}`;

  const timeHighlights = event.schedule.slice(0, 2);

  return (
    <div className="w-full flex flex-col items-center text-center my-2 sm:my-3 ceremony-rise">
      {/* Sacred Bismillah Banner */}
      <div
        onClick={() => weddingAudio.playSacredChime(432)}
        className="relative w-full max-w-[540px] sm:max-w-[620px] aspect-[2000/1648] mx-auto mb-0 cursor-pointer group transition-all duration-500 filter drop-shadow-md hover:drop-shadow-[0_0_35px_rgba(223,191,115,0.7)] active:scale-98"
        title="Touch to receive sacred barakah chime"
      >
        <Image
          src="/assets/calligraphy/bismillah-islamic-vector.webp"
          alt="Bismillah Al-Rahman Al-Raheem"
          fill
          sizes="(max-width: 640px) 100vw, 620px"
          className="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
          priority
        />
      </div>

      {/* Hero Title Area with Ceremony Watermark */}
      <div className="relative w-full flex flex-col items-center py-4 sm:py-6 my-2">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
          <div className="relative w-[300px] h-[300px] sm:w-[420px] sm:h-[420px] opacity-[0.14]">
            <Image
              src="/assets/mandalas/decorative-golden-mandala.webp"
              alt=""
              aria-hidden="true"
              fill
              sizes="(max-width: 640px) 300px, 420px"
              className="object-contain"
            />
          </div>
        </div>

        <div className="relative z-10 flex flex-col items-center">
          {/* Script Couple Line */}
          <span
            className={
              isUrdu
                ? 'font-alqalam-taj text-2xl sm:text-3xl text-[#5A4D41] mb-1'
                : 'font-script text-4xl sm:text-5xl text-[#5A4D41] leading-none mb-1'
            }
          >
            {coupleLine}
          </span>

          {/* Ceremony Eyebrow */}
          <span
            className={`text-xs sm:text-sm my-1 ${
              isUrdu
                ? 'font-sameer-zikran text-lg sm:text-xl tracking-normal'
                : 'font-marcellus uppercase tracking-[0.22em]'
            }`}
            style={{ color: theme.label }}
          >
            {event.ceremonyType[lang]}
          </span>

          {/* Main Ceremony Title */}
          <h1
            className={`my-1.5 leading-tight text-[#2E050B] ${
              isUrdu
                ? 'font-sameer-zikran text-4xl sm:text-6xl font-black'
                : 'font-marcellus text-3xl sm:text-5xl'
            }`}
          >
            {event.title[lang]}
          </h1>

          {/* Date Pill */}
          <div
            className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full border my-2 shadow-2xs"
            style={{
              color: theme.label,
              borderColor: theme.accentBorder,
              backgroundColor: theme.accentSoft,
            }}
          >
            <Calendar className="w-4 h-4" />
            <span
              className={`text-xs sm:text-sm font-bold ${
                isUrdu ? 'font-alqalam-taj text-base tracking-normal' : 'font-marcellus'
              }`}
            >
              {event.formattedDate[lang]}
            </span>
          </div>

          {/* Time Spotlight Chips */}
          {timeHighlights.length > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mt-1.5">
              {timeHighlights.map((item, idx) => (
                <div
                  key={idx}
                  className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border bg-[#FFFDF8]/80"
                  style={{ borderColor: theme.accentBorder }}
                >
                  <span
                    className={`text-[11px] sm:text-xs font-bold ${
                      isUrdu ? 'font-alqalam-taj text-sm tracking-normal' : 'font-marcellus uppercase tracking-[0.08em]'
                    }`}
                    style={{ color: theme.accentDeep }}
                  >
                    {isUrdu && item.timeUrdu ? item.timeUrdu : item.time}
                  </span>
                  <span className="w-1 h-1 rounded-full" style={{ backgroundColor: theme.gold }} />
                  <span
                    className={`text-[11px] sm:text-xs text-[#5A4D41] font-semibold ${
                      isUrdu ? 'font-alqalam-taj text-sm tracking-normal' : 'font-sans'
                    }`}
                  >
                    {item.title[lang]}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Ornamental Hairline Divider */}
      <div className="w-full max-w-sm flex items-center justify-center gap-3 my-2">
        <span className="flex-1 h-[1px] bg-gradient-to-r from-transparent to-[#B5965A]/60" />
        <span className="text-[#B5965A] text-xs">✦</span>
        <span className="flex-1 h-[1px] bg-gradient-to-l from-transparent to-[#B5965A]/60" />
      </div>

      {/* Unboxed Stationery Invitation Note */}
      <p
        className={`max-w-2xl mx-auto text-base sm:text-lg text-[#3D342C] leading-relaxed px-2 ${
          isUrdu
            ? 'font-alqalam-taj text-xl sm:text-2xl leading-loose tracking-normal'
            : 'font-serif italic'
        }`}
      >
        {event.invitationNote[lang]}
      </p>

      {/* Sacred Quranic Marriage Verse */}
      <div
        onClick={() => weddingAudio.playSacredChime(528)}
        className="relative mx-auto mt-5 flex flex-col items-center justify-center cursor-pointer group transition-all duration-500"
        title="Surah Ar-Rum (30:21) - Click to listen"
      >
        <div className="relative w-44 h-44 sm:w-52 sm:h-52 transition-all duration-500 filter drop-shadow-[0_10px_25px_rgba(52,44,38,0.12)] group-hover:drop-shadow-[0_0_40px_rgba(181,150,90,0.65)] group-hover:scale-105 active:scale-95">
          <Image
            src="/assets/calligraphy/quranic-marriage-verse.webp"
            alt="Surah Ar-Rum: 21 Marriage Verse"
            fill
            sizes="(max-width: 640px) 176px, 208px"
            className="object-contain"
          />
        </div>
      </div>
    </div>
  );
}
