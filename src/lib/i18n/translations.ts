export type Locale = "tr" | "de";

export const LOCALE_STORAGE_KEY = "didemaltinel-locale";

export const translations = {
  tr: {
    firmSubtitle: "Hukuk Bürosu",
    nav: {
      services: "Hizmetler",
      about: "Hakkımızda",
      whyUs: "Neden Biz",
      contact: "İletişim",
      bookAppointment: "Randevu Al",
      openMenu: "Menüyü aç",
      closeMenu: "Menüyü kapat",
    },
    language: {
      promptTitle: "Dil Seçin",
      promptSubtitle: "Lütfen tercih ettiğiniz dili seçin",
      turkish: "Türkçe",
      german: "Deutsch",
    },
    whatsapp: {
      label: "WhatsApp ile yazın",
    },
    hero: {
      eyebrow: "Almanya & Türkiye",
      title: "Hukuki haklarınız için güvenilir çözüm ortağınız",
      titleHighlight: "güvenilir",
      description:
        "Didem Altınel Hukuk Bürosu; Almanya ve Türkiye'deki bireysel ve kurumsal müvekkillerine etik değerlere bağlı, şeffaf ve sonuç odaklı hukuki danışmanlık hizmeti sunmaktadır.",
      ctaPrimary: "Ücretsiz Ön Görüşme",
      ctaSecondary: "Hizmetlerimiz",
      imageAlt: "Didem Altınel Hukuk Bürosu ofisi",
      stats: [
        { value: "15+", label: "Yıllık Deneyim" },
        { value: "500+", label: "Tamamlanan Dosya" },
        { value: "2", label: "Ülke" },
        { value: "6", label: "Uzmanlık Alanı" },
      ],
    },
    services: {
      eyebrow: "Uzmanlık Alanları",
      title: "Hukuki ihtiyaçlarınıza özel çözümler",
      description:
        "Geniş uzmanlık alanlarımızla, karşılaştığınız hukuki sorunlarda kapsamlı ve etkin destek sağlıyoruz.",
      learnMore: "Detayları gör",
      showLess: "Daha az göster",
      areas: [
        {
          title: "Aile Hukuku",
          description:
            "Boşanma, velayet, nafaka ve mal paylaşımı süreçlerinde haklarınızı koruyoruz.",
        },
        {
          title: "İş Hukuku",
          description:
            "İşçi ve işveren uyuşmazlıkları, tazminat davaları ve iş sözleşmeleri danışmanlığı.",
        },
        {
          title: "Ticaret Hukuku",
          description:
            "Şirket kuruluşu, ortaklık anlaşmaları ve ticari uyuşmazlıklarda profesyonel destek.",
        },
        {
          title: "Ceza Hukuku",
          description:
            "Soruşturma ve kovuşturma süreçlerinde etkin savunma ve hukuki temsil.",
        },
        {
          title: "Gayrimenkul Hukuku",
          description:
            "Tapu işlemleri, kira uyuşmazlıkları ve imar hukuku konularında danışmanlık.",
        },
        {
          title: "Miras Hukuku",
          description:
            "Veraset, vasiyetname ve miras paylaşımı süreçlerinde kapsamlı hukuki rehberlik.",
        },
      ],
    },
    about: {
      eyebrow: "Hakkımızda",
      title: "Hukukun gücüyle yanınızdayız",
      paragraphs: [
        "Didem Altınel Hukuk Bürosu, müvekkillerinin haklarını en üst düzeyde korumayı ilke edinmiş, etik değerlere bağlı bir hukuk bürosudur.",
        "Almanya ve Türkiye'deki müvekkillerimize, her dosyayı titizlikle inceleyerek müvekkile özel stratejiler geliştiriyor; sürecin her aşamasında şeffaf iletişim sağlıyoruz.",
        "Bireysel ve kurumsal müvekkillerimizin ihtiyaçlarına uygun, pratik ve sürdürülebilir hukuki çözümler üretmek temel misyonumuzdur.",
      ],
      attorneyName: "Av. Didem Altınel",
      attorneyRole: "Kurucu Avukat",
      attorneyBar: "İzmir Barosu'na kayıtlı avukat",
    },
    whyUs: {
      eyebrow: "Neden Biz",
      title: "Farkımızı oluşturan değerler",
      values: [
        {
          title: "Güvenilirlik",
          description:
            "Müvekkil mahremiyetine saygı ve dürüst iletişim, çalışma prensibimizin temelidir.",
        },
        {
          title: "Deneyim",
          description:
            "Yıllara dayanan uygulama tecrübesiyle karmaşık hukuki süreçleri sadeleştiriyoruz.",
        },
        {
          title: "Sonuç Odaklılık",
          description:
            "Her dosyaya özel strateji geliştirerek en etkin çözüm yolunu hedefliyoruz.",
        },
        {
          title: "Erişilebilirlik",
          description:
            "Almanya ve Türkiye'de sürecin her aşamasında ulaşılabilir olmak ve düzenli bilgilendirme sağlamak.",
        },
      ],
    },
    contact: {
      eyebrow: "İletişim",
      title: "Hukuki danışmanlık için bizimle iletişime geçin",
      description:
        "İlk görüşmenizde durumunuzu değerlendirir, size en uygun hukuki yol haritasını birlikte belirleriz.",
      formTitle: "Mesaj Gönderin",
      name: "Ad Soyad",
      namePlaceholder: "Adınız ve soyadınız",
      email: "E-posta",
      emailPlaceholder: "ornek@email.com",
      subject: "Konu",
      subjectPlaceholder: "Konu seçin",
      message: "Mesajınız",
      messagePlaceholder: "Hukuki durumunuzu kısaca açıklayın...",
      other: "Diğer",
      submit: "Gönder",
      formNote: "Form şu an demo amaçlıdır. Gönderim işlevi yakında eklenecektir.",
      formSuccess: "Mesajınız alındı. En kısa sürede size dönüş yapacağız.",
      whatsappCta: "WhatsApp ile ulaşın",
      locations: ["İzmir, Türkiye", "Berlin, Almanya"],
    },
    footer: {
      tagline:
        "Almanya ve Türkiye'de hukuki süreçlerinizde yanınızda; güvenilir, şeffaf ve sonuç odaklı danışmanlık.",
      quickLinks: "Hızlı Bağlantılar",
      contact: "İletişim",
      copyright: "Didem Altınel Hukuk Bürosu. Tüm hakları saklıdır.",
      disclaimer:
        "Bu site bilgilendirme amaçlıdır; hukuki tavsiye niteliği taşımaz.",
    },
  },
  de: {
    firmSubtitle: "Rechtsanwaltskanzlei",
    nav: {
      services: "Leistungen",
      about: "Über uns",
      whyUs: "Warum wir",
      contact: "Kontakt",
      bookAppointment: "Termin vereinbaren",
      openMenu: "Menü öffnen",
      closeMenu: "Menü schließen",
    },
    language: {
      promptTitle: "Sprache wählen",
      promptSubtitle: "Bitte wählen Sie Ihre bevorzugte Sprache",
      turkish: "Türkçe",
      german: "Deutsch",
    },
    whatsapp: {
      label: "Via WhatsApp schreiben",
    },
    hero: {
      eyebrow: "Deutschland & Türkei",
      title: "Ihr verlässlicher Partner für rechtliche Angelegenheiten",
      titleHighlight: "verlässlicher",
      description:
        "Die Kanzlei Didem Altınel bietet Privat- und Geschäftskunden in Deutschland und der Türkei eine ethische, transparente und ergebnisorientierte Rechtsberatung.",
      ctaPrimary: "Kostenloses Erstgespräch",
      ctaSecondary: "Unsere Leistungen",
      imageAlt: "Büro der Kanzlei Didem Altınel",
      stats: [
        { value: "15+", label: "Jahre Erfahrung" },
        { value: "500+", label: "Abgeschlossene Mandate" },
        { value: "2", label: "Länder" },
        { value: "6", label: "Fachgebiete" },
      ],
    },
    services: {
      eyebrow: "Fachgebiete",
      title: "Maßgeschneiderte Lösungen für Ihre Rechtsfragen",
      description:
        "Mit breiter Expertise bieten wir umfassende und wirksame Unterstützung in allen relevanten Rechtsbereichen.",
      learnMore: "Details anzeigen",
      showLess: "Weniger anzeigen",
      areas: [
        {
          title: "Familienrecht",
          description:
            "Scheidung, Sorgerecht, Unterhalt und Vermögensaufteilung — wir schützen Ihre Rechte.",
        },
        {
          title: "Arbeitsrecht",
          description:
            "Arbeitsstreitigkeiten, Schadensersatzklagen und Beratung zu Arbeitsverträgen.",
        },
        {
          title: "Handelsrecht",
          description:
            "Unternehmensgründung, Gesellschaftsverträge und wirtschaftliche Streitigkeiten.",
        },
        {
          title: "Strafrecht",
          description:
            "Wirksame Verteidigung und rechtliche Vertretung in Ermittlungs- und Strafverfahren.",
        },
        {
          title: "Immobilienrecht",
          description:
            "Grundbuchangelegenheiten, Mietstreitigkeiten und baurechtliche Beratung.",
        },
        {
          title: "Erbrecht",
          description:
            "Umfassende rechtliche Begleitung bei Nachlass, Testament und Erbteilung.",
        },
      ],
    },
    about: {
      eyebrow: "Über uns",
      title: "An Ihrer Seite — mit der Kraft des Rechts",
      paragraphs: [
        "Die Kanzlei Didem Altınel verpflichtet sich, die Rechte ihrer Mandanten auf höchstem Niveau zu schützen und handelt stets nach ethischen Grundsätzen.",
        "Für Mandanten in Deutschland und der Türkei entwickeln wir individuelle Strategien und sorgen in jeder Phase für transparente Kommunikation.",
        "Unsere Mission ist es, praktische und nachhaltige rechtliche Lösungen für Privat- und Geschäftskunden zu entwickeln.",
      ],
      attorneyName: "RA Didem Altınel",
      attorneyRole: "Gründungsanwältin",
      attorneyBar: "Zugelassen bei der Anwaltskammer Izmir",
    },
    whyUs: {
      eyebrow: "Warum wir",
      title: "Die Werte, die uns auszeichnen",
      values: [
        {
          title: "Vertrauenswürdigkeit",
          description:
            "Respekt vor der Mandantenvertraulichkeit und ehrliche Kommunikation sind unsere Grundprinzipien.",
        },
        {
          title: "Erfahrung",
          description:
            "Jahrelange Praxiserfahrung hilft uns, komplexe Rechtsprozesse verständlich zu gestalten.",
        },
        {
          title: "Ergebnisorientierung",
          description:
            "Für jedes Mandat entwickeln wir eine individuelle Strategie für den effektivsten Lösungsweg.",
        },
        {
          title: "Erreichbarkeit",
          description:
            "In Deutschland und der Türkei sind wir in jeder Phase erreichbar und informieren Sie regelmäßig.",
        },
      ],
    },
    contact: {
      eyebrow: "Kontakt",
      title: "Kontaktieren Sie uns für eine Rechtsberatung",
      description:
        "Im Erstgespräch bewerten wir Ihre Situation und entwickeln gemeinsam den passenden rechtlichen Fahrplan.",
      formTitle: "Nachricht senden",
      name: "Name",
      namePlaceholder: "Ihr Vor- und Nachname",
      email: "E-Mail",
      emailPlaceholder: "beispiel@email.de",
      subject: "Betreff",
      subjectPlaceholder: "Betreff wählen",
      message: "Ihre Nachricht",
      messagePlaceholder: "Beschreiben Sie kurz Ihre rechtliche Situation...",
      other: "Sonstiges",
      submit: "Senden",
      formNote:
        "Das Formular dient derzeit Demo-Zwecken. Die Sendefunktion wird in Kürze hinzugefügt.",
      formSuccess:
        "Ihre Nachricht wurde empfangen. Wir melden uns in Kürze bei Ihnen.",
      whatsappCta: "Via WhatsApp kontaktieren",
      locations: ["Izmir, Türkei", "Berlin, Deutschland"],
    },
    footer: {
      tagline:
        "In Deutschland und der Türkei an Ihrer Seite — verlässliche, transparente und ergebnisorientierte Beratung.",
      quickLinks: "Schnellzugriff",
      contact: "Kontakt",
      copyright: "Didem Altınel Rechtsanwaltskanzlei. Alle Rechte vorbehalten.",
      disclaimer:
        "Diese Website dient Informationszwecken und stellt keine Rechtsberatung dar.",
    },
  },
} as const;

export type TranslationKeys = (typeof translations)[Locale];
