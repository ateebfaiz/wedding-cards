import { WeddingConfig } from '@/types/wedding';

/**
 * Ateeb & Nimra — The Heirloom Digital Wedding Invitation Configuration
 * Configured with authentic family names, parentage, chronological ceremony details,
 * and emergency/RSVP contacts.
 */
export const ateebNimraWeddingConfig: WeddingConfig = {
  meta: {
    id: 'ateeb-nimra-wedding',
    title: {
      en: 'Ateeb & Nimra — Wedding Invitation',
      ur: 'دعوتِ شادی — اطیب و نمرہ',
    },
    description: {
      en: 'The digital wedding invitation festivities of Ateeb Faiz & Nimra Javed.',
      ur: 'اطیب فیض اور نمرہ جاوید کی شادی خانہ آبادی کا باوقار ڈیجیٹل دعوت نامہ۔',
    },
    url: 'https://weddingcards.app',
    defaultLanguage: 'en',
    theme: {
      palette: {
        ivory: '#FDFBF7',
        warmPaper: '#FAF7F2',
        antiqueGold: '#B5965A',
        deepOlive: '#545B43',
        darkEspresso: '#2E050B',
        mutedTaupe: '#7D7266',
        burgundy: '#8B0000',
      },
      typography: {
        englishSerif: 'Playfair Display',
        englishSans: 'Plus Jakarta Sans',
        urduNastaliq: 'Gulzar',
      },
    },
  },
  seal: {
    monogram: {
      en: 'A & N',
      ur: 'اط & ن',
    },
    sealSubtitle: {
      en: 'An invitation for you',
      ur: 'ایک پُروقار دعوت نامہ برائے معزز مہمان',
    },
    openPrompt: {
      en: 'Tap the Wax Seal to Open',
      ur: 'دعوت نامہ کھولنے کے لیے مہر پر کلک کریں',
    },
  },
  bismillah: {
    arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    translation: {
      en: 'In the name of Allah, the Most Gracious, the Most Merciful',
      ur: 'شروع اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے',
    },
  },
  couple: {
    groom: {
      fullName: {
        en: 'Ateeb Faiz',
        ur: 'اطیب فیض',
      },
      shortName: {
        en: 'Ateeb',
        ur: 'اطیب',
      },
      parents: {
        en: 'Respected Faiz Rasool Cheema & Yasmeen Tahira',
        ur: 'محترم فیض رسول چیمہ اور یاسمین طاہرہ',
      },
    },
    bride: {
      fullName: {
        en: 'Nimra Javed',
        ur: 'نمرہ جاوید',
      },
      shortName: {
        en: 'Nimra',
        ur: 'نمرہ',
      },
      parents: {
        en: 'Javed Iqbal Sultani & Zahida Parveen',
        ur: 'جاوید اقبال سلطانی اور زاہدہ پروین',
      },
    },
  },
  invitationIntro: {
    hostsLine: {
      en: 'Mr. & Mrs. Faiz Rasool Cheema',
      ur: 'محترم فیض رسول چیمہ اور یاسمین طاہرہ',
    },
    greetingLine: {
      en: 'request the honor of your company to celebrate the wedding festivities of their beloved son',
      ur: 'مسرت کے اس مبارک موقع پر اپنے فرزندِ ارجمند کی تقریبِ مسرت میں آپ کی باوقار شرکت اور دعاؤں کے طلبگار ہیں',
    },
    celebrationLine: {
      en: 'We invite you to celebrate our wedding festivities with your gracious presence',
      ur: 'ہم آپ کو اس مبارک اور پُرمسرت سفر کے آغاز میں خوش آمدید کہتے ہیں',
    },
    closingBlessing: {
      en: 'Your gracious presence and prayers are our greatest blessing',
      ur: 'آپ کی تشریف آوری اور پُرخلوص دعائیں ہمارے لیے باعثِ برکت ہوں گی',
    },
  },
  rsvpContacts: [
    {
      name: { en: 'Shahzad Cheema', ur: 'شہزاد چیمہ' },
      location: { en: 'UK', ur: 'برطانیہ' },
    },
    {
      name: { en: 'Nadeem Bhatti', ur: 'ندیم بھٹی' },
      location: { en: 'Sialkot', ur: 'سیالکوٹ' },
    },
    {
      name: { en: 'Hazeef Faiz Cheema', ur: 'حذیف فیض چیمہ' },
    },
    {
      name: { en: 'Muneeb Faiz Cheema', ur: 'منیب فیض چیمہ' },
    },
    {
      name: { en: 'Samr Faiz Cheema', ur: 'ثمر فیض چیمہ' },
    },
    {
      name: { en: 'Abdul Hadi Cheema', ur: 'عبد الہادی چیمہ' },
    },
    {
      name: { en: 'Abdul Moiz Cheema', ur: 'عبد المعیز چیمہ' },
    },
  ],
  wellWishers: [
    {
      name: { en: 'Sikandar Dhillu', ur: 'سکندر دھلو' },
      location: { en: 'Saudi Arabia', ur: 'سعودی عرب' },
    },
    {
      name: { en: 'Jamshaid Bajwa', ur: 'جمشید باجوہ' },
      location: { en: 'Italy', ur: 'اٹلی' },
    },
    {
      name: { en: 'Shahzaib Bajwa', ur: 'شہزائب باجوہ' },
      location: { en: 'Dubai', ur: 'دبئی' },
    },
    {
      name: { en: 'Shafaqat Rasool Cheema', ur: 'شفقت رسول چیمہ' },
    },
    {
      name: { en: 'Saeed Rasool Cheema', ur: 'سعید رسول چیمہ' },
    },
    {
      name: { en: 'Zahid Rasool Cheema', ur: 'زاہد رسول چیمہ' },
    },
  ],
  eventInstructions: {
    en: 'Please come on time and follow our lead and the details and event details on the map in your personalized invitation card.',
    ur: 'براہِ کرم وقت کی پابندی فرمائیں، ہماری رہنمائی پر عمل کریں اور اپنے ذاتی دعوتی کارڈ پر دیے گئے نقشے اور تقریب کی تفصیلات ملاحظہ فرمائیں۔',
  },
  contacts: [
    {
      name: {
        en: 'Faiz Rasool Cheema',
        ur: 'فیض رسول چیمہ',
      },
      relation: {
        en: 'Father',
        ur: 'والدِ محترم',
      },
      phone: '03186587882',
      whatsappUrl: 'https://wa.me/923186587882',
    },
    {
      name: {
        en: 'Muneeb Faiz',
        ur: 'منیب فیض',
      },
      relation: {
        en: 'Brother',
        ur: 'برادر',
      },
      phone: '03126587882',
      whatsappUrl: 'https://wa.me/923126587882',
    },
    {
      name: {
        en: 'Samr Faiz',
        ur: 'ثمر فیض',
      },
      relation: {
        en: 'Brother',
        ur: 'برادر',
      },
      phone: '03136587860',
      whatsappUrl: 'https://wa.me/923136587860',
    },
  ],
  events: {
    nikkah: {
      id: 'nikkah',
      slug: 'nikkah',
      title: {
        en: 'Nikkah Ceremony',
        ur: 'رسمِ نکاح',
      },
      ceremonyType: {
        en: 'Sacred Daylight Covenant Ceremony',
        ur: 'پُروقار دن کی تقریبِ عقدِ نکاح',
      },
      dateISO: '2026-12-01T11:00:00+05:00',
      formattedDate: {
        en: 'Tuesday, 1 December 2026 (Daylight)',
        ur: 'منگل، 1 دسمبر 2026 (دن کا وقت)',
      },
      timezone: 'Asia/Karachi',
      invitationNote: {
        en: 'Respected Faiz Rasool Cheema & Yasmeen Tahira and Javed Iqbal Sultani & Zahida Parveen request the honor of your presence and heartfelt prayers at the sacred Daylight Nikkah Ceremony of Ateeb Faiz and Nimra Javed.',
        ur: 'محترم فیض رسول چیمہ و یاسمین طاہرہ اور جاوید اقبال سلطانی و زاہدہ پروین اپنے بچوں اطیب فیض اور نمرہ جاوید کے مبارک عقدِ نکاح کی تقریبِ روز (دن کے وقت) میں آپ کی باوقار شرکت اور دعاؤں کے متمنی ہیں۔',
      },
      venue: {
        name: {
          en: "Javed Iqbal Sultani Sahib's House",
          ur: 'رہائش گاہ جاوید اقبال سلطانی صاحب',
        },
        hallOrSection: {
          en: 'Daylight Ceremony right at New Islamia Public Model School Building',
          ur: 'دن کا فنکشن، نیو اسلامیہ پبلک ماڈل اسکول بلڈنگ',
        },
        address: {
          en: 'Right at New Islamia Public Model School Building, Opposite GT Road Wazirabad, Veroke Cheema',
          ur: 'نیو اسلامیہ پبلک ماڈل اسکول بلڈنگ، بالمقابل جی ٹی روڈ وزیرآباد، ویروکے چیمہ',
        },
        city: {
          en: 'Veroke Cheema',
          ur: 'ویروکے چیمہ',
        },
        googleMapsUrl: 'https://maps.google.com/?q=Veroke+Cheema',
      },
      schedule: [
        {
          time: 'Daylight (11:00 AM onwards)',
          timeUrdu: 'دن 11:00 بجے سے آگے',
          title: {
            en: 'Reception of Guests',
            ur: 'معزز مہمانوں کا استقبال',
          },
          description: {
            en: 'Warm welcome of family and esteemed guests in daylight',
            ur: 'خوش آمدید اور پُروقار استقبالیہ',
          },
          iconName: 'reception',
        },
        {
          time: 'Daylight (11:30 AM)',
          timeUrdu: 'دن 11:30 بجے',
          title: {
            en: 'Solemnization of Sacred Nikkah',
            ur: 'رسمِ نکاح و ایجاب و قبول',
          },
          description: {
            en: 'Sacred covenant of marriage and prayers for the couple',
            ur: 'عقدِ نکاح اور نو بیاہتا جوڑے کے لیے دعائے خیر',
          },
          iconName: 'ceremony',
        },
        {
          time: 'Daylight (12:00 PM)',
          timeUrdu: 'دوپہر 12:00 بجے',
          title: {
            en: 'Celebratory Refreshments & Sweets',
            ur: 'ضیافت و مٹھائی کی تقسیم',
          },
          description: {
            en: 'Traditional celebratory banquet with family',
            ur: 'پُرتکلف ضیافت اور مبارکباد',
          },
          iconName: 'dinner',
        },
      ],
      travelGuidance: {
        originCity: {
          en: 'Wazirabad, Manzoorabad, Sialkot & Surrounding Areas',
          ur: 'وزیرآباد، منظور آباد، سیالکوٹ اور گردونواح',
        },
        estimatedDuration: {
          en: 'Direct access via GT Road & Sialkot-Wazirabad Road to Veroke Cheema',
          ur: 'بالمقابل جی ٹی روڈ اور سیالکوٹ روڈ تا ویروکے چیمہ',
        },
        routeTitle: {
          en: 'Veroke Cheema (Near New Islamia Public Model School)',
          ur: 'ویروکے چیمہ (نزد نیو اسلامیہ پبلک ماڈل اسکول)',
        },
        departureWindowNote: {
          en: 'Daylight ceremony. Guests are kindly requested to arrive on time and follow event details on the map.',
          ur: 'دن کا فنکشن۔ معزز مہمانوں سے گزارش ہے کہ بروقت تشریف لائیں اور کارڈ میں دی گئی تفصیلات و رہنمائی پر عمل فرمائیں۔',
        },
        advisories: [
          {
            en: 'From Manzoorabad / Wazirabad: Take GT Road northbound, direct right turn into Veroke Cheema opposite New Islamia Public Model School Building.',
            ur: 'منظور آباد اور وزیرآباد سے: جی ٹی روڈ سے ویروکے چیمہ کی طرف سیدھا راستہ، نیو اسلامیہ پبلک ماڈل اسکول بلڈنگ کے عین سامنے۔',
          },
          {
            en: 'From Sialkot & Sambrial: Travel via Sialkot-Wazirabad Road connecting to GT Road junction towards Veroke Cheema.',
            ur: 'سیالکوٹ اور سمبڑیال سے: براستہ سیالکوٹ-وزیرآباد روڈ تا جی ٹی روڈ جنکشن ویروکے چیمہ۔',
          },
        ],
      },
    },
    walima: {
      id: 'walima',
      slug: 'walima',
      title: {
        en: 'Walima Reception',
        ur: 'دعوتِ ولیمہ',
      },
      ceremonyType: {
        en: 'Celebratory Walima Lunch',
        ur: 'پُروقار ضیافتِ ولیمہ (ظہرانہ)',
      },
      dateISO: '2026-12-27T13:00:00+05:00',
      formattedDate: {
        en: 'Sunday, 27 December 2026 (Lunch)',
        ur: 'اتوار، 27 دسمبر 2026 (ظہرانہ)',
      },
      timezone: 'Asia/Karachi',
      invitationNote: {
        en: 'Mr. & Mrs. Faiz Rasool Cheema request the honor of your company to celebrate the Walima of their beloved son Ateeb Faiz with Nimra Javed.',
        ur: 'محترم فیض رسول چیمہ و یاسمین طاہرہ اپنے فرزندِ ارجمند اطیب فیض کی دعوتِ ولیمہ (ہمراہ نمرہ جاوید) میں آپ کی باوقار شرکت اور پُرخلوص دعاؤں کے متمنی ہیں۔',
      },
      venue: {
        name: {
          en: 'Ashraf Palace',
          ur: 'اشرف پیلس',
        },
        hallOrSection: {
          en: 'Reception 1:00 PM • Lunch 2:00 PM',
          ur: 'استقبالیہ 1:00 بجے • ضیافتِ طعام 2:00 بجے',
        },
        address: {
          en: 'Ashraf Palace, G.T Road, Borewali',
          ur: 'اشرف پیلس، جی ٹی روڈ، بورے والی',
        },
        city: {
          en: 'Borewali, Wazirabad / Gujranwala',
          ur: 'بورے والی، وزیرآباد / گوجرانوالہ',
        },
        googleMapsUrl: 'https://share.google/JJLXjgeS1jexZjLMm',
      },
      schedule: [
        {
          time: '01:00 PM',
          timeUrdu: 'دوپہر 1:00 بجے',
          title: {
            en: 'Reception of Guests',
            ur: 'آمدِ مہمانان و استقبالیہ',
          },
          description: {
            en: 'Warm welcome and reception of family and esteemed guests',
            ur: 'خوش آمدید اور پُروقار استقبالیہ',
          },
          iconName: 'reception',
        },
        {
          time: '02:00 PM',
          timeUrdu: 'دوپہر 2:00 بجے',
          title: {
            en: 'Walima Lunch',
            ur: 'ضیافتِ طعام',
          },
          description: {
            en: 'Traditional celebratory lunch with family and friends',
            ur: 'پُرتکلف ضیافت اور مبارکباد',
          },
          iconName: 'dinner',
        },
      ],
    },
    baraat: {
      id: 'baraat',
      slug: 'baraat',
      title: {
        en: 'The Wedding Baraat',
        ur: 'آمدِ بارات و تقریبِ رخصتی',
      },
      ceremonyType: {
        en: 'Daylight Wedding Ceremony • Sehra Bandi & Departure',
        ur: 'پُروقار دن کی تقریبِ بارات • سہرا بندی و روانگی',
      },
      dateISO: '2026-12-26T12:00:00+05:00',
      formattedDate: {
        en: 'Saturday, 26 December 2026 (Daylight)',
        ur: 'ہفتہ، 26 دسمبر 2026 (دن کا وقت)',
      },
      timezone: 'Asia/Karachi',
      invitationNote: {
        en: 'Mr. & Mrs. Faiz Rasool Cheema request the honor of your company to celebrate the Wedding Ceremony of their beloved son Ateeb Faiz with Nimra Javed. Sehra Bandi at 12:00 PM, Departure of Baraat at 1:00 PM.',
        ur: 'محترم فیض رسول چیمہ و یاسمین طاہرہ اپنے فرزندِ ارجمند اطیب فیض کی تقریبِ شادی (ہمراہ نمرہ جاوید) میں آپ کی باوقار شرکت اور پُرخلوص دعاؤں کے متمنی ہیں۔ سہرا بندی دوپہر 12:00 بجے، روانگیِ بارات دوپہر 1:00 بجے۔',
      },
      venue: {
        name: {
          en: 'Ashraf Palace',
          ur: 'اشرف پیلس',
        },
        hallOrSection: {
          en: 'Sehra Bandi 12:00 PM • Departure 1:00 PM',
          ur: 'سہرا بندی 12:00 بجے • روانگی 1:00 بجے',
        },
        address: {
          en: 'Ashraf Palace, G.T Road, Borewali',
          ur: 'اشرف پیلس، جی ٹی روڈ، بورے والی',
        },
        city: {
          en: 'Borewali, Wazirabad / Gujranwala',
          ur: 'بورے والی، وزیرآباد / گوجرانوالہ',
        },
        googleMapsUrl: 'https://share.google/JJLXjgeS1jexZjLMm',
      },
      meetingPoint: {
        title: {
          en: 'Ashraf Palace Main Foyer',
          ur: 'اشرف پیلس مین فوائر',
        },
        location: {
          en: 'Ashraf Palace, G.T Road, Borewali',
          ur: 'اشرف پیلس، جی ٹی روڈ، بورے والی',
        },
        assemblyTime: '12:00 PM',
        assemblyTimeUrdu: 'دوپہر 12:00 بجے',
        directionsUrl: 'https://share.google/JJLXjgeS1jexZjLMm',
      },
      schedule: [
        {
          time: '12:00 PM',
          timeUrdu: 'دوپہر 12:00 بجے',
          title: {
            en: 'Sehra Bandi',
            ur: 'سہرا بندی',
          },
          description: {
            en: 'The ceremonial turban tying and blessings for the groom',
            ur: 'دولہا کی سہرا بندی اور دعائے خیر',
          },
          iconName: 'ceremony',
        },
        {
          time: '01:00 PM',
          timeUrdu: 'دوپہر 1:00 بجے',
          title: {
            en: 'Departure of Baraat',
            ur: 'روانگیِ بارات',
          },
          description: {
            en: 'The wedding procession departs for the bride’s home',
            ur: 'بارات روانہ ہوگی',
          },
          iconName: 'celebration',
        },
        {
          time: 'Afternoon',
          timeUrdu: 'بعد از دوپہر',
          title: {
            en: 'Rukhsati',
            ur: 'رخصتی',
          },
          description: {
            en: 'Departing blessings for the bride and groom',
            ur: 'دلہن کی دعاؤں کے سائے میں رخصتی',
          },
          iconName: 'departure',
        },
      ],
      baraatStatus: {
        enabled: true,
        currentStage: 'Assembly',
        statusNote: {
          en: 'Sehra Bandi at 12:00 PM and Departure at 1:00 PM from Ashraf Palace, G.T Road, Borewali.',
          ur: 'سہرا بندی دوپہر 12:00 بجے اور روانگی دوپہر 1:00 بجے اشرف پیلس، جی ٹی روڈ، بورے والی سے۔',
        },
        liveMapUrl: 'https://share.google/JJLXjgeS1jexZjLMm',
      },
    },
  },
  eventOrder: ['nikkah', 'walima', 'baraat'],
  audio: {
    enabledByDefault: true,
    ambientSoundEnabled: true,
    soundEffectsEnabled: true,
    ambientVolume: 0.25,
    effectsVolume: 0.4,
  },
};
