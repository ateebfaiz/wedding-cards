'use client';

import React from 'react';
import { ContactPerson, SupportedLanguage } from '@/types/wedding';
import { Phone, MessageCircle } from 'lucide-react';

interface ContactsSectionProps {
  contacts: ContactPerson[];
  lang: SupportedLanguage;
}

export function ContactsSection({ contacts, lang }: ContactsSectionProps) {
  const isUrdu = lang === 'ur';

  return (
    <div className="w-full my-4 py-6 border-t border-[#B5965A]/35 text-start">
      <div className="mb-4">
        <span
          className={`text-xs text-[var(--ceremony-label,#702F3D)] font-black block ${
            isUrdu ? 'font-sameer-zikran text-sm' : 'font-marcellus uppercase tracking-[0.25em]'
          }`}
        >
          {isUrdu ? 'رابطہ و معلومات' : 'Contact & Information'}
        </span>
        <h3
          className={`text-xl sm:text-2xl font-black text-[#2E050B] mt-1 ${
            isUrdu ? 'font-sameer-zikran text-3xl' : 'font-playfair'
          }`}
        >
          {isUrdu ? 'کسی بھی رہنمائی کے لیے رابطہ فرمائیں' : 'For Inquiries & Guidance'}
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
        {contacts.map((contact, idx) => (
          <div
            key={idx}
            className="p-4 rounded-2xl border border-[#B5965A]/30 bg-[var(--ceremony-surface,#FCFAF6)] backdrop-blur-xs flex flex-col justify-between shadow-2xs"
          >
            <div>
              <div className="flex items-center justify-between gap-1 mb-1">
                <span
                  className={`text-sm sm:text-base font-bold text-[#2E050B] ${
                    isUrdu ? 'font-sameer-zikran text-lg' : 'font-sans'
                  }`}
                >
                  {contact.name[lang]}
                </span>
                {contact.relation && (
                  <span className="text-[10px] text-[var(--ceremony-label,#702F3D)] font-sans font-bold px-2 py-0.5 rounded-full bg-[#FAF7F2] border border-[#B5965A]/25">
                    {contact.relation[lang]}
                  </span>
                )}
              </div>
              <span className="text-xs text-[#5A4D41] font-mono tracking-wide block mb-3 font-semibold">
                {contact.phone}
              </span>
            </div>

            <div className="flex items-center gap-2 pt-2 border-t border-[#B5965A]/20">
              <a
                href={`tel:${contact.phone}`}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg bg-[#342C26] text-[#F8F5EE] text-[11px] font-sans font-semibold hover:bg-[#545B43] transition-colors"
              >
                <Phone className="w-3 h-3" />
                <span>{isUrdu ? 'کال کریں' : 'Call'}</span>
              </a>
              {contact.whatsappUrl && (
                <a
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg bg-[#25D366] text-white text-[11px] font-sans font-semibold hover:bg-[#1EBE5D] transition-colors shadow-2xs"
                >
                  <MessageCircle className="w-3 h-3" />
                  <span>WhatsApp</span>
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
