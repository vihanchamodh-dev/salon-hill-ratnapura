(() => {
  const SALON_PHONE = '94777191181';

  const SERVICE_DATA = {
    hair: {
      fig: '01 / HAIR',
      photo: 'assets/hero-hair.jpg',
      alt: 'Glossy natural wavy hair styled at Salon Hill',
      caption: {
        en: 'Precision shaping, nourishment & soft movement',
        si: 'හිසකෙස් කැපීම, පෝෂණය සහ ස්වභාවික නිමාව'
      },
      items: [
        {
          en: {
            title: 'Precision Haircut & Signature Blow-dry',
            desc: 'Tailored framing, wash, scalp massage, and lightweight brush finish built to hold in humidity.',
            duration: '45 – 60 min'
          },
          si: {
            title: 'හිසකෙස් කැපීම සහ බ්ලෝ-ඩ්‍රයි',
            desc: 'ඔබේ මුහුණේ හැඩයට ගැළපෙන කැපුම, සේදීම සහ උණුසුම් දේශගුණයට ඔරොත්තු දෙන ස්වභාවික නිමාව.',
            duration: 'මිනිත්තු 45 – 60'
          },
          bookingValue: 'Precision Haircut & Blow-dry'
        },
        {
          en: {
            title: 'Botanical Hair Spa & Scalp Ritual',
            desc: 'Warm oil infusion, steam conditioning, and tension-relieving scalp work for dry or stressed hair.',
            duration: '60 min'
          },
          si: {
            title: 'හිසකෙස් ස්පා සහ හිස්කබල ප්‍රතිකාරය',
            desc: 'වියළි හා පීඩිත හිසකෙස් සඳහා උණුසුම් තෙල් සත්කාරය, වාෂ්ප පෝෂණය සහ සුවදායී සම්බාහනය.',
            duration: 'මිනිත්තු 60'
          },
          bookingValue: 'Botanical Hair Spa & Scalp Ritual'
        },
        {
          en: {
            title: 'Soft Colour, Root Touch-up & Gloss',
            desc: 'Ammonia-conscious tones and translucent shine treatments tailored to natural dark espresso hair.',
            duration: '90 – 120 min'
          },
          si: {
            title: 'හිසකෙස් වර්ණ ගැන්වීම සහ ග්ලොස් සත්කාරය',
            desc: 'ස්වභාවික තද දුඹුරු හා කළු හිසකෙස් සඳහා දීප්තිමත්, මෘදු වර්ණ ගැන්වීම්.',
            duration: 'මිනිත්තු 90 – 120'
          },
          bookingValue: 'Hair Colour & Glossing'
        },
        {
          en: {
            title: 'Keratin & Frizz-Control Smoothing',
            desc: 'Restorative protein smoothing designed for Ratnapura’s moisture without flattening natural volume.',
            duration: '120 – 150 min'
          },
          si: {
            title: 'කෙරටින් සහ හිසකෙස් සුමට කිරීම',
            desc: 'තෙතමනය හේතුවෙන් හිසකෙස් පිපීම පාලනය කරන මෘදු ප්‍රෝටීන් සත්කාරය.',
            duration: 'මිනිත්තු 120 – 150'
          },
          bookingValue: 'Precision Haircut & Blow-dry'
        }
      ]
    },
    skin: {
      fig: '02 / SKIN',
      photo: 'assets/ritual-facial.jpg',
      alt: 'Warm botanical facial mask treatment at Salon Hill',
      caption: {
        en: 'Barrier-first cleansing, calm hydration & brightening',
        si: 'සම පිරිසිදු කිරීම, තෙතමනය රැකීම සහ පැහැපත් කිරීම'
      },
      items: [
        {
          en: {
            title: 'Clarifying Herbal & Clay Facial',
            desc: 'Deep pore cleansing, gentle steam, extraction care, and soothing botanical clay mask.',
            duration: '60 min'
          },
          si: {
            title: 'ඖෂධීය ෆේෂල් සත්කාරය',
            desc: 'සමේ සිදුරු ගැඹුරින් පිරිසිදු කර සම සමතුලිත කරන ස්වභාවික සත්කාරය.',
            duration: 'මිනිත්තු 60'
          },
          bookingValue: 'Clarifying Herbal Facial'
        },
        {
          en: {
            title: 'Hydration & Skin Barrier Ritual',
            desc: 'Calming lymphatic facial massage with moisture-rich serums for tired or sun-exposed skin.',
            duration: '75 min'
          },
          si: {
            title: 'තෙතමනය හා සම ආරක්ෂණ සත්කාරය',
            desc: 'අව්වෙන් හා වෙහෙසෙන් පීඩිත සමට සිසිලස හා පෝෂණය ලබාදෙන මුහුණු සම්බාහනය.',
            duration: 'මිනිත්තු 75'
          },
          bookingValue: 'Hydration & Barrier Skin Ritual'
        },
        {
          en: {
            title: 'Event Glow & De-Tan Clean-up',
            desc: 'Express exfoliation and brightening mask designed for same-week dinners, photos, or ceremonies.',
            duration: '40 min'
          },
          si: {
            title: 'ඉක්මන් ග්ලෝ ක්ලීන්-අප් සත්කාරය',
            desc: 'උත්සව හෝ විශේෂ අවස්ථා සඳහා සමට නැවුම් පැහැයක් ලබාදෙන කෙටි සත්කාරය.',
            duration: 'මිනිත්තු 40'
          },
          bookingValue: 'Clarifying Herbal Facial'
        }
      ]
    },
    brows: {
      fig: '03 / GROOMING',
      photo: 'assets/detail-brow.jpg',
      alt: 'Precision brow and lash grooming at Salon Hill',
      caption: {
        en: 'Clean brow architecture, lashes & hand/foot care',
        si: 'ඇහිබැම හැඩගැන්වීම සහ නියපොතු සත්කාර'
      },
      items: [
        {
          en: {
            title: 'Architectural Threading & Brow Shaping',
            desc: 'Measured brow mapping and clean threading that respects natural fullness.',
            duration: '20 min'
          },
          si: {
            title: 'ඇහිබැම හැඩගැන්වීම (Threading)',
            desc: 'ඔබේ මුහුණේ ස්වභාවික පෙනුම රැකෙන සේ පිළිවෙළට ඇහිබැම සැකසීම.',
            duration: 'මිනිත්තු 20'
          },
          bookingValue: 'Threading & Brow Shaping'
        },
        {
          en: {
            title: 'Lash Lift & Natural Tint',
            desc: 'Gentle upward curl and dark definition without heavy extensions.',
            duration: '45 min'
          },
          si: {
            title: 'ලෑෂ් ලිෆ්ට් සහ ටින්ට්',
            desc: 'කෘත්‍රිම බවකින් තොරව ඇහිපිහාටු ස්වභාවිකව ඉහළට හා පැහැදිලිව සැකසීම.',
            duration: 'මිනිත්තු 45'
          },
          bookingValue: 'Threading & Brow Shaping'
        },
        {
          en: {
            title: 'Classic Manicure & Cuticle Care',
            desc: 'Nail shaping, warm soak, neat cuticle work, hand massage, and sheer or classic polish.',
            duration: '45 min'
          },
          si: {
            title: 'මැනිකියුර් සහ දෑත් සත්කාරය',
            desc: 'නියපොතු හැඩගැන්වීම, සම්බාහනය සහ පිරිසිදු පොලිෂ් නිමාව.',
            duration: 'මිනිත්තු 45'
          },
          bookingValue: 'Manicure / Pedicure Care'
        },
        {
          en: {
            title: 'Restorative Pedicure Ritual',
            desc: 'Warm mineral soak, heel smoothing, exfoliation, and relaxing lower-leg massage.',
            duration: '60 min'
          },
          si: {
            title: 'පෙඩිකියුර් සහ පාද සත්කාරය',
            desc: 'උණුසුම් ජල සත්කාරය, පාද පිරිසිදු කිරීම සහ වෙහෙස නිවන සම්බාහනය.',
            duration: 'මිනිත්තු 60'
          },
          bookingValue: 'Manicure / Pedicure Care'
        }
      ]
    },
    bridal: {
      fig: '04 / BRIDAL',
      photo: 'assets/salon-interior.jpg',
      alt: 'Salon Hill quiet styling stations for bridal preparation',
      caption: {
        en: 'Private trials, Kandyan & modern dressing',
        si: 'මනාලියන් හැඩගැන්වීම සහ විශේෂ උත්සව සේවා'
      },
      items: [
        {
          en: {
            title: 'Kandyan, Indian & Modern Bridal Dressing',
            desc: 'Luminous skin-first makeup, saree draping, and secure floral or jewellery placement for full wedding days.',
            duration: 'By consultation'
          },
          si: {
            title: 'උඩරට, ඉන්දියානු හා නවීන මනාලියන් හැඩගැන්වීම',
            desc: 'දවස පුරා රැඳෙන ස්වභාවික මේකප්, සාරි ඇඳීම සහ ආභරණ පැළඳවීම.',
            duration: 'උපදේශනය මත'
          },
          bookingValue: 'Bridal & Occasion Consultation'
        },
        {
          en: {
            title: 'Homecoming & Bridesmaid Styling',
            desc: 'Coordinated hair and soft glam tailored to saree or lehenga tones and outdoor daylight.',
            duration: 'By consultation'
          },
          si: {
            title: 'දෙවන ගමන සහ යෙහෙළියන් හැඩගැන්වීම',
            desc: 'ඇඳුම් පැළඳුම් වලට ගැළපෙන සේ කොණ්ඩා මෝස්තර සහ මෘදු මේකප්.',
            duration: 'උපදේශනය මත'
          },
          bookingValue: 'Bridal & Occasion Consultation'
        },
        {
          en: {
            title: 'Pre-Wedding Skin & Hair Prep Plan',
            desc: '30-day gentle conditioning schedule before your wedding date—no harsh last-minute experiments.',
            duration: 'Consultation'
          },
          si: {
            title: 'විවාහයට පෙර සම හා හිසකෙස් සූදානම් කිරීම',
            desc: 'මංගල දිනයට පෙර සම හා හිසකෙස් ස්වභාවිකව පෝෂණය කරන සැලසුම.',
            duration: 'උපදේශනය'
          },
          bookingValue: 'Bridal & Occasion Consultation'
        }
      ]
    }
  };

  const I18N = {
    en: {
      topLocation: 'Aroos Shopping Center, Ratnapura',
      brandSub: 'Ratnapura · Est. Aroos Center',
      navServices: 'Services',
      navSpace: 'The Space',
      navBridal: 'Bridal',
      navVisit: 'Visit & Hours',
      bookVisit: 'Book a Visit',
      heroEyebrow: 'Aroos Shopping Center · Ratnapura',
      heroTitle: 'Unhurried beauty,<br /><em>quietly crafted</em><br />in Ratnapura.',
      heroLead:
        'Tucked inside Aroos Shopping Center, Salon Hill is a calm studio for tailored hair care, restorative skin rituals, brow precision, and timeless bridal dressing.',
      heroBookCta: 'Request an Appointment',
      heroMenuCta: 'Explore Service Menu →',
      factLocationLabel: 'Location',
      factLocationVal: 'Aroos Shopping Center, Ratnapura',
      factHoursLabel: 'Morning Opening',
      factHoursVal: 'Opens 8:30 AM (Fri)',
      factDirectLabel: 'Direct Line',
      heroCaption: 'Natural finish & warm daylight styling',
      philLabel: 'THE STUDIO APPROACH',
      philQuote:
        '“Good salon work shouldn’t feel rushed or heavy. We listen first, protect hair and skin health, and send you back into Ratnapura feeling unmistakably yourself.”',
      philSub:
        'Walk-ins are welcomed when chairs allow; morning slots starting at 8:30 AM can be held quickly via WhatsApp or a phone call.',
      servicesEyebrow: 'TREATMENT DIRECTORY',
      servicesTitle: 'Tailored services,<br /><em>without the guesswork.</em>',
      servicesAside:
        'Select a discipline below. Every appointment begins with a short one-on-one consultation so we can match products and timing to your hair texture or skin type.',
      catHair: 'Hair Studio',
      catSkin: 'Skin & Facials',
      catBrows: 'Brows & Grooming',
      catBridal: 'Bridal & Occasion',
      consultTitle: 'Need advice before booking?',
      consultText:
        'Send us a quick message on WhatsApp with a photo of your hair or skin goal and we’ll recommend the right duration and session.',
      consultBtn: 'Message on WhatsApp →',
      spaceCaption: 'Quiet stations inside Aroos Shopping Center',
      spaceEyebrow: 'INSIDE AROOS CENTER',
      spaceTitle: 'Step off the street,<br /><em>into calm order.</em>',
      spaceCopy:
        'Conveniently situated inside Aroos Shopping Center at the heart of Ratnapura, our space is arranged for privacy and clean workflow—warm linen, sterilized tools between every guest, and unhurried chair time.',
      pillar1Title: 'Sanitized Tools, Every Guest',
      pillar1Desc: 'Freshly laundered towels and disinfected brushes, combs, and metal instruments before each seat.',
      pillar2Title: 'Sri Lankan Climate Care',
      pillar2Desc: 'Humidity-aware styling and gentle hydration balanced for Ratnapura’s warm tropical weather.',
      facialCaption: 'Gentle barrier-first skin rituals',
      bridalEyebrow: 'OCCASIONS & DETAILS',
      bridalTitle: 'From morning brows<br />to <em>Poruwa &amp; homecoming.</em>',
      bridalCopy:
        'Whether you’re stopping in before work for clean brow shaping or planning months ahead for a Ratnapura wedding, we keep skin luminous rather than caked—respecting natural undertone and camera daylight.',
      bridalItem1: 'Kandyan, Indian & modern bridal dressing consultations',
      bridalItem2: 'Pre-event skin & hair conditioning timelines',
      bridalItem3: 'Bridesmaid, mother-of-the-bride & homecoming bookings',
      bridalCta: 'Inquire for Bridal Dates',
      detailCaption: 'Close-range brow, lash & finishing precision',
      visitEyebrow: 'FIND SALON HILL',
      visitTitle: 'Aroos Shopping Center,<br /><em>Ratnapura.</em>',
      visitAddrLabel: 'Address',
      visitAddrLine: 'Located in Aroos Shopping Center',
      visitPhoneLabel: 'Phone & WhatsApp',
      visitPhoneNote: 'Tap to call directly or message on WhatsApp for slot availability.',
      visitHoursLabel: 'Opening Hours',
      visitHoursMain: 'Opens 8:30 AM (Friday)',
      visitHoursNote: 'Please call or WhatsApp ahead for evening closing times and public holiday hours.',
      visitGoogleLabel: 'Google Listing',
      visitReviewCount: '(3 Google reviews)',
      visitReviewInvite:
        'Visited us recently? Leaving an honest review on Google Maps helps neighbours in Ratnapura find us.',
      mapCardTitle: 'Directions & Quick Actions',
      mapCardDesc:
        'Open directly in Google Maps for turn-by-turn navigation to Aroos Shopping Center, or send us a WhatsApp pin request.',
      openMaps: 'Open in Google Maps',
      copyAddress: 'Copy Address & Plus Code',
      drawerTitle: 'Request a Visit',
      fieldName: 'Your Name',
      fieldService: 'Service',
      fieldDate: 'Preferred Date',
      fieldTime: 'Select Time Slot (Opens 8:30 AM)',
      fieldNotes: 'Notes (optional)',
      previewLabel: 'WHATSAPP MESSAGE PREVIEW',
      sendWhatsapp: 'Confirm Time & Send WhatsApp (+94 77 719 1181)',
      copyMsg: 'Copy Message',
      callDirectly: 'Call Salon',
      bookRowBtn: 'Book'
    },
    si: {
      topLocation: 'අරූස් සාප්පු සංකීර්ණය, රත්නපුර',
      brandSub: 'රත්නපුර · අරූස් සාප්පු සංකීර්ණය',
      navServices: 'සේවාවන්',
      navSpace: 'අපේ සැලෝනය',
      navBridal: 'මනාලියන්',
      navVisit: 'ලිපිනය සහ වේලාවන්',
      bookVisit: 'වේලාවක් වෙන්කරන්න',
      heroEyebrow: 'අරූස් සාප්පු සංකීර්ණය · රත්නපුර',
      heroTitle: 'කලබලයෙන් තොර,<br /><em>සියුම් රූපලාවණ්‍ය</em><br />සත්කාරය.',
      heroLead:
        'රත්නපුර අරූස් සාප්පු සංකීර්ණය තුළ පිහිටි Salon Hill, හිසකෙස්, සම, ඇහිබැම සහ මනාලියන් හැඩගැන්වීම සඳහා වෙන් වූ සන්සුන්, පිරිසිදු රූපලාවණ්‍යාගාරයකි.',
      heroBookCta: 'වේලාවක් වෙන්කර ගන්න',
      heroMenuCta: 'සේවාවන් බලන්න →',
      factLocationLabel: 'ස්ථානය',
      factLocationVal: 'අරූස් සාප්පු සංකීර්ණය, රත්නපුර',
      factHoursLabel: 'උදෑසන විවෘත කිරීම',
      factHoursVal: 'පෙ.ව. 8:30 සිට (සිකුරාදා)',
      factDirectLabel: 'දුරකථන අංකය',
      heroCaption: 'ස්වභාවික හා දීප්තිමත් හිසකෙස් නිමාව',
      philLabel: 'අපේ ක්‍රමවේදය',
      philQuote:
        '“හොඳ සැලෝන් සත්කාරයක් කිසිවිටෙක කලබලකාරී හෝ අධික නොවිය යුතුය. අපි පළමුව ඔබට සවන් දී, හිසකෙස් හා සමේ සෞඛ්‍යය රැකෙන පරිදි සත්කාර කරන්නෙමු.”',
      philSub:
        'පෙ.ව. 8:30 සිට උදෑසන වේලාවන් WhatsApp හෝ දුරකථන ඇමතුමකින් ඉක්මනින් වෙන්කර ගත හැක.',
      servicesEyebrow: 'සේවා නාමාවලිය',
      servicesTitle: 'ඔබටම ගැළපෙන,<br /><em>විශ්වාසනීය සත්කාර.</em>',
      servicesAside:
        'පහතින් අංශයක් තෝරන්න. සෑම සත්කාරයකටම පෙර ඔබේ හිසකෙස් සහ සමේ ස්වභාවය පරීක්ෂා කර සුදුසුම ක්‍රමය තීරණය කෙරේ.',
      catHair: 'හිසකෙස්',
      catSkin: 'සම සහ ෆේෂල්',
      catBrows: 'ඇහිබැම සහ නියපොතු',
      catBridal: 'මනාලියන්',
      consultTitle: 'වෙන්කිරීමට පෙර උපදෙසක් අවශ්‍යද?',
      consultText:
        'ඔබට අවශ්‍ය විලාසිතාව හෝ සමේ තත්ත්වය WhatsApp මගින් අපට එවන්න — සුදුසුම සත්කාරය සහ කාලය අපි කියන්නෙමු.',
      consultBtn: 'WhatsApp පණිවිඩයක් යවන්න →',
      spaceCaption: 'අරූස් සාප්පු සංකීර්ණය තුළ සන්සුන් වටපිටාව',
      spaceEyebrow: 'අභ්‍යන්තර පරිසරය',
      spaceTitle: 'නගරයේ කලබලයෙන් මිදී,<br /><em>සන්සුන් පරිසරයකට.</em>',
      spaceCopy:
        'රත්නපුර නගර මධ්‍යයේ අරූස් සාප්පු සංකීර්ණයේ පිහිටි අපේ සැලෝනය සෑම අමුත්තෙකුටම පෞද්ගලිකත්වය, පිරිසිදුකම සහ ජීවාණුහරණය කළ උපකරණ සහිතව සේවය සපයයි.',
      pillar1Title: 'සෑම අයෙකුටම පිරිසිදු උපකරණ',
      pillar1Desc: 'සෑම සේවාවකටම පෙර පිරිසිදු තුවා සහ විෂබීජහරණය කළ පනා හා උපකරණ භාවිතා කෙරේ.',
      pillar2Title: 'රත්නපුර දේශගුණයට ගැළපෙන සත්කාර',
      pillar2Desc: 'උණුසුම් හා තෙතමනය සහිත දේශගුණයට ඔරොත්තු දෙන හිසකෙස් හා සමේ සත්කාර.',
      facialCaption: 'මෘදු හා ආරක්ෂිත මුහුණු සත්කාර',
      bridalEyebrow: 'විශේෂ අවස්ථා',
      bridalTitle: 'දෛනික හැඩගැන්වීමේ සිට<br /><em>මංගල දිනය දක්වා.</em>',
      bridalCopy:
        'උදෑසන රැකියාවට පෙර ඇහිබැම සැකසීමේ සිට මංගල දිනය දක්වා, ඡායාරූපවලට හා දිවා ආලෝකයට ස්වභාවිකව ගැළපෙන නිමාවක් අපි ලබා දෙන්නෙමු.',
      bridalItem1: 'උඩරට, ඉන්දියානු සහ නවීන මනාලියන් හැඩගැන්වීම්',
      bridalItem2: 'විවාහයට පෙර සම හා හිසකෙස් පෝෂණ වැඩසටහන්',
      bridalItem3: 'දෙවන ගමන සහ යෙහෙළියන් හැඩගැන්වීමේ පැකේජ',
      bridalCta: 'මංගල දින විමසන්න',
      detailCaption: 'ඇහිබැම සහ ඇහිපිහාටු සියුම් නිමාව',
      visitEyebrow: 'අපව හමුවන්න',
      visitTitle: 'අරූස් සාප්පු සංකීර්ණය,<br /><em>රත්නපුර.</em>',
      visitAddrLabel: 'ලිපිනය',
      visitAddrLine: 'අරූස් සාප්පු සංකීර්ණය තුළ',
      visitPhoneLabel: 'දුරකථන / WhatsApp',
      visitPhoneNote: 'වේලාවන් විමසීමට ඇමතුමක් හෝ WhatsApp පණිවිඩයක් යොමු කරන්න.',
      visitHoursLabel: 'විවෘත වේලාවන්',
      visitHoursMain: 'පෙ.ව. 8:30 සිට විවෘතයි (සිකුරාදා)',
      visitHoursNote: 'සවස වසන වේලාවන් හා නිවාඩු දින සඳහා පෙර විමසන්න.',
      visitGoogleLabel: 'Google සටහන',
      visitReviewCount: '(Google සමාලෝචන 3)',
      visitReviewInvite:
        'ඔබ අපේ සේවාව ලබා ගත්තා නම් Google Maps හි ඔබේ අදහස එක් කරන්න.',
      mapCardTitle: 'ගමන් මග සහ ඉක්මන් සබැඳි',
      mapCardDesc:
        'අරූස් සාප්පු සංකීර්ණය වෙත පහසුවෙන් පැමිණීමට Google Maps විවෘත කරන්න.',
      openMaps: 'Google Maps හි බලන්න',
      copyAddress: 'ලිපිනය පිටපත් කරන්න',
      drawerTitle: 'වේලාවක් වෙන්කරන්න',
      fieldName: 'ඔබේ නම',
      fieldService: 'අවශ්‍ය සේවාව',
      fieldDate: 'දිනය',
      fieldTime: 'වේලාව තෝරන්න (පෙ.ව. 8:30 සිට)',
      fieldNotes: 'අමතර සටහන් (අත්‍යවශ්‍ය නොවේ)',
      previewLabel: 'WHATSAPP පණිවිඩය',
      sendWhatsapp: 'වේලාව තහවුරු කර WhatsApp යවන්න (+94 77 719 1181)',
      copyMsg: 'පණිවිඩය පිටපත් කරන්න',
      callDirectly: 'අමතන්න',
      bookRowBtn: 'වෙන්කරන්න'
    }
  };

  let currentLang = 'en';
  let currentCategory = 'hair';

  const serviceListEl = document.getElementById('service-list');
  const categoryPhotoEl = document.getElementById('category-photo');
  const categoryFigEl = document.getElementById('category-fig');
  const categoryCaptionEl = document.getElementById('category-caption');
  const tabBtns = document.querySelectorAll('.tab-btn');
  const langBtns = document.querySelectorAll('.lang-btn');

  // Booking drawer elements
  const drawer = document.getElementById('booking-drawer');
  const backdrop = document.getElementById('booking-backdrop');
  const closeDrawerBtn = document.getElementById('close-booking');
  const bookingForm = document.getElementById('booking-form');
  const clientName = document.getElementById('client-name');
  const clientService = document.getElementById('client-service');
  const clientDate = document.getElementById('client-date');
  const clientTime = document.getElementById('client-time');
  const clientNotes = document.getElementById('client-notes');
  const previewEl = document.getElementById('whatsapp-preview');
  const whatsappSendLink = document.getElementById('whatsapp-send-link');
  const slotBtns = document.querySelectorAll('.slot-btn');
  const copyMsgBtn = document.getElementById('copy-booking-msg');
  const toastEl = document.getElementById('toast');

  // Mobile drawer
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  // Live Ratnapura time in Asia/Colombo
  function updateClock() {
    const el = document.getElementById('ratnapura-time');
    if (!el) return;
    try {
      const now = new Date();
      const timeStr = new Intl.DateTimeFormat('en-LK', {
        timeZone: 'Asia/Colombo',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      }).format(now);
      el.textContent = `Ratnapura ${timeStr}`;
    } catch {
      el.textContent = 'Ratnapura (LKT)';
    }
  }

  function renderServices(cat) {
    currentCategory = cat;
    const data = SERVICE_DATA[cat];
    if (!data) return;

    tabBtns.forEach((btn) => {
      const active = btn.dataset.cat === cat;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    categoryPhotoEl.src = data.photo;
    categoryPhotoEl.alt = data.alt;
    categoryFigEl.textContent = data.fig;
    categoryCaptionEl.textContent = data.caption[currentLang];

    serviceListEl.innerHTML = data.items
      .map((item) => {
        const copy = item[currentLang];
        const bookLabel = I18N[currentLang].bookRowBtn;
        return `
          <article class="service-row">
            <div>
              <h3 class="service-row__title">${copy.title}</h3>
              <p class="service-row__desc">${copy.desc}</p>
            </div>
            <div class="service-row__meta">
              <span class="duration-pill">${copy.duration}</span>
              <button
                type="button"
                class="row-book-btn"
                data-open-booking
                data-preselect="${item.bookingValue}"
              >
                ${bookLabel}
              </button>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === 'si' ? 'si' : 'en';
    langBtns.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.lang === lang);
    });

    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) {
        if (dict[key].includes('<br') || dict[key].includes('<em')) {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    renderServices(currentCategory);
    updateWhatsappPreview();
  }

  function buildWhatsappText() {
    const name = clientName.value.trim() || (currentLang === 'si' ? 'අමුත්තෙක්' : 'Guest');
    const service = clientService.value;
    const date = clientDate.value || (currentLang === 'si' ? 'ලබාගත හැකි දිනයක්' : 'Next available day');
    const time = clientTime.value;
    const notes = clientNotes.value.trim();

    let text = `Hello Salon Hill (Aroos Shopping Center),\nI'd like to request an appointment:\n• Name: ${name}\n• Service: ${service}\n• Preferred Date: ${date}\n• Time: ${time}`;
    if (notes) {
      text += `\n• Notes: ${notes}`;
    }
    return text;
  }

  function updateWhatsappPreview() {
    const msg = buildWhatsappText();
    previewEl.textContent = msg;
    if (whatsappSendLink) {
      whatsappSendLink.href = `https://wa.me/${SALON_PHONE}?text=${encodeURIComponent(msg)}`;
    }
  }

  function openBooking(preselect) {
    if (preselect) {
      const options = Array.from(clientService.options);
      const match = options.find((opt) => opt.value === preselect);
      if (match) clientService.value = preselect;
    }
    if (!clientDate.value) {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      clientDate.value = tomorrow.toISOString().split('T')[0];
    }
    updateWhatsappPreview();
    backdrop.hidden = false;
    drawer.hidden = false;
    document.body.style.overflow = 'hidden';
    setTimeout(() => clientName.focus(), 60);
  }

  function closeBooking() {
    backdrop.hidden = true;
    drawer.hidden = true;
    document.body.style.overflow = '';
  }

  // Event delegation for booking triggers
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-booking]');
    if (trigger) {
      if (!mobileDrawer.hidden) {
        mobileDrawer.hidden = true;
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      }
      openBooking(trigger.dataset.preselect);
    }
  });

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => renderServices(btn.dataset.cat));
  });

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  closeDrawerBtn.addEventListener('click', closeBooking);
  backdrop.addEventListener('click', closeBooking);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !drawer.hidden) closeBooking();
  });

  slotBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      slotBtns.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      clientTime.value = btn.dataset.time;
      updateWhatsappPreview();
    });
  });

  [clientName, clientService, clientDate, clientTime, clientNotes].forEach((input) => {
    input.addEventListener('input', updateWhatsappPreview);
    input.addEventListener('change', updateWhatsappPreview);
  });

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const url = `https://wa.me/${SALON_PHONE}?text=${encodeURIComponent(buildWhatsappText())}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });

  if (whatsappSendLink) {
    whatsappSendLink.addEventListener('click', () => {
      updateWhatsappPreview();
      showToast(
        currentLang === 'si'
          ? '+94 77 719 1181 වෙත WhatsApp විවෘත වේ...'
          : 'Opening WhatsApp to +94 77 719 1181...'
      );
    });
  }

  copyMsgBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(buildWhatsappText());
      showToast(currentLang === 'si' ? 'පණිවිඩය පිටපත් විය' : 'Message copied to clipboard');
    } catch {
      showToast('Copy failed — please select the text above');
    }
  });

  const copyAddrBtn = document.getElementById('copy-pluscode');
  if (copyAddrBtn) {
    copyAddrBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(copyAddrBtn.dataset.copy);
        showToast(currentLang === 'si' ? 'ලිපිනය පිටපත් විය' : 'Address & Plus Code copied');
      } catch {
        showToast('MCJ2+GMW, Aroos Shopping Center, Ratnapura');
      }
    });
  }

  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = !mobileDrawer.hidden;
    mobileDrawer.hidden = isOpen;
    mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
  });

  document.querySelectorAll('[data-mobile-link]').forEach((link) => {
    link.addEventListener('click', () => {
      mobileDrawer.hidden = true;
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Init
  updateClock();
  setInterval(updateClock, 30000);
  renderServices('hair');
  updateWhatsappPreview();
})();
