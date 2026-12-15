'use client';

import React from 'react';
import Link from 'next/link';
import { WeddingConfig, WeddingEvent, SupportedLanguage } from '@/types/wedding';
import { ceremonyCssVars, getCeremonyTheme } from '@/lib/ceremonyTheme';
import { CeremonyHero } from './CeremonyHero';
import { CountdownTimer } from '@/components/common/CountdownTimer';
import { ActionRow } from './ActionRow';
import { CeremonyProgression } from './CeremonyProgression';
import { MeetingPointCard } from './MeetingPointCard';
import { ScheduleTimeline } from './ScheduleTimeline';
import { VenueCard } from './VenueCard';
import { TravelGuide } from './TravelGuide';
import { RsvpSection } from './RsvpSection';
import { ContactsSection } from '@/components/common/ContactsSection';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';

interface CeremonyInvitationProps {
  config: WeddingConfig;
  event: WeddingEvent;
  lang: SupportedLanguage;
  guestName?: string;
  allowNavigation: boolean;
  otherEvents: WeddingEvent[];
}

export function CeremonyInvitation({
  config,
  event,
  lang,
  guestName,
  allowNavigation,
  otherEvents,
}: CeremonyInvitationProps) {
  const theme = getCeremonyTheme(event.slug);
  const isUrdu = lang === 'ur';

  const coupleNames = isUrdu
    ? `${config.couple.groom.fullName.ur} اور ${config.couple.bride.fullName.ur}`
    : `${config.couple.groom.fullName.en} & ${config.couple.bride.fullName.en}`;

  const eventAccentStyle = {
    color: theme.label,
  };

  return (
    <div
      data-ceremony={event.slug}
      className="w-full flex flex-col items-center space-y-6"
      style={ceremonyCssVars(theme) as React.CSSProperties}
    >
      {/* Personalized Guest Heading */}
      {guestName && (
        <div className="w-full my-4 py-4 border-b border-[#B5965A]/35 flex flex-col items-start text-start ceremony-rise">
          <span
            className={`text-xs font-black flex items-center gap-2 mb-2 ${
              isUrdu ? 'font-sameer-zikran text-sm tracking-normal' : 'font-marcellus uppercase tracking-[0.25em]'
            }`}
            style={eventAccentStyle}
          >
            <span className="text-[#B5965A] text-sm">✦</span>
            <span>{isUrdu ? 'بخدمتِ گرامی قدر معزز مہمان' : 'Invited with Honor'}</span>
          </span>
          <h2
            className={`text-3xl sm:text-4xl lg:text-5xl font-black text-[#2E050B] leading-tight ${
              isUrdu ? 'font-sameer-zikran text-4xl sm:text-5xl tracking-normal' : 'font-marcellus'
            }`}
          >
            {isUrdu ? `${guestName} و اہلِ خانہ` : `${guestName} & Family`}
          </h2>
          <div className="w-20 h-1 mt-3 rounded-full" style={{ backgroundColor: theme.gold }} />
        </div>
      )}

      {/* Ceremony Hero */}
      <CeremonyHero event={event} couple={config.couple} lang={lang} theme={theme} />

      {/* Countdown */}
      <CountdownTimer targetDateISO={event.dateISO} lang={lang} />

      {/* Utilities */}
      <ActionRow event={event} coupleNames={coupleNames} lang={lang} />

      {/* Baraat Ceremonial Progression Rail */}
      {event.baraatStatus?.enabled && (
        <CeremonyProgression
          steps={event.schedule}
          statusNote={event.baraatStatus.statusNote}
          lang={lang}
          theme={theme}
        />
      )}

      {/* Meeting Point */}
      {event.meetingPoint && (
        <div className="w-full">
          <MeetingPointCard meetingPoint={event.meetingPoint} lang={lang} />
        </div>
      )}

      {/* Schedule Timeline */}
      <div className="w-full">
        <ScheduleTimeline schedule={event.schedule} lang={lang} />
      </div>

      {/* Venue */}
      <div className="w-full">
        <VenueCard venue={event.venue} lang={lang} />
      </div>

      {/* Travel Guidance (when configured) */}
      {event.travelGuidance && (
        <div className="w-full">
          <TravelGuide guidance={event.travelGuidance} lang={lang} />
        </div>
      )}

      {/* Important Instructions */}
      {config.eventInstructions && (
        <div className="w-full my-4 py-6 border-t border-[#B5965A]/35 text-start">
          <div className="flex items-center gap-2 mb-2" style={eventAccentStyle}>
            <Clock className="w-4 h-4 text-[#B5965A] shrink-0" />
            <span
              className={`text-xs font-black ${
                isUrdu ? 'font-sameer-zikran text-sm tracking-normal' : 'font-marcellus uppercase tracking-[0.22em]'
              }`}
            >
              {isUrdu ? 'اہم ہدایات برائے معزز مہمانان' : 'Important Event Instructions'}
            </span>
          </div>
          <p
            className={`text-sm sm:text-base text-[#5A4D41] leading-relaxed font-bold ${
              isUrdu ? 'font-alqalam-taj text-base leading-loose tracking-normal' : 'font-serif italic'
            }`}
          >
            {config.eventInstructions[lang]}
          </p>
        </div>
      )}

      {/* Contacts */}
      {config.contacts && config.contacts.length > 0 && (
        <ContactsSection contacts={config.contacts} lang={lang} />
      )}

      {/* RSVP & Well Wishers */}
      <RsvpSection
        rsvpContacts={config.rsvpContacts}
        wellWishers={config.wellWishers}
        lang={lang}
        theme={theme}
      />

      {/* Bottom Event Switcher for multi-event guests */}
      {allowNavigation && (
        <div className="w-full mt-10 pt-8 border-t border-[#B5965A]/25 text-center">
          <span
            className={`text-xs font-bold block mb-4 ${
              isUrdu ? 'font-sameer-zikran text-sm tracking-normal' : 'font-marcellus uppercase tracking-[0.25em]'
            }`}
            style={{ color: theme.goldBright }}
          >
            {isUrdu ? 'دیگر تقریباتِ شادی' : 'Explore Other Ceremonies'}
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 text-start">
            {otherEvents.map((oEvent) => (
              <Link
                key={oEvent.slug}
                href={`/${oEvent.slug}`}
                className="p-4 rounded-2xl border border-[#B5965A]/35 bg-[var(--ceremony-surface,#FCFAF6)] backdrop-blur-md hover:border-[#DFBF73] hover:bg-[#EFE8DA]/80 transition-all flex items-center justify-between group shadow-2xs"
              >
                <div>
                  <span
                    className={`text-[10px] text-[var(--ceremony-label,#702F3D)] font-bold block ${
                      isUrdu ? 'font-sameer-zikran text-xs tracking-normal' : 'font-marcellus uppercase tracking-[0.14em]'
                    }`}
                  >
                    {oEvent.ceremonyType[lang]}
                  </span>
                  <h4
                    className={`text-base font-bold text-[#2E050B] ${
                      isUrdu ? 'font-sameer-zikran text-lg tracking-normal' : 'font-playfair'
                    }`}
                  >
                    {oEvent.title[lang]}
                  </h4>
                  <span className="text-xs text-[var(--ceremony-label,#545B43)] font-medium block mt-0.5">
                    {oEvent.formattedDate[lang]}
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-[#B5965A] group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform shrink-0" />
              </Link>
            ))}
          </div>

          <div className="pt-4 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-serif font-bold text-[var(--ceremony-label,#342C26)] hover:opacity-75 transition-opacity"
            >
              <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
              <span>{isUrdu ? 'مرکزی کارڈ پر واپس جائیں' : 'Back to Main Wedding Card'}</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
