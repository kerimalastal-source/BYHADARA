import type { Article } from '../articles';
import { showcaseUrl } from '../companies';
import { site } from '../site';
const image = (file: string) => `/images/insights/${file}.jpg`;
/**
 * HADARA Real Estate's video tour page. Its website publishes English without a prefix and has
 * no Turkish edition, so Turkish readers are sent to English.
 */
const videoTourPage = (arabic: boolean) => `${site.realEstate}${arabic ? '/ar' : ''}/video-tour`;
const diamondMarinPage = (arabic: boolean) =>
  `${site.realEstate}${arabic ? '/ar' : ''}/projects/diamond-marin`;
/** Group and company news. Facts come from the companies' own pages and verified event sources. */
export const news: Article[] = [
  {
    // Event facts from the organiser's brochure (hotelandrestaurant-expo.com). The team visits as
    // visitors, not exhibitors (owner, 2026-10-14): never mention a stand.
    slug: 'hotel-restaurant-expo-makkah-2026',
    category: 'corporate',
    status: 'published',
    approved: true,
    publishedAt: '2026-10-14',
    company: 'hospitality',
    related: ['hotel-bath-towel', 'satin-stripe-bed-linen-set', 'hotel-blackout-curtains'],
    translations: {
      en: {
        title: 'HADARA Hospitality to visit the Hotel & Restaurant Equipment Expo in Makkah',
        seoTitle: 'HADARA Hospitality visits Makkah hotel expo 2026',
        description:
          'The HADARA Hospitality team will visit the 8th Hotel & Restaurant Equipment Expo at the Makkah Chamber Exhibition & Events Center on 16–18 November 2026.',
        body: [
          'The team of HADARA Hospitality, a BYHADARA Group company, will visit the Hotel & Restaurant Equipment Expo 2026, which holds its 8th edition at the Makkah Chamber Exhibition & Events Center from 16 to 18 November 2026.',
          'Over seven editions, the exhibition has become a meeting point for companies, suppliers and investors in Saudi Arabia’s hospitality sector. Its sectors range from kitchen and restaurant equipment to hotel operations and essentials, interior design and hospitality technology, with more than 120 local and international exhibitors from over ten countries.',
          'The visit comes as the Kingdom’s hospitality sector grows rapidly. In Makkah, the team will meet hotel owners, operators and procurement managers to discuss bed linen, towels, bathrobes, pillows and duvets, protectors, curtains and guest amenities, sourced from manufacturing partners across Türkiye.',
          'For HADARA Hospitality, which supplies 3★–5★ hotels across the Gulf, the three days are an opportunity to follow the market’s latest trends, talk through specifications, samples and supply programmes face to face, and build long-term relationships with hotels in the Kingdom.',
          'Hotels and partners who would like to meet the team in Makkah during the exhibition are invited to get in touch in advance to arrange a time.',
        ],
        image: image('hotel-bed-linen'),
        imageAlt: 'Hotel bed dressed with white linen',
        imageCredit: 'Photo: Unsplash.',
        facts: [
          ['16–18 Nov 2026', 'Exhibition dates'],
          ['Makkah', 'Makkah Chamber Exhibition & Events Center'],
          ['8th', 'Edition of the exhibition'],
        ],
        cta: {
          title: 'Meet us in Makkah',
          text: 'Arrange a meeting with the HADARA Hospitality team in Makkah during the Hotel & Restaurant Equipment Expo.',
          label: 'Request a meeting',
          href: '/en/contact',
        },
      },
      ar: {
        title: 'فريق حضارة للضيافة يزور معرض تجهيزات الفنادق والمطاعم في مكة المكرمة',
        seoTitle: 'حضارة للضيافة تزور معرض تجهيزات الفنادق بمكة',
        description:
          'يزور فريق حضارة للضيافة النسخة الثامنة من معرض تجهيزات الفنادق والمطاعم، في مركز غرفة مكة المكرمة للمعارض والفعاليات من 16 إلى 18 نوفمبر 2026.',
        body: [
          'يزور فريق حضارة للضيافة، إحدى شركات مجموعة باي حضارة، معرض تجهيزات الفنادق والمطاعم 2026 في نسخته الثامنة، الذي يقام في مركز غرفة مكة المكرمة للمعارض والفعاليات من 16 إلى 18 نوفمبر 2026.',
          'على مدى سبع نسخ متتالية، رسّخ المعرض مكانته ملتقىً لأبرز الشركات والموردين والمستثمرين في قطاع الضيافة بالمملكة. وتمتد قطاعاته من معدات المطابخ وتجهيزات المطاعم إلى مستلزمات الفنادق والتشغيل والديكور وتقنيات الضيافة، بمشاركة أكثر من 120 شركة عارضة محلية ودولية من أكثر من عشر دول.',
          'وتأتي الزيارة تماشياً مع النمو المتسارع لقطاع الضيافة في المملكة. ففي مكة المكرمة، يلتقي الفريق بملاك الفنادق ومشغليها ومديري المشتريات لبحث البياضات والمناشف وأرواب الحمّام والوسائد واللحف والواقيات والستائر ومستلزمات النزلاء، التي تورّدها الشركة من شركاء تصنيع في أنحاء تركيا.',
          'وبالنسبة لحضارة للضيافة، التي تورّد لفنادق الثلاث إلى الخمس نجوم في أنحاء الخليج، تمثل أيام المعرض الثلاثة فرصة لمواكبة أحدث اتجاهات السوق، ومناقشة المواصفات والعيّنات وبرامج التوريد وجهاً لوجه، وبناء علاقات طويلة الأمد مع الفنادق في المملكة.',
          'ندعو الفنادق والشركاء الراغبين في لقاء الفريق في مكة المكرمة خلال المعرض إلى التواصل معنا مسبقاً لتحديد موعد.',
        ],
        image: image('hotel-bed-linen'),
        imageAlt: 'سرير فندقي ببياضات بيضاء',
        imageCredit: 'الصورة: Unsplash.',
        facts: [
          // The isolate keeps the date range in reading order inside right-to-left text.
          ['⁦16–18⁩ نوفمبر 2026', 'موعد المعرض'],
          ['مكة المكرمة', 'مركز غرفة مكة المكرمة للمعارض والفعاليات'],
          ['8', 'النسخة الثامنة للمعرض'],
        ],
        cta: {
          title: 'نلتقي في مكة المكرمة',
          text: 'حدد موعداً مع فريق حضارة للضيافة في مكة المكرمة خلال معرض تجهيزات الفنادق والمطاعم.',
          label: 'اطلب موعداً',
          href: '/ar/contact',
        },
      },
      tr: {
        title:
          'HADARA Hospitality ekibi Mekke’deki Otel ve Restoran Ekipmanları Fuarı’nı ziyaret ediyor',
        seoTitle: 'HADARA Hospitality, Mekke otel fuarında',
        description:
          'HADARA Hospitality ekibi, 16–18 Kasım 2026’da Mekke Ticaret Odası Fuar ve Etkinlik Merkezi’nde düzenlenecek 8. Otel ve Restoran Ekipmanları Fuarı’nı ziyaret ediyor.',
        body: [
          'BYHADARA Group şirketlerinden HADARA Hospitality’nin ekibi, 8. edisyonuyla 16–18 Kasım 2026 tarihlerinde Mekke Ticaret Odası Fuar ve Etkinlik Merkezi’nde düzenlenecek Otel ve Restoran Ekipmanları Fuarı 2026’yı ziyaret ediyor.',
          'Yedi edisyon boyunca fuar, Suudi Arabistan’ın konaklama sektöründeki şirketlerin, tedarikçilerin ve yatırımcıların buluşma noktası haline geldi. Mutfak ve restoran ekipmanlarından otel işletme ürünlerine, iç tasarımdan konaklama teknolojilerine uzanan fuara on ülkeden fazla 120’yi aşkın yerli ve uluslararası katılımcı katılıyor.',
          'Ziyaret, Krallık’taki konaklama sektörünün hızlı büyümesiyle aynı döneme denk geliyor. Ekip Mekke’de otel sahipleri, işletmecileri ve satın alma yöneticileriyle Türkiye genelindeki üretim ortaklarından tedarik edilen nevresim ve çarşaflar, havlular, bornozlar, yastık ve yorganlar, alezler, perdeler ve misafir ürünleri üzerine görüşecek.',
          'Körfez genelinde 3–5 yıldızlı otellere tedarik sağlayan HADARA Hospitality için üç gün; pazarın son eğilimlerini takip etmek, ürün özelliklerini, numuneleri ve tedarik programlarını yüz yüze konuşmak ve Krallık’taki otellerle uzun vadeli ilişkiler kurmak için bir fırsat.',
          'Fuar süresince ekiple Mekke’de görüşmek isteyen oteller ve iş ortakları, randevu için önceden iletişime geçebilir.',
        ],
        image: image('hotel-bed-linen'),
        imageAlt: 'Beyaz nevresimle hazırlanmış otel yatağı',
        imageCredit: 'Fotoğraf: Unsplash.',
        facts: [
          ['16–18 Kasım 2026', 'Fuar tarihleri'],
          ['Mekke', 'Mekke Ticaret Odası Fuar ve Etkinlik Merkezi'],
          ['8.', 'Fuar edisyonu'],
        ],
        cta: {
          title: 'Mekke’de görüşelim',
          text: 'Otel ve Restoran Ekipmanları Fuarı süresince HADARA Hospitality ekibiyle Mekke’de bir görüşme planlayın.',
          label: 'Görüşme talep edin',
          href: '/tr/contact',
        },
      },
    },
  },
  {
    // Service facts from the HADARA Real Estate website (İkinci BYHADARA: `/video-tour`,
    // `videoTour.*` copy and its CLAUDE.md). Owner's rule there: no buying from a distance; the
    // tour prepares a visit to Istanbul, so never promise remote purchase or legal agency.
    slug: 'video-tour-launch',
    category: 'real-estate',
    status: 'published',
    approved: true,
    publishedAt: '2026-09-29',
    company: 'real-estate',
    related: ['marmara-haven-villa', 'beylikduzu-living', 'diamond-marin'],
    translations: {
      en: {
        title: 'Istanbul, one video call away: HADARA Real Estate launches private video tours',
        seoTitle: 'HADARA Real Estate launches private video tours',
        description:
          'HADARA Real Estate now offers free, live video tours of Istanbul projects: an advisor shows you the show apartment, the scale model and the project on site.',
        body: [
          'HADARA Real Estate, a BYHADARA Group company, has launched [private video tours](/video-tour) of the Istanbul projects it presents: a live video call in which one of its advisors takes you through a project as if you were there, wherever you are in the world.',
          'During the call, the advisor shows you the show apartment room by room, the scale model at the sales office and the project on site, with its views and construction progress, then introduces the neighbourhood: transport, schools, shopping and the distance to the sea and the airport.',
          'The tour is a full consultation, not just a video. You can ask about prices and available units, [payment plans](/blog/payment-plans-explained), delivery dates, eligibility for Turkish citizenship, the title deed and buying steps, and investment and rental income.',
          'Booking on the HADARA Real Estate website takes less than a minute: choose one or several projects, then a time between 9:00 and 19:00 Istanbul time, any day of the week, with each slot also shown in your own time zone, and receive an email confirmation. Your advisor calls you on WhatsApp, FaceTime, Zoom or Google Meet, so there is no new app to install, and your family can join the call.',
          'Tours usually last 30 to 45 minutes, are completely free with no obligation, and are given in Arabic, English or Turkish.',
          'HADARA Real Estate always advises seeing a project in person before completing a purchase. The video tour helps you choose the right project and unit before you travel; when you decide, the team arranges your visit to Istanbul and accompanies you at every step until you receive your title deed.',
        ],
        image: image('diamond-marin-living-room'),
        imageAlt: 'Living room of the Diamond Marin show apartment in Beylikdüzü',
        imageCredit: 'Project visuals: Yıltaş × Lotus Yapı and Lotus Yapı Proje.',
        facts: [
          ['Free', 'No obligation to buy'],
          ['30–45 min', 'Live with an advisor'],
          ['Daily', '9:00–19:00, Istanbul time'],
        ],
        gallery: [
          { src: image('diamond-marin-facade'), alt: 'The Diamond Marin project on site' },
          {
            src: image('lotus-yasam-aerial'),
            alt: 'Aerial view of Lotus Yaşam and Beylikdüzü, with the Sea of Marmara beyond',
          },
        ],
        cta: {
          title: 'Book your private video tour',
          text: 'Choose a time that suits you on the HADARA Real Estate website and let an advisor show you your future home.',
          label: 'Book a video tour',
          href: videoTourPage(false),
        },
      },
      ar: {
        title: 'إسطنبول على بُعد مكالمة فيديو: حضارة العقارية تطلق الجولات الخاصة عبر الفيديو',
        seoTitle: 'حضارة العقارية تطلق جولات خاصة عبر الفيديو',
        description:
          'أطلقت حضارة العقارية جولات خاصة ومباشرة عبر الفيديو في مشاريع بإسطنبول: مستشار يريك الشقة النموذجية والمجسّم والمشروع على أرض الواقع، مجاناً ودون التزام.',
        body: [
          'أطلقت حضارة العقارية، إحدى شركات مجموعة باي حضارة، خدمة [الجولات الخاصة عبر الفيديو](/video-tour) في المشاريع التي تقدّمها في إسطنبول: مكالمة فيديو مباشرة يرافقك فيها أحد مستشاري الشركة في المشروع كأنك تزوره بنفسك، أينما كنت في العالم.',
          'خلال المكالمة، يريك المستشار الشقة النموذجية غرفةً غرفة، والمجسّم في مكتب المبيعات، والمشروع على أرض الواقع بإطلالاته ومراحل إنشائه، ثم يعرّفك بالحيّ المحيط: المواصلات والمدارس والأسواق والمسافة إلى البحر والمطار.',
          'والجولة جلسة استشارية كاملة لا مجرد عرض مصوَّر: يمكنك أن تسأل عن الأسعار والوحدات المتاحة، و[خطط الدفع](/blog/payment-plans-explained)، ومواعيد التسليم، والأهلية للجنسية التركية، وسند الملكية وخطوات الشراء، والاستثمار والعائد الإيجاري.',
          'ويتم الحجز من موقع حضارة العقارية في أقل من دقيقة: تختار مشروعاً واحداً أو أكثر، ثم موعداً في أي يوم من الأسبوع من التاسعة صباحاً حتى السابعة مساءً بتوقيت إسطنبول، مع عرض كل موعد بتوقيت بلدك، ويصلك تأكيد على بريدك الإلكتروني. ثم يتصل بك مستشارك عبر واتساب أو فيس تايم أو زوم أو جوجل ميت، فلا حاجة إلى تثبيت أي برنامج جديد، ويمكن لأفراد عائلتك الانضمام إلى المكالمة.',
          'تستغرق الجولة عادةً بين 30 و45 دقيقة، وهي مجانية تماماً ودون أي التزام، ويقدّمها المستشارون بالعربية أو الإنجليزية أو التركية.',
          'وتنصح حضارة العقارية دائماً بمعاينة المشروع على أرض الواقع قبل إتمام الشراء؛ فالجولة عبر الفيديو تساعدك على اختيار المشروع والوحدة المناسبين قبل السفر، وعندما تتخذ قرارك يرتّب الفريق موعد زيارتك إلى إسطنبول ويرافقك في كل خطوة حتى استلام سند الملكية.',
        ],
        image: image('diamond-marin-living-room'),
        imageAlt: 'غرفة المعيشة في الشقة النموذجية لمشروع دايموند مارين في بيليكدوزو',
        imageCredit: 'تصاميم المشاريع: يلتاش × لوتس يابي ولوتس يابي بروجي.',
        facts: [
          ['مجانية', 'دون أي التزام بالشراء'],
          ['\u206630–45\u2069 دقيقة', 'مباشرة مع مستشار'],
          ['يومياً', 'من 9 صباحاً حتى 7 مساءً بتوقيت إسطنبول'],
        ],
        gallery: [
          { src: image('diamond-marin-facade'), alt: 'مشروع دايموند مارين على أرض الواقع' },
          {
            src: image('lotus-yasam-aerial'),
            alt: 'منظر جوي لمشروع لوتس ياشام وبيليكدوزو وبحر مرمرة في الأفق',
          },
        ],
        cta: {
          title: 'احجز جولتك الخاصة عبر الفيديو',
          text: 'اختر الموعد المناسب لك على موقع حضارة العقارية، ودع أحد مستشارينا يريك منزلك المستقبلي.',
          label: 'احجز جولة عبر الفيديو',
          href: videoTourPage(true),
        },
      },
      tr: {
        title:
          'İstanbul bir görüntülü arama uzağınızda: HADARA Real Estate özel video turlarını başlattı',
        seoTitle: 'HADARA Real Estate özel video turlarını başlattı',
        description:
          'HADARA Real Estate, İstanbul projeleri için ücretsiz ve canlı video turları sunuyor: bir danışman örnek daireyi, maketi ve projeyi yerinde gösteriyor.',
        body: [
          'BYHADARA Group şirketlerinden HADARA Real Estate, İstanbul projeleri için [özel video turlarını](/video-tour) başlattı: dünyanın neresinde olursanız olun, danışmanlarından birinin sizi projede sanki oradaymışsınız gibi gezdirdiği canlı bir görüntülü görüşme.',
          'Görüşme sırasında danışman örnek daireyi oda oda, satış ofisindeki maketi ve projeyi manzaraları ve inşaat ilerlemesiyle birlikte yerinde gösteriyor; ardından çevreyi tanıtıyor: ulaşım, okullar, alışveriş ile denize ve havalimanına uzaklık.',
          'Tur yalnızca bir video değil, eksiksiz bir danışmanlık görüşmesi. Fiyatlar ve müsait daireler, [ödeme planları](/blog/payment-plans-explained), teslim tarihleri, Türk vatandaşlığına uygunluk, tapu ve satın alma adımları ile yatırım ve kira getirisi hakkında soru sorabilirsiniz.',
          'HADARA Real Estate web sitesinden rezervasyon bir dakikadan kısa sürüyor: bir veya birkaç proje seçiyor, ardından haftanın her günü İstanbul saatiyle 9.00 ile 19.00 arasında bir saat belirliyorsunuz; her saat kendi saat diliminize göre de gösteriliyor ve onay e-postanıza geliyor. Danışmanınız sizi WhatsApp, FaceTime, Zoom veya Google Meet üzerinden arıyor; yeni bir uygulama yüklemeniz gerekmiyor ve aileniz de görüşmeye katılabiliyor.',
          'Turlar genellikle 30 ila 45 dakika sürüyor, tamamen ücretsiz ve hiçbir yükümlülük getirmiyor; Arapça, İngilizce veya Türkçe olarak sunuluyor.',
          'HADARA Real Estate, satın alma işlemini tamamlamadan önce projeyi yerinde görmenizi her zaman tavsiye ediyor. Video tur, seyahat etmeden önce doğru projeyi ve daireyi seçmenize yardımcı oluyor; karar verdiğinizde ekip İstanbul ziyaretinizi planlıyor ve tapunuzu teslim alana kadar her adımda yanınızda oluyor.',
        ],
        image: image('diamond-marin-living-room'),
        imageAlt: 'Beylikdüzü’ndeki Diamond Marin örnek dairesinin oturma odası',
        imageCredit: 'Proje görselleri: Yıltaş × Lotus Yapı ve Lotus Yapı Proje.',
        facts: [
          ['Ücretsiz', 'Satın alma yükümlülüğü yok'],
          ['30–45 dk', 'Danışmanla canlı'],
          ['Her gün', 'İstanbul saatiyle 9.00–19.00'],
        ],
        gallery: [
          { src: image('diamond-marin-facade'), alt: 'Diamond Marin projesi yerinde' },
          {
            src: image('lotus-yasam-aerial'),
            alt: 'Lotus Yaşam ve Beylikdüzü’nün havadan görünümü, arkada Marmara Denizi',
          },
        ],
        cta: {
          title: 'Özel video turunuzu ayırtın',
          text: 'HADARA Real Estate web sitesinde size uygun saati seçin; rezervasyon sayfası İngilizcedir.',
          label: 'Video tur ayırtın',
          href: videoTourPage(false),
        },
      },
    },
  },
  {
    // Event facts (27–29 October 2026, DECC Doha, theme "Where Vision Meets Investment", 400+ live
    // projects, some 16,000 visitors expected, 4th Qatar Real Estate Forum) from The Peninsula
    // Qatar (9 September 2026) and Cityscape Qatar's own posts. The team attends as visitors, not
    // as an exhibitor (owner, 2026-09-26): never mention a stand.
    slug: 'cityscape-qatar-2026',
    category: 'corporate',
    status: 'published',
    approved: true,
    publishedAt: '2026-09-26',
    company: 'real-estate',
    related: ['marmara-haven-villa', 'beylikduzu-living', 'diamond-marin'],
    translations: {
      en: {
        title: 'HADARA Real Estate to visit Cityscape Qatar 2026 in Doha',
        seoTitle: 'HADARA Real Estate visits Cityscape Qatar 2026',
        description:
          'The HADARA Real Estate team will visit Cityscape Qatar 2026 at the Doha Exhibition and Convention Center on 27–29 October to meet investors and partners.',
        body: [
          'The team of HADARA Real Estate, a BYHADARA Group company, will visit Cityscape Qatar 2026, which returns to the Doha Exhibition and Convention Center (DECC) from 27 to 29 October 2026.',
          'Held under the theme “Where Vision Meets Investment”, the exhibition brings together developers from Qatar and international markets with more than 400 live projects, alongside the 4th Qatar Real Estate Forum. Some 16,000 visitors are expected.',
          'During the visit, the team will follow the latest developments in Qatar’s property market and meet investors, developers and partners to introduce the residential projects HADARA Real Estate presents in Istanbul, from Marmara Haven Villa in Büyükçekmece, its own development, to Lotus Yaşam and Diamond Marin in Beylikdüzü, which it markets for their developers.',
          'For investors in Qatar and across the Gulf, it is a chance to talk face to face about owning property in Istanbul: choosing the right project, [the purchase process through to the title deed](/buyers-guide), and [the route to Turkish citizenship through real estate investment](/citizenship).',
          'Investors and partners who would like to meet the team in Doha during the exhibition are invited to get in touch in advance to arrange a time.',
        ],
        image: image('lotus-manzara-sea-view'),
        imageAlt: 'Lotus Manzara Beylikdüzü villas above the Sea of Marmara, Istanbul',
        imageCredit: 'Architectural visualisation: Lotus Yapı Proje.',
        facts: [
          ['27–29 Oct 2026', 'Exhibition dates'],
          ['DECC, Doha', 'Venue'],
          ['400+', 'Live projects on show'],
        ],
        cta: {
          title: 'Meet us in Doha',
          text: 'Arrange a meeting with the HADARA Real Estate team in Doha during Cityscape Qatar 2026.',
          label: 'Request a meeting',
          href: '/en/contact',
        },
      },
      ar: {
        title: 'فريق حضارة العقارية يزور معرض سيتي سكيب قطر 2026 في الدوحة',
        seoTitle: 'حضارة العقارية تزور سيتي سكيب قطر 2026',
        description:
          'يزور فريق حضارة العقارية معرض سيتي سكيب قطر 2026 (Cityscape Qatar) في مركز الدوحة للمعارض والمؤتمرات من 27 إلى 29 أكتوبر، للقاء المستثمرين والشركاء.',
        body: [
          'يزور فريق حضارة العقارية، إحدى شركات مجموعة باي حضارة، معرض سيتي سكيب قطر 2026 (Cityscape Qatar)، الذي يعود إلى مركز الدوحة للمعارض والمؤتمرات من 27 إلى 29 أكتوبر 2026.',
          'ويجمع المعرض، الذي يُقام هذا العام تحت شعار «حيث تلتقي الرؤية بالاستثمار»، مطوّرين من قطر والأسواق الدولية يعرضون أكثر من 400 مشروع، إلى جانب النسخة الرابعة من منتدى قطر للعقارات، ويُتوقع أن يستقطب نحو 16 ألف زائر.',
          'وخلال الزيارة، يطّلع الفريق على أحدث تطورات السوق العقارية في قطر، ويلتقي بالمستثمرين والمطوّرين والشركاء لتعريفهم بالمشاريع السكنية التي تقدّمها حضارة العقارية في إسطنبول، من فيلا مرمرة هيفن التي طوّرتها في بيوكجكمجة إلى لوتس ياشام ودايموند مارين في بيليكدوزو، اللذين تتولى تسويقهما لمطوّريهما.',
          'وتمثل الزيارة للمستثمرين في قطر والخليج فرصة للحديث وجهاً لوجه عن تملّك العقار في إسطنبول: من اختيار المشروع المناسب، إلى [خطوات الشراء حتى استلام سند الملكية](/buyers-guide)، و[مسار الحصول على الجنسية التركية عبر الاستثمار العقاري](/citizenship).',
          'ندعو المستثمرين والشركاء الراغبين في لقاء الفريق في الدوحة خلال المعرض إلى التواصل معنا مسبقاً لتحديد موعد.',
        ],
        image: image('lotus-manzara-sea-view'),
        imageAlt: 'فلل لوتس مانزارا بيليكدوزو المطلة على بحر مرمرة في إسطنبول',
        imageCredit: 'تصميم معماري: لوتس يابي بروجي.',
        facts: [
          // The isolate keeps the date range in reading order inside right-to-left text.
          ['\u206627–29\u2069 أكتوبر 2026', 'موعد المعرض'],
          ['الدوحة', 'مركز الدوحة للمعارض والمؤتمرات'],
          ['+400', 'مشروع معروض'],
        ],
        cta: {
          title: 'نلتقي في الدوحة',
          text: 'حدد موعداً مع فريق حضارة العقارية في الدوحة خلال معرض سيتي سكيب قطر 2026.',
          label: 'اطلب موعداً',
          href: '/ar/contact',
        },
      },
      tr: {
        title: 'HADARA Real Estate ekibi Cityscape Qatar 2026’yı ziyaret ediyor',
        seoTitle: 'HADARA Real Estate, Cityscape Qatar 2026’da',
        description:
          'HADARA Real Estate ekibi, 27–29 Ekim’de Doha Sergi ve Kongre Merkezi’ndeki Cityscape Qatar 2026’yı yatırımcılar ve iş ortaklarıyla görüşmek için ziyaret ediyor.',
        body: [
          'BYHADARA Group şirketlerinden HADARA Real Estate’in ekibi, 27–29 Ekim 2026 tarihlerinde Doha Sergi ve Kongre Merkezi’nde (DECC) düzenlenecek Cityscape Qatar 2026’yı ziyaret ediyor.',
          'Bu yıl “Where Vision Meets Investment” temasıyla düzenlenen fuar, Katar’dan ve uluslararası pazarlardan geliştiricileri 400’ü aşkın projeyle bir araya getiriyor; 4. Katar Gayrimenkul Forumu da fuar kapsamında yapılıyor. Yaklaşık 16.000 ziyaretçi bekleniyor.',
          'Ekip ziyaret boyunca Katar gayrimenkul piyasasındaki gelişmeleri takip edecek; yatırımcılar, geliştiriciler ve iş ortaklarıyla görüşerek HADARA Real Estate’in İstanbul’da sunduğu konut projelerini, Büyükçekmece’de kendi geliştirdiği Marmara Haven Villa’dan geliştiricileri adına pazarladığı Beylikdüzü’ndeki Lotus Yaşam ve Diamond Marin’e kadar tanıtacak.',
          'Katar ve Körfez’deki yatırımcılar için bu, İstanbul’da gayrimenkul sahibi olmayı yüz yüze konuşmak için bir fırsat: doğru projeyi seçmekten [tapuya kadar satın alma sürecine](/buyers-guide) ve [gayrimenkul yatırımıyla Türk vatandaşlığı yoluna](/citizenship) kadar.',
          'Fuar süresince ekiple Doha’da görüşmek isteyen yatırımcılar ve iş ortakları, randevu için önceden iletişime geçebilir.',
        ],
        image: image('lotus-manzara-sea-view'),
        imageAlt: 'İstanbul’da Marmara Denizi’ne bakan Lotus Manzara Beylikdüzü villaları',
        imageCredit: 'Mimari görselleştirme: Lotus Yapı Proje.',
        facts: [
          ['27–29 Ekim 2026', 'Fuar tarihleri'],
          ['DECC, Doha', 'Mekân'],
          ['400+', 'Sergilenen proje'],
        ],
        cta: {
          title: 'Doha’da görüşelim',
          text: 'Cityscape Qatar 2026 süresince HADARA Real Estate ekibiyle Doha’da bir görüşme planlayın.',
          label: 'Görüşme talep edin',
          href: '/tr/contact',
        },
      },
    },
  },
  {
    // Event facts (11th edition, 12–14 October 2026, DECC Doha, trade-only, hotel design and guest
    // technology on show) from the organiser's announcements as reported by marhaba.qa, Qatar
    // Living and the Canadian Trade Commissioner. The team attends as visitors, not as an exhibitor
    // (owner, 2026-09-26): never mention a stand.
    slug: 'hospitality-qatar-2026',
    category: 'corporate',
    status: 'published',
    approved: true,
    publishedAt: '2026-09-26',
    company: 'hospitality',
    related: ['hotel-bath-towel', 'satin-stripe-bed-linen-set', 'hotel-blackout-curtains'],
    translations: {
      en: {
        title: 'HADARA Hospitality to visit Hospitality Qatar 2026 in Doha',
        seoTitle: 'HADARA Hospitality visits Hospitality Qatar 2026',
        description:
          'The HADARA Hospitality team will visit Hospitality Qatar 2026, the 11th edition of the trade exhibition, at Doha Exhibition and Convention Center on 12–14 October.',
        body: [
          'The team of HADARA Hospitality, a BYHADARA Group company, will visit Hospitality Qatar 2026, which returns for its 11th edition to the Doha Exhibition and Convention Center (DECC) from 12 to 14 October 2026.',
          'The trade-only exhibition brings together hotel groups, buyers, procurement teams and suppliers from across Qatar’s hospitality and food and beverage sectors, making it a natural meeting point for a company that supplies hotels throughout the Gulf.',
          'During the visit, the team will follow the latest in hotel design and guest technology, and meet hotel owners, operators and procurement managers to discuss bed linen, towels, bathrobes, pillows and duvets, protectors, curtains and guest amenities, sourced from trusted manufacturing partners across Türkiye.',
          'For HADARA Hospitality, the three days are a chance to talk through specifications, samples and supply programmes face to face, and to strengthen relationships with hotels in Qatar and the wider region.',
          'Hotels and partners who would like to meet the team in Doha during the exhibition are invited to get in touch in advance to arrange a time.',
        ],
        image: image('hotel-guest-room'),
        imageAlt: 'Hotel guest room with a made bed, curtains and a sofa',
        imageCredit: 'Photo: Unsplash.',
        facts: [
          ['12–14 Oct 2026', 'Exhibition dates'],
          ['DECC, Doha', 'Venue'],
          ['11th', 'Edition of the exhibition'],
        ],
        cta: {
          title: 'Meet us in Doha',
          text: 'Arrange a meeting with the HADARA Hospitality team in Doha during Hospitality Qatar 2026.',
          label: 'Request a meeting',
          href: '/en/contact',
        },
      },
      ar: {
        title: 'فريق حضارة للضيافة يزور معرض الضيافة قطر 2026 في الدوحة',
        seoTitle: 'حضارة للضيافة تزور معرض الضيافة قطر 2026',
        description:
          'يزور فريق حضارة للضيافة معرض الضيافة قطر 2026 (Hospitality Qatar) بدورته الحادية عشرة، في مركز الدوحة للمعارض والمؤتمرات من 12 إلى 14 أكتوبر.',
        body: [
          'يزور فريق حضارة للضيافة، إحدى شركات مجموعة باي حضارة، معرض الضيافة قطر 2026 (Hospitality Qatar)، الذي يعود في دورته الحادية عشرة إلى مركز الدوحة للمعارض والمؤتمرات من 12 إلى 14 أكتوبر 2026.',
          'يجمع المعرض، المخصص للمهنيين، مجموعات الفنادق والمشترين وفرق المشتريات والموردين من قطاعي الضيافة والأغذية والمشروبات في قطر، ما يجعله ملتقى طبيعياً لشركة تورّد مستلزمات الفنادق في أنحاء الخليج.',
          'وخلال الزيارة، يطّلع الفريق على أحدث ما يقدمه القطاع في تصميم الفنادق وتقنيات خدمة الضيوف، ويلتقي بملاك الفنادق ومشغليها ومديري المشتريات لبحث البياضات والمناشف وأرواب الحمام والوسائد والألحفة والواقيات والستائر ومستلزمات الضيوف، التي تورّدها الشركة من شركاء تصنيع موثوقين في أنحاء تركيا.',
          'وتمثل أيام المعرض الثلاثة فرصة لمناقشة المواصفات والعينات وبرامج التوريد وجهاً لوجه، وتعزيز العلاقات مع الفنادق في قطر والمنطقة.',
          'ندعو الفنادق والشركاء الراغبين في لقاء الفريق في الدوحة خلال المعرض إلى التواصل معنا مسبقاً لتحديد موعد.',
        ],
        image: image('hotel-guest-room'),
        imageAlt: 'غرفة فندقية بسرير مرتب وستائر وأريكة',
        imageCredit: 'الصورة: Unsplash.',
        facts: [
          // The isolate keeps the date range in reading order inside right-to-left text.
          ['⁦12–14⁩ أكتوبر 2026', 'موعد المعرض'],
          ['الدوحة', 'مركز الدوحة للمعارض والمؤتمرات'],
          ['11', 'الدورة الحادية عشرة للمعرض'],
        ],
        cta: {
          title: 'نلتقي في الدوحة',
          text: 'حدد موعداً مع فريق حضارة للضيافة في الدوحة خلال معرض الضيافة قطر 2026.',
          label: 'اطلب موعداً',
          href: '/ar/contact',
        },
      },
      tr: {
        title: 'HADARA Hospitality ekibi Hospitality Qatar 2026’yı ziyaret ediyor',
        seoTitle: 'HADARA Hospitality, Hospitality Qatar 2026’da',
        description:
          'HADARA Hospitality ekibi, 12–14 Ekim’de Doha Sergi ve Kongre Merkezi’nde düzenlenecek ticari fuar Hospitality Qatar 2026’nın 11. edisyonunu ziyaret ediyor.',
        body: [
          'BYHADARA Group şirketlerinden HADARA Hospitality’nin ekibi, 11. edisyonuyla 12–14 Ekim 2026 tarihlerinde Doha Sergi ve Kongre Merkezi’nde (DECC) düzenlenecek Hospitality Qatar 2026’yı ziyaret ediyor.',
          'Yalnızca sektör profesyonellerine açık olan fuar, Katar’ın konaklama ile yiyecek ve içecek sektörlerinden otel gruplarını, alıcıları, satın alma ekiplerini ve tedarikçileri bir araya getiriyor; bu da Körfez genelindeki otellere tedarik sağlayan bir şirket için doğal bir buluşma noktası.',
          'Ekip ziyaret boyunca otel tasarımı ve misafir teknolojilerindeki yenilikleri takip edecek; otel sahipleri, işletmecileri ve satın alma yöneticileriyle Türkiye’deki güvenilir üretim ortaklarından tedarik edilen nevresim ve çarşaflar, havlular, bornozlar, yastık ve yorganlar, alezler, perdeler ve misafir ürünleri üzerine görüşecek.',
          'HADARA Hospitality için üç gün; ürün özelliklerini, numuneleri ve tedarik programlarını yüz yüze konuşmak ve Katar ile bölgedeki otellerle ilişkileri güçlendirmek için bir fırsat.',
          'Fuar süresince ekiple Doha’da görüşmek isteyen oteller ve iş ortakları, randevu için önceden iletişime geçebilir.',
        ],
        image: image('hotel-guest-room'),
        imageAlt: 'Yatağı hazırlanmış, perdeli ve kanepeli bir otel odası',
        imageCredit: 'Fotoğraf: Unsplash.',
        facts: [
          ['12–14 Ekim 2026', 'Fuar tarihleri'],
          ['DECC, Doha', 'Mekân'],
          ['11.', 'Fuar edisyonu'],
        ],
        cta: {
          title: 'Doha’da görüşelim',
          text: 'Hospitality Qatar 2026 süresince HADARA Hospitality ekibiyle Doha’da bir görüşme planlayın.',
          label: 'Görüşme talep edin',
          href: '/tr/contact',
        },
      },
    },
  },
  {
    // Project facts from the İkinci BYHADARA real estate site (projects.ts, "beylikduzu-living").
    slug: 'lotus-yasam-launch',
    category: 'real-estate',
    status: 'published',
    approved: true,
    publishedAt: '2026-09-26',
    company: 'real-estate',
    related: ['diamond-marin', 'lotus-koru-2', 'marmara-haven-villa'],
    translations: {
      en: {
        title: 'Lotus Yaşam: a new residential community takes shape in Beylikdüzü',
        seoTitle: 'Lotus Yaşam launches in Beylikdüzü, Istanbul',
        description:
          'HADARA Real Estate presents Lotus Yaşam, a residential community by Lotus Yapı Proje on 21,000 m² of land in Beylikdüzü, with delivery planned for late 2028.',
        body: [
          'HADARA Real Estate, a BYHADARA Group company, presents Lotus Yaşam, a new residential community developed by Lotus Yapı Proje in [Beylikdüzü](/blog/beylikduzu-district-guide), on the growing western side of Istanbul.',
          'Set on 21,000 m² of land, the project brings together 18 residential blocks arranged around landscaped courtyards, with a children’s playground, a sports court and a walking track at the heart of daily life.',
          'Homes range from 2+1 apartments of about 100–109 m² to 3+1 residences of 134–167 m² and generous 4+1 homes of 194–197 m² gross. Many include a dressing room, a laundry room and wide balconies.',
          'Residents will share a complete set of community services, including separate swimming pools for men and women, a fitness centre, indoor parking, 24/7 security with camera surveillance and a backup generator.',
          'Flexible instalment plans are available, and the project is eligible for Türkiye’s [citizenship-by-investment programme](/citizenship), subject to the programme’s conditions. Delivery is planned for the end of 2028.',
          'Lotus Yaşam joins Lotus Koru in HADARA Real Estate’s Beylikdüzü portfolio, continuing the company’s work with Lotus, one of the group’s success partners.',
        ],
        image: image('lotus-yasam-courtyard'),
        imageAlt: 'Landscaped courtyard between the residential blocks of Lotus Yaşam',
        imageCredit: 'Architectural visualisations: Lotus Yapı Proje.',
        facts: [
          ['21,000 m²', 'Land area'],
          ['18', 'Residential blocks'],
          ['2028', 'Planned delivery'],
        ],
        gallery: [
          {
            src: image('lotus-yasam-garden-terrace'),
            alt: 'Ground-floor garden terrace at Lotus Yaşam',
          },
          { src: image('lotus-yasam-living-room'), alt: 'Living room in a Lotus Yaşam residence' },
        ],
        cta: {
          title: 'Discover Lotus Yaşam',
          text: 'Project details and viewing requests are on the HADARA Real Estate website.',
          label: 'View the project',
          href: showcaseUrl('real-estate', 'en', 'beylikduzu-living'),
        },
      },
      ar: {
        title: 'لوتس ياشام: مجتمع سكني جديد يتشكّل في بيليكدوزو',
        seoTitle: 'انطلاق مشروع لوتس ياشام في بيليكدوزو',
        description:
          'تقدّم حضارة العقارية مشروع لوتس ياشام من تطوير لوتس يابي بروجي في بيليكدوزو بإسطنبول، مجتمع سكني على أرض مساحتها 21,000 م² والتسليم مخطط له نهاية 2028.',
        body: [
          'تقدّم حضارة العقارية، إحدى شركات مجموعة باي حضارة، مشروع لوتس ياشام (Lotus\u00a0Yaşam)، المجتمع السكني الجديد من تطوير شركة لوتس يابي بروجي في [بيليكدوزو](/blog/beylikduzu-district-guide)، على الجانب الغربي المتنامي من إسطنبول.',
          'يمتد المشروع على أرض مساحتها 21,000 م²، ويضم 18 بلوكاً سكنياً تتوزع حول ساحات خضراء منسّقة، يتوسطها ملعب للأطفال وملعب رياضي ومسار للمشي.',
          'تتنوع الوحدات بين شقق 2+1 بمساحة إجمالية تتراوح بين 100 و109 م² تقريباً، وشقق 3+1 بين 134 و167 م²، وشقق 4+1 رحبة بين 194 و197 م²، وكثير منها مزوّد بغرفة ملابس وغرفة غسيل وشرفات واسعة.',
          'ويتشارك السكان منظومة متكاملة من الخدمات، تشمل مسابح منفصلة للرجال والنساء، وصالة رياضية، ومرآباً مغلقاً، وحراسة على مدار الساعة مع كاميرات مراقبة، ومولداً احتياطياً.',
          'يتوفر المشروع بخطط تقسيط مرنة، وهو مؤهل ل[برنامج الجنسية التركية عبر الاستثمار العقاري](/citizenship) وفق شروط البرنامج، والتسليم مخطط له في نهاية عام 2028.',
          'وبهذا ينضم لوتس ياشام إلى لوتس كورو ضمن مشاريع حضارة العقارية في بيليكدوزو، استمراراً لعمل الشركة مع لوتس، أحد شركاء النجاح في المجموعة.',
        ],
        image: image('lotus-yasam-courtyard'),
        imageAlt: 'ساحة خضراء منسّقة بين البلوكات السكنية في مشروع لوتس ياشام',
        imageCredit: 'تصاميم معمارية: لوتس يابي بروجي.',
        facts: [
          ['21,000 م²', 'مساحة الأرض'],
          ['18', 'بلوكاً سكنياً'],
          ['2028', 'موعد التسليم المخطط'],
        ],
        gallery: [
          {
            src: image('lotus-yasam-garden-terrace'),
            alt: 'تراس حديقة في الطابق الأرضي بمشروع لوتس ياشام',
          },
          { src: image('lotus-yasam-living-room'), alt: 'غرفة معيشة في إحدى شقق لوتس ياشام' },
        ],
        cta: {
          title: 'اكتشف لوتس ياشام',
          text: 'تفاصيل المشروع وطلبات المعاينة على موقع حضارة العقارية.',
          label: 'عرض المشروع',
          href: showcaseUrl('real-estate', 'ar', 'beylikduzu-living'),
        },
      },
      tr: {
        title: 'Lotus Yaşam: Beylikdüzü’nde yeni bir yaşam alanı yükseliyor',
        seoTitle: 'Lotus Yaşam Beylikdüzü’nde hayata geçiyor',
        description:
          'HADARA Real Estate, Lotus Yapı Proje’nin Beylikdüzü’nde 21.000 m² arsa üzerinde yükselen konut projesi Lotus Yaşam’ı sunuyor. Teslim 2028 sonunda planlanıyor.',
        body: [
          'BYHADARA Group şirketlerinden HADARA Real Estate, Lotus Yapı Proje’nin İstanbul’un gelişen batı yakasında, [Beylikdüzü](/blog/beylikduzu-district-guide)’nde hayata geçirdiği yeni konut projesi Lotus Yaşam’ı sunuyor.',
          '21.000 m² arsa üzerinde yer alan proje, peyzajlı avlular çevresinde konumlanan 18 konut bloğundan oluşuyor; çocuk oyun alanı, spor sahası ve yürüyüş parkuru günlük yaşamın merkezinde yer alıyor.',
          'Daireler, yaklaşık 100–109 m² brüt 2+1’lerden 134–167 m² brüt 3+1’lere ve 194–197 m² brüt geniş 4+1’lere uzanıyor. Dairelerin birçoğunda giyinme odası, çamaşır odası ve geniş balkonlar bulunuyor.',
          'Sakinler; kadınlar ve erkekler için ayrı yüzme havuzları, fitness merkezi, kapalı otopark, kamera sistemiyle desteklenen 7/24 güvenlik ve yedek jeneratör gibi kapsamlı ortak hizmetlerden yararlanacak.',
          'Esnek taksit seçenekleri sunulan proje, program koşullarına bağlı olarak [yatırım yoluyla Türk vatandaşlığı programına](/citizenship) uygundur. Teslimin 2028 sonunda yapılması planlanıyor.',
          'Lotus Yaşam, grubun başarı ortaklarından Lotus ile sürdürülen çalışmaların devamı olarak Lotus Koru ile birlikte HADARA Real Estate’in Beylikdüzü portföyünde yer alıyor.',
        ],
        image: image('lotus-yasam-courtyard'),
        imageAlt: 'Lotus Yaşam konut blokları arasındaki peyzajlı avlu',
        imageCredit: 'Mimari görseller: Lotus Yapı Proje.',
        facts: [
          ['21.000 m²', 'Arsa alanı'],
          ['18', 'Konut bloğu'],
          ['2028', 'Planlanan teslim'],
        ],
        gallery: [
          {
            src: image('lotus-yasam-garden-terrace'),
            alt: 'Lotus Yaşam’da zemin kat bahçe terası',
          },
          { src: image('lotus-yasam-living-room'), alt: 'Lotus Yaşam dairesinde oturma odası' },
        ],
        cta: {
          title: 'Lotus Yaşam’ı keşfedin',
          text: 'Proje detayları ve ziyaret talepleri HADARA Real Estate web sitesinde.',
          label: 'Projeyi görüntüleyin',
          href: showcaseUrl('real-estate', 'tr', 'beylikduzu-living'),
        },
      },
    },
  },
  {
    // Project facts from the İkinci BYHADARA real estate site (projects.ts, "diamond-marin").
    // Its call to action opens the project page on hadararealestate.com (English for Turkish).
    slug: 'diamond-marin-launch',
    category: 'real-estate',
    status: 'published',
    approved: true,
    publishedAt: '2026-09-26',
    company: 'real-estate',
    related: ['beylikduzu-living', 'lotus-koru-2', 'marmara-haven-villa'],
    translations: {
      en: {
        title: 'Diamond Marin: boutique living minutes from West Istanbul Marina',
        seoTitle: 'Diamond Marin, Beylikdüzü: 58 boutique homes',
        description:
          'Diamond Marin in Beylikdüzü: 58 3+1 homes of 117 to 143 m² in two low-rise blocks by Yıltaş and Lotus Yapı, five minutes from West Istanbul Marina. Delivery 2027.',
        body: [
          'HADARA Real Estate, a BYHADARA Group company, presents [Diamond Marin](/projects/diamond-marin), a boutique residential project in [Beylikdüzü](/blog/beylikduzu-district-guide) that brings the rhythm of the city together with the calm of the sea.',
          'Designed exclusively for 58 families in two low-rise blocks, the project is developed in partnership by Yıltaş, active in construction for more than 40 years, and Lotus Yapı, the developer behind the Lotus projects.',
          'Every residence is a spacious 3+1 apartment of 117.60 to 143.08 m² gross, with private garden terraces on the ground floor. Homes come with a smart home system, built-in kitchen appliances, air conditioning, a combi boiler, and heat and sound insulation.',
          'Within a private, secure site, residents will enjoy an outdoor swimming pool, a fitness centre, landscaped gardens, an indoor car park and 24/7 private security.',
          'West Istanbul Marina and Beylikdüzü Yaşam Vadisi are five minutes away, the Metrobüs ten minutes, and MarmaraPark and Medicana International Istanbul Hospital fifteen minutes. Delivery is planned for the end of 2027.',
        ],
        image: image('diamond-marin-facade'),
        imageAlt: 'Diamond Marin residential building at dusk',
        imageCredit: 'Architectural visualisations: Yıltaş × Lotus Yapı.',
        facts: [
          ['58', 'Residences in two blocks'],
          ['117–143 m²', '3+1 homes, gross area'],
          ['2027', 'Planned delivery'],
        ],
        gallery: [
          {
            src: image('diamond-marin-living-room'),
            alt: 'Living room in a Diamond Marin residence',
          },
          {
            src: image('diamond-marin-master-bedroom'),
            alt: 'Main bedroom in a Diamond Marin residence',
          },
        ],
        cta: {
          title: 'Discover Diamond Marin',
          text: 'Floor plans, the full gallery and the project details are on the HADARA Real Estate website.',
          label: 'View the project',
          href: diamondMarinPage(false),
        },
      },
      ar: {
        title: 'دايموند مارين: سكن بوتيكي على بُعد دقائق من مارينا غرب إسطنبول',
        seoTitle: 'دايموند مارين بيليكدوزو: 58 شقة 3+1',
        description:
          'تقدّم حضارة العقارية مشروع دايموند مارين في بيليكدوزو: 58 شقة 3+1 في مبنيين منخفضَي الارتفاع بشراكة يلتاش ولوتس يابي، على بُعد 5 دقائق من مارينا غرب إسطنبول.',
        body: [
          'تقدّم حضارة العقارية، إحدى شركات مجموعة باي حضارة، مشروع [دايموند مارين](/projects/diamond-marin) (Diamond\u00a0Marin)، مشروعاً سكنياً بوتيكياً في [بيليكدوزو](/blog/beylikduzu-district-guide) يجمع بين إيقاع المدينة وهدوء البحر.',
          'صُمّم المشروع حصرياً لـ 58 عائلة ضمن مبنيين منخفضَي الارتفاع، ويُطوَّر بشراكة بين شركة يلتاش، العاملة في قطاع البناء منذ أكثر من 40 عاماً، وشركة لوتس يابي، المطوّر لمشاريع لوتس.',
          'جميع الوحدات شقق 3+1 رحبة بمساحات إجمالية بين 117.60 و143.08 م²، مع تراسات حديقة خاصة في الطابق الأرضي، ومزوّدة بنظام منزل ذكي وأجهزة مطبخ مدمجة وتكييف وغلاية كومبي وعزل حراري وصوتي.',
          'وضمن مجمّع خاص وآمن، يتمتع السكان بمسبح خارجي وصالة رياضية وحدائق منسّقة ومرآب مغلق للسيارات وحراسة خاصة على مدار الساعة.',
          'تبعد مارينا غرب إسطنبول ووادي الحياة في بيليكدوزو 5 دقائق فقط، ومحطة المتروبوس 10 دقائق، ومركز مرمرة بارك ومستشفى ميديكانا الدولي 15 دقيقة. والتسليم مخطط له في نهاية عام 2027.',
        ],
        image: image('diamond-marin-facade'),
        imageAlt: 'مبنى دايموند مارين السكني عند الغروب',
        imageCredit: 'تصاميم معمارية: يلتاش × لوتس يابي.',
        facts: [
          ['58', 'شقة في مبنيين'],
          // The isolate keeps the range in reading order inside right-to-left text.
          ['\u2066117–143\u2069 م²', 'شقق 3+1، مساحة إجمالية'],
          ['2027', 'موعد التسليم المخطط'],
        ],
        gallery: [
          { src: image('diamond-marin-living-room'), alt: 'غرفة معيشة في إحدى شقق دايموند مارين' },
          {
            src: image('diamond-marin-master-bedroom'),
            alt: 'غرفة النوم الرئيسية في إحدى شقق دايموند مارين',
          },
        ],
        cta: {
          title: 'اكتشف دايموند مارين',
          text: 'المخططات والمعرض الكامل وتفاصيل المشروع على موقع حضارة العقارية.',
          label: 'شاهد المشروع',
          href: diamondMarinPage(true),
        },
      },
      tr: {
        title: 'Diamond Marin: Batı İstanbul Marina’ya dakikalar mesafede butik yaşam',
        seoTitle: 'Diamond Marin Beylikdüzü: 58 adet 3+1 daire',
        description:
          'Diamond Marin, Beylikdüzü: Yıltaş ve Lotus Yapı ortaklığıyla iki az katlı blokta 117–143 m² 58 adet 3+1 daire, Batı İstanbul Marina’ya beş dakika. Teslim 2027.',
        body: [
          'BYHADARA Group şirketlerinden HADARA Real Estate, şehrin ritmini denizin huzuruyla buluşturan [Beylikdüzü](/blog/beylikduzu-district-guide)’ndeki butik konut projesi [Diamond Marin](/projects/diamond-marin)’i sunuyor.',
          'Yalnızca 58 aile için iki az katlı blokta tasarlanan proje, 40 yılı aşkın süredir inşaat sektöründe faaliyet gösteren Yıltaş ile Lotus projelerinin geliştiricisi Lotus Yapı ortaklığıyla hayata geçiriliyor.',
          'Tüm daireler 117,60–143,08 m² brüt alana sahip ferah 3+1’lerden oluşuyor ve zemin kat daireleri özel bahçe teraslarına sahip. Daireler akıllı ev sistemi, ankastre mutfak cihazları, klima, kombi ile ısı ve ses yalıtımıyla donatılıyor.',
          'Özel ve güvenli site konseptinde sakinleri açık yüzme havuzu, fitness merkezi, peyzajlı bahçeler, kapalı otopark ve 7/24 özel güvenlik bekliyor.',
          'Batı İstanbul Marina ve Beylikdüzü Yaşam Vadisi 5, Metrobüs 10, MarmaraPark AVM ve Medicana International İstanbul Hastanesi 15 dakika mesafede. Teslimin 2027 sonunda yapılması planlanıyor.',
        ],
        image: image('diamond-marin-facade'),
        imageAlt: 'Akşam saatlerinde Diamond Marin konut binası',
        imageCredit: 'Mimari görseller: Yıltaş × Lotus Yapı.',
        facts: [
          ['58', 'İki blokta daire'],
          ['117–143 m²', 'Brüt 3+1 daireler'],
          ['2027', 'Planlanan teslim'],
        ],
        gallery: [
          { src: image('diamond-marin-living-room'), alt: 'Diamond Marin dairesinde oturma odası' },
          {
            src: image('diamond-marin-master-bedroom'),
            alt: 'Diamond Marin dairesinde ebeveyn yatak odası',
          },
        ],
        cta: {
          title: 'Diamond Marin’i keşfedin',
          text: 'Kat planları, tüm görseller ve proje detayları HADARA Real Estate web sitesinde (İngilizce).',
          label: 'Projeyi inceleyin',
          href: diamondMarinPage(false),
        },
      },
    },
  },
];
