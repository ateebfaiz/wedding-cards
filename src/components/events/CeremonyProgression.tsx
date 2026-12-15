'use client';

import React from 'react';
import { ScheduleItem, SupportedLanguage } from '@/types/wedding';
import { CeremonyTheme } from '@/lib/ceremonyTheme';
import { Clock } from 'lucide-react';

interface CeremonyProgressionProps {
  steps: ScheduleItem[];
  statusNote?: { en: string; ur: string };
  lang: SupportedLanguage;
  theme: CeremonyTheme;
}

export function CeremonyProgression({ steps, statusNote, lang, theme }: CeremonyProgressionProps) {
  const isUrdu = lang === 'ur';
  if (!steps || steps.length === 0) return null;

  return (
    <section className="w-full my-5 py-4 border-y border-[#B5965A]/35">
      <div className="flex items-center justify-center gap-2 mb-5">
        <span className="w-8 h-[1px]" style={{ backgroundColor: theme.gold }} />
        <h3
          className={`text-xs font-semibold ${
            isUrdu ? 'font-sameer-zikran text-sm tracking-normal' : 'font-marcellus uppercase tracking-[0.22em]'
          }`}
          style={{ color: theme.label }}
        >
          {isUrdu ? 'بارات کے مراحل' : 'Ceremonial Progression'}
        </h3>
        <span className="w-8 h-[1px]" style={{ backgroundColor: theme.gold }} />
      </div>

      <div className="relative flex flex-col sm:flex-row items-stretch justify-between gap-4 sm:gap-2">
        {/* Connector line on desktop */}
        <div
          className="hidden sm:block absolute top-[18px] left-8 right-8 h-[1px]"
          style={{ backgroundColor: theme.accentBorder }}
        />

        {steps.map((step, idx) => {
          const displayTime = isUrdu && step.timeUrdu ? step.timeUrdu : step.time;
          return (
            <div
              key={idx}
              className="relative flex sm:flex-col items-center sm:text-center gap-3 sm:gap-2 flex-1"
            >
              <div
                className="relative z-10 w-9 h-9 rounded-full flex items-center justify-center border shadow-2xs shrink-0"
                style={{
                  backgroundColor: theme.surface,
                  borderColor: theme.accent,
                  color: theme.accentDeep,
                }}
              >
                <span className={isUrdu ? 'font-alqalam-taj text-base' : 'font-marcellus text-sm'}>
                  {idx + 1}
                </span>
              </div>

              <div className="flex flex-col items-start sm:items-center">
                <span
                  className={`text-base sm:text-lg font-bold text-[#2E050B] ${
                    isUrdu ? 'font-sameer-zikran text-xl tracking-normal' : 'font-playfair'
                  }`}
                >
                  {step.title[lang]}
                </span>
                <span
                  className={`inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold mt-0.5 ${
                    isUrdu ? 'font-alqalam-taj text-sm tracking-normal' : 'font-marcellus'
                  }`}
                  style={{ color: theme.accentDeep }}
                >
                  <Clock className="w-3 h-3" />
                  {displayTime}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {statusNote && (
        <p
          className={`text-xs sm:text-sm text-[#5A4D41] mt-4 text-center font-medium ${
            isUrdu ? 'font-alqalam-taj text-base leading-loose tracking-normal' : 'font-serif italic'
          }`}
        >
          {statusNote[lang]}
        </p>
      )}
    </section>
  );
}
