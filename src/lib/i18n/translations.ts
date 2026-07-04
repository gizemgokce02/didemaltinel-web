export type Locale = "tr" | "de";

export const LOCALE_STORAGE_KEY = "didemaltinel-locale";

export const translations = {
  tr: {
    firmSubtitle: "Hukuk Bürosu",
    nav: {
      services: "Hizmetler",
      about: "Hakkımızda",
      whyUs: "Neden Biz",
      media: "Medya",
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
        { value: "18+", label: "Yıllık Deneyim" },
        { value: "500+", label: "Tamamlanan Dosya" },
        { value: "2", label: "Ülke" },
        { value: "10", label: "Uzmanlık Alanı" },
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
            "Boşanma, velayet, nafaka, mal paylaşımı ve nişan bozulması tazminatı gibi aile hukukuna ilişkin tüm süreçlerde haklarınızı titizlikle koruyoruz. Hassas aile ilişkilerinde mümkün olan en az çatışma ile en uygun çözüme ulaşmak için uzman danışmanlık ve etkin temsil sağlıyoruz.",
        },
        {
          title: "Miras Hukuku",
          description:
            "Veraset ilamı, vasiyetname düzenleme, miras paylaşımı, tenkis davaları ve ortaklığın giderilmesi süreçlerinde kapsamlı hukuki rehberlik sunuyoruz. Uluslararası miras hukuku ve çapraz sınır miras davalarında da müvekkillerimize profesyonel destek sağlıyoruz.",
        },
        {
          title: "İş Hukuku",
          description:
            "İşçi ve işveren uyuşmazlıkları, kıdem ve ihbar tazminatı davaları, işe iade davaları, mobbing ve iş kazaları konularında etkin temsil sağlıyoruz. İş sözleşmelerinin hazırlanması, iş davranış kuralları ve iş hukukuna ilişkin danışmanlık hizmetleri sunuyoruz.",
        },
        {
          title: "İcra ve İflas Hukuku",
          description:
            "İlamsız icra takipleri, ilamlı icra takipleri, istirdat davaları, iflas erteleme ve konkordato süreçlerinde müvekkillerimize kapsamlı destek sağlıyoruz. Alacakların tahsili ve borçların yapılandırılması konularında stratejik çözümler geliştiriyoruz.",
        },
        {
          title: "Tazminat Hukuku",
          description:
            "Trafik kazaları, iş kazaları, malpraktik, kişilik haklarına saldırı ve maddi-manevi tazminat davalarında haklarınızı koruyoruz. Zararın tespiti, delil toplama ve etkili dava stratejisi ile müvekkillerimizin haklarını en üst düzeyde savunuyoruz.",
        },
        {
          title: "Gayrimenkul ve Tapu Hukuku",
          description:
            "Tapu devri, kira uyuşmazlıkları, kat mülkiyeti, kat irtifakı, imar hukuku ve inşaat sözleşmeleri konularında danışmanlık hizmeti veriyoruz. Gayrimenkul alım satım süreçlerinde hukuki risk analizi ve sözleşme hazırlığı ile müvekkillerimizi koruyoruz.",
        },
        {
          title: "Ticaret Hukuku",
          description:
            "Şirket kuruluşu, ortaklık anlaşmaları, ticari sözleşmeler, şirketler hukuku, ticari davalar ve ticari sırların korunması konularında profesyonel destek sağlıyoruz. Kurumsal müvekkillerimize işletme hukukunun tüm alanlarında kapsamlı danışmanlık sunuyoruz.",
        },
        {
          title: "Sözleşme Hukuku",
          description:
            "Her türlü sözleşmenin hazırlanması, müzakeresi, yorumlanması ve sözleşme ihlallerinden kaynaklanan uyuşmazlıkların çözümünde müvekkillerimize destek veriyoruz. Hukuki geçerlilik, risk analizi ve müvekkillerin menfaatlerini koruyacak sözleşme tasarıları hazırlıyoruz.",
        },
        {
          title: "Ceza Hukuku",
          description:
            "Soruşturma ve kovuşturma süreçlerinde etkin savunma ve hukuki temsil sağlıyoruz. Suç duyurusu, şikayet, tutukluluk incelemesi, ağır ceza davaları ve adli kontrol talepleri konularında müvekkillerimizin haklarını titizlikle savunuyoruz.",
        },
        {
          title: "Marka Hukuku",
          description:
            "Marka tescili, marka ihlalleri, marka devri ve lisans anlaşmaları konularında uzman danışmanlık hizmeti sunuyoruz. Mahkeme tarafından bilirkişi olarak görevlendirilen yaklaşık 2 yıllık marka hukuku bilirkişilik deneyimimizle müvekkillerimize profesyonel destek sağlıyoruz.",
        },
      ],
    },
    about: {
      eyebrow: "Hakkımızda",
      title: "Hukukun gücüyle yanınızdayız",
      paragraphs: [
        "2008 yılından bu yana ve yaklaşık 18 yıllık profesyonel deneyimimizle, bireysel ve kurumsal müvekkillerimize titiz, stratejik ve sonuç odaklı hukuki hizmetler sunuyoruz. Adaletin sadece mahkeme kararlarıyla değil, doğru hukuki strateji ve etkili temsil ile elde edildiğine inanıyoruz.",
        "Her hukuki olay kendine özgüdür; bu nedenle standart çözümler uygulamak yerine, her dosyanın hukuki ve fiili tüm yönlerini dikkatle analiz ederek müvekkile özel stratejiler geliştiriyoruz. Çalışmamız dürüstlük, güven, şeffaflık, etik sorumluluk ve açık iletişim üzerine kuruludur.",
        "Müvekkillerimizi sadece dava süreçlerinde temsil etmekle kalmıyor, aynı zamanda önleyici hukuki danışmanlık ve hukuki sürecin her aşamasında sürekli rehberlik sağlıyoruz. Detaylı hukuki analiz, güncel mevzuat ve içtihatların yakından takibi, sözleşme hazırlığı, müzakereler, risk değerlendirmesi ve önleyici hukuki hizmetler aracılığıyla müvekkillerimizin haklarını en etkili şekilde korumayı hedefliyoruz.",
        "Bizim için her dosya gerçek insanlar, aileler ve işletmelerdir; sadece bir dosya numarası değildir. Almanya ve Türkiye'deki müvekkillerimize, her dosyayı titizlikle inceleyerek müvekkile özel stratejiler geliştiriyor; sürecin her aşamasında şeffaf iletişim sağlıyoruz.",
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
            "2008 yılından bu yana yaklaşık 18 yıllık profesyonel deneyimimizle karmaşık hukuki süreçleri sadeleştiriyoruz.",
        },
        {
          title: "Marka Hukuku Uzmanlığı",
          description:
            "Mahkeme tarafından bilirkişi olarak görevlendirilen yaklaşık 2 yıllık marka hukuku bilirkişilik deneyimimizle bu alanda uzman destek sağlıyoruz.",
        },
        {
          title: "KVKK Danışmanlığı",
          description:
            "Kişisel Verilerin Korunması Kanunu kapsamında veri işleme, aydınlatma yükümlülükleri ve uyum süreçlerinde profesyonel danışmanlık hizmeti veriyoruz.",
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
      locations: ["İzmir, Türkiye", "Berlin ve Essen, Almanya"],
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
    media: {
      eyebrow: "Medya",
      title: "Medya Paylaşımları",
      description:
        "Hukuk alanındaki uzmanlığımızı çeşitli medya platformlarında paylaşarak topluma katkı sağlıyoruz.",
      tvInterviews: {
        title: "Televizyon Röportajları",
        items: [
          {
            title: "Avukat Didem ALTINEL’in Bir TV’ye Yönelik Özel Açıklamaları",
            description: "Avukat Didem Altınel, boşanma davaları ve nafaka konusunda açıklamalarda bulundu.",
            thumbnail: "/tv-interview-1-thumb.png",
            link: "https://youtube.com/shorts/R1xrfopeS0U?si=NBP8YUq9YRZSw-fL",
          },
          {
            title: "Hukuki konular hakkında TV8 Röportajı",
            description: "Avukat Didem ALTINEL hukuki konular hakkında değerlendirmelerde bulundu.",
            thumbnail: "/tv-interview-2-thumb.png",
            link: "https://www.facebook.com/watch/?v=10159189149764658",
          },
          {
            title: "Av. Didem Altınel - ATV Avrupa İş Dünyası Programı",
            description: "Hukuki meseleler, Avukat Didem ALTINEL tarafından kapsamlı bir şekilde masaya yatırıldı.",
            thumbnail: "/tv-interview-3-thumb.jpg",
            link: "#",
          },
          {
            title: "Sayın Avukat Didem Altınel Hanım İle İBH Hakkında Sohbet",
            description: "Avukat Didem Altınel, İBHAYD yayınında İBH hastalarının yasal haklarını, maluliyet süreçlerini ve iş hukuku güvencelerini anlatıyor.",
            thumbnail: "/tv-interview-4-thumb.png",
            link: "https://www.youtube.com/watch?v=PJ24BZ6x33w",
          },
        ],
      },
      articles: {
        title: "Makaleler / Hukuki Köşe Yazıları",
        items: [
          {
            title: "Avrupa Hareketlilik Haftası Efes'te Devam Ediyor",
            description: "16-22 Eylül Avrupa Hareketlilik Haftası kapsamında Selçuk Efes Kent Belleği'ndedüzenlenen “Trafikte Güvenli Bisiklet Kullanımı” konulu söyleşiyle devam etti.",
            link: "https://www.medyaege.com.tr/avrupa-hareketlilik-haftasi-efeste-devam-ediyor-179064h.htm",
          },/*
          {
            title: "İş Hukukunda Önemli Kararlar",
            description: "Yargıtay kararları ışığında iş hukuku pratikleri",
            link: "#",
          },
          {
            title: "Marka Hukuku Bilirkişiliği Deneyimlerim",
            description: "Mahkeme bilirkişiliği sürecinden edinilen tecrübeler",
            link: "#",
          },
          {
            title: "KVKK Uyum Süreçleri",
            description: "Kişisel verilerin korunması için alınması gereken önlemler",
            link: "#",
          },*/
        ],
      },
    },
  },
  de: {
    firmSubtitle: "Rechtsanwaltskanzlei",
    nav: {
      services: "Leistungen",
      about: "Über uns",
      whyUs: "Warum wir",
      media: "Medien",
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
        { value: "18+", label: "Jahre Erfahrung" },
        { value: "500+", label: "Abgeschlossene Mandate" },
        { value: "2", label: "Länder" },
        { value: "10", label: "Fachgebiete" },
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
            "Wir schützen Ihre Rechte in allen familienrechtlichen Verfahren wie Scheidung, Sorgerecht, Unterhalt, Vermögensaufteilung und Entschädigung für Verlöbnisbruch. Wir bieten fachkundige Beratung und effektive Vertretung, um in sensiblen Familienbeziehungen mit möglichst wenig Konflikt die bestmögliche Lösung zu erreichen.",
        },
        {
          title: "Erbrecht",
          description:
            "Wir bieten umfassende rechtliche Begleitung bei Erbscheinen, Testamenten, Erbteilungen, Teilungsklagen und Aufhebung der Gemeinschaft. Wir unterstützen unsere Mandanten auch bei grenzüberschreitenden Erbrechtsfragen und internationalen Erbschaftsverfahren.",
        },
        {
          title: "Arbeitsrecht",
          description:
            "Wir bieten effektive Vertretung bei Arbeitsstreitigkeiten, Abfindungs- und Kündigungsentschädigungsklagen, Wiedereinstellungsklagen, Mobbing und Arbeitsunfällen. Wir beraten bei der Erstellung von Arbeitsverträgen, Verhaltenskodizes und in allen arbeitsrechtlichen Fragen.",
        },
        {
          title: "Vollstreckungs- und Insolvenzrecht",
          description:
            "Wir unterstützen unsere Mandanten umfassend bei titellosen Vollstreckungsverfahren, vollstreckbaren Titeln, Rückforderungsklagen, Insolvenzaufschub und Vergleichsverfahren. Wir entwickeln strategische Lösungen für die Forderungseintreibung und Schulden restrukturierung.",
        },
        {
          title: "Schadensersatzrecht",
          description:
            "Wir schützen Ihre Rechte bei Verkehrsunfällen, Arbeitsunfällen, Behandlungsfehlern, Verletzungen der Persönlichkeitsrechte und materiellen sowie immateriellen Schadensersatzklagen. Wir verteidigen die Rechte unserer Mandanten auf höchstem Niveau durch Schadensfeststellung, Beweissicherung und effektive Prozessstrategie.",
        },
        {
          title: "Immobilien- und Grundbuchrecht",
          description:
            "Wir beraten bei Grundbuchübertragungen, Mietstreitigkeiten, Wohnungseigentum, Wohnungsrecht, Baurecht und Bauverträgen. Wir schützen unsere Mandanten bei Immobilienkauf- und verkaufsprozessen durch rechtliche Risikoanalyse und Vertragsvorbereitung.",
        },
        {
          title: "Handelsrecht",
          description:
          "Wir bieten professionelle Unterstützung bei Unternehmensgründungen, Gesellschaftsverträgen, Handelsverträgen, Gesellschaftsrecht, Handelsstreitigkeiten und Schutz von Geschäftsgeheimnissen. Wir bieten umfassende Beratung für Unternehmensmandanten in allen Bereichen des Unternehmensrechts.",
        },
        {
          title: "Vertragsrecht",
          description:
            "Wir unterstützen unsere Mandanten bei der Erstellung, Verhandlung, Auslegung und Lösung von Vertragsstreitigkeiten aus Vertragsverletzungen. Wir erstellen Vertragsentwürfe, die rechtliche Gültigkeit gewährleisten, Risiken analysieren und die Interessen unserer Mandanten schützen.",
        },
        {
          title: "Strafrecht",
          description:
            "Wir bieten wirksame Verteidigung und rechtliche Vertretung in Ermittlungs- und Strafverfahren. Wir verteidigen die Rechte unserer Mandanten sorgfältig bei Strafanzeigen, Beschwerden, Haftprüfung, Strafverfahren und Anträgen auf gerichtliche Kontrolle.",
        },
        {
          title: "Markenrecht",
          description:
            "Wir bieten fachkundige Beratung bei Markeneintragung, Markenverletzungen, Markenübertragung und Lizenzvereinbarungen. Mit unserer Erfahrung von rund 2 Jahren als gerichtlich bestellte Sachverständige im Markenrecht bieten wir unseren Mandanten professionelle Unterstützung.",
        },
      ],
    },
    about: {
      eyebrow: "Über uns",
      title: "An Ihrer Seite — mit der Kraft des Rechts",
      paragraphs: [
        "Seit 2008 und mit rund 18 Jahren professioneller Erfahrung bieten wir Privat- und Geschäftskunden sorgfältige, strategische und ergebnisorientierte Rechtsdienstleistungen. Wir glauben, dass Gerechtigkeit nicht nur durch Gerichtsentscheidungen, sondern durch die richtige Rechtsstrategie und effektive Vertretung erreicht wird.",
        "Jede Rechtsangelegenheit ist einzigartig; daher wenden wir keine Standardlösungen an, sondern analysieren sorgfältig alle rechtlichen und tatsächlichen Aspekte jedes Falls, um maßgeschneiderte Strategien zu entwickeln. Unsere Arbeit basiert auf Ehrlichkeit, Vertrauen, Transparenz, ethischer Verantwortung und klarer Kommunikation.",
        "Wir vertreten unsere Mandanten nicht nur während Gerichtsverfahren, sondern bieten auch präventive Rechtsberatung und kontinuierliche Begleitung in jeder Phase des Rechtsprozesses. Durch detaillierte Rechtsanalyse, enge Überwachung der aktuellen Gesetzgebung und Rechtsprechung, Vertragsvorbereitung, Verhandlungen, Risikobewertung und präventive Rechtsdienstleistungen streben wir danach, die Rechte unserer Mandanten auf effektivste Weise zu schützen.",
        "Für uns stellt jeder Fall echte Menschen, Familien und Unternehmen dar — nicht nur eine Aktennummer. Für Mandanten in Deutschland und der Türkei entwickeln wir individuelle Strategien und sorgen in jeder Phase für transparente Kommunikation.",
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
            "Seit 2008 mit rund 18 Jahren professioneller Erfahrung helfen wir, komplexe Rechtsprozesse verständlich zu gestalten.",
        },
        {
          title: "Markenrechtsexpertise",
          description:
            "Mit unserer Erfahrung von rund 2 Jahren als gerichtlich bestellte Sachverständige im Markenrecht bieten wir fachkundige Unterstützung in diesem Bereich.",
        },
        {
          title: "DSGVO-Beratung",
          description:
            "Wir bieten professionelle Beratung bei Datenverarbeitung, Informationspflichten und Compliance-Prozessen im Rahmen der Datenschutz-Grundverordnung.",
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
      locations: ["Izmir, Türkei", "Berlin und Essen, Deutschland"],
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
    media: {
      eyebrow: "Medien",
      title: "Medienauftritte",
      description:
        "Wir teilen unsere Expertise im Rechtsbereich auf verschiedenen Medienplattformen und tragen so zum gesellschaftlichen Diskurs bei.",
      tvInterviews: {
        title: "Fernsehinterviews",
        items: [
          {
            title: "Exklusive Stellungnahmen der Rechtsanwältin Didem ALTINEL für Bir TV",
            description: "Die Rechtsanwältin Didem Altınel äußerte sich zu Scheidungsverfahren und Unterhaltsfragen.",
            thumbnail: "/tv-interview-1-thumb.png",
            link: "#",
          },
          {
            title: "TV8-Interview zu rechtlichen Themen",
            description: "Die Rechtsanwältin Didem ALTINEL äußerte sich zu rechtlichen Themen.",
            thumbnail: "/tv-interview-2-thumb.png",
            link: "https://www.facebook.com/watch/?v=10159189149764658",
          },
          {
            title: "Rechtsanwältin Didem Altınel – ATV-Sendung „Europäische Geschäftswelt“",
            description: "Die rechtlichen Fragen wurden von Rechtsanwältin Didem ALTINEL ausführlich erörtert.",
            thumbnail: "/tv-interview-3-thumb.jpg",
            link: "#",
          },
          {
            title: "Ein Gespräch mit Frau Rechtsanwältin Didem Altınel über IBD",
            description: "Rechtsanwältin Didem Altınel erläutert in der Sendung „İBHAYD“ die gesetzlichen Rechte von İBH-Patienten, die Verfahren zur Anerkennung der Erwerbsunfähigkeit sowie die arbeitsrechtlichen Absicherungen.",
            thumbnail: "/tv-interview-4-thumb.png",
            link: "https://www.youtube.com/watch?v=PJ24BZ6x33w",
          },
        ],
      },
      articles: {
        title: "Artikel / Rechtliche Kolumnen",
        items: [
          {
            title: "Die Europäische Mobilitätswoche geht in Ephesos weiter",
            description: "Im Rahmen der Europäischen Mobilitätswoche vom 6. bis 22. September fand im Selçuk Efes Kent Belleği ein Vortrag zum Thema „Sicheres Radfahren im Straßenverkehr“ statt.",
            link: "https://www.medyaege.com.tr/avrupa-hareketlilik-haftasi-efeste-devam-ediyor-179064h.htm",
          },/*
          {
            title: "Wichtige Entscheidungen im Arbeitsrecht",
            description: "Arbeitsrechtspraxis im Lichte von Obersten Gerichtsentscheidungen",
            link: "#",
          },
          {
            title: "Erfahrungen als Markenrechtssachverständige",
            description: "Erkenntnisse aus dem gerichtlichen Sachverständigenverfahren",
            link: "#",
          },
          {
            title: "DSGVO-Compliance-Prozesse",
            description: "Maßnahmen zum Schutz personenbezogener Daten",
            link: "#",
          },*/
        ],
      },
    },
  },
} as const;

export type TranslationKeys = (typeof translations)[Locale];
