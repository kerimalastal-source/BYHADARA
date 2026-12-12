import type { Article } from '../articles';
import { companyUrl } from '../companies';
import { site, type Locale } from '../site';
const image = (file: string) => `/images/insights/${file}.jpg`;
const visitLabel = {
  en: 'Visit HADARA Real Estate',
  ar: 'زيارة موقع حضارة العقارية',
  tr: 'HADARA Real Estate’i ziyaret edin',
} as const;
/** Closing call to action leading to the HADARA Real Estate website. */
const visit = (locale: Locale, title: string, text: string) => ({
  title,
  text,
  label: visitLabel[locale],
  href: companyUrl('real-estate', locale),
});
/** A project's page on the real estate website (English without a prefix, no Turkish). */
const projectPage = (slug: string, arabic: boolean) =>
  `${site.realEstate}${arabic ? '/ar' : ''}/projects/${slug}`;
const lotusKoru2Page = (arabic: boolean) => projectPage('lotus-koru-2', arabic);
const marmaraHavenPage = (arabic: boolean) => projectPage('marmara-haven-villa', arabic);
const lotusSisliPage = (arabic: boolean) => projectPage('lotus-sisli', arabic);
const seaPearlPage = (arabic: boolean) => projectPage('sea-pearl-atakoy', arabic);
const buyukyaliPage = (arabic: boolean) => projectPage('buyukyali', arabic);
const referansBesiktasPage = (arabic: boolean) => projectPage('referans-besiktas', arabic);
const vadiPanoramaPage = (arabic: boolean) => projectPage('vadi-panorama', arabic);
const casabluVadiPage = (arabic: boolean) => projectPage('casablu-vadi', arabic);
const lotusManzaraPage = (arabic: boolean) => projectPage('lotus-manzara-beylikduzu', arabic);
const lotusYaliPage = (arabic: boolean) => projectPage('lotus-yali', arabic);
const projectsPage = (arabic: boolean) => `${site.realEstate}${arabic ? '/ar' : ''}/projects`;
const credit = {
  hadara: {
    en: 'Photograph: HADARA Real Estate.',
    ar: 'تصوير: حضارة العقارية.',
    tr: 'Fotoğraf: HADARA Real Estate.',
  },
  lotus: {
    en: 'Architectural visualisation: Lotus Yapı Proje.',
    ar: 'تصميم معماري: لوتس يابي بروجي.',
    tr: 'Mimari görselleştirme: Lotus Yapı Proje.',
  },
  kuzu: {
    en: 'Images: Kuzu İnşaat.',
    ar: 'الصور: Kuzu İnşaat.',
    tr: 'Görseller: Kuzu İnşaat.',
  },
  buyukyali: {
    en: 'Images: Özak GYO, Ziylan and Yenigün.',
    ar: 'الصور: أوزاك وزيلان ويني غون.',
    tr: 'Görseller: Özak GYO, Ziylan ve Yenigün.',
  },
  kiler: {
    en: 'Architectural visualisation: Kiler GYO.',
    ar: 'تصميم معماري: Kiler GYO.',
    tr: 'Mimari görselleştirme: Kiler GYO.',
  },
  mutlu: {
    en: 'Architectural visualisation: Mutlu İnşaat.',
    ar: 'تصميم معماري: موتلو إنشاءات.',
    tr: 'Mimari görselleştirme: Mutlu İnşaat.',
  },
  vadi: {
    en: 'Architectural visualisation: Emlak Konut, Binbay and Enam.',
    ar: 'تصميم معماري: إملاك كونوت وبينباي وإنام.',
    tr: 'Mimari görselleştirme: Emlak Konut, Binbay ve Enam.',
  },
  mh: {
    en: 'Architectural visualisation: MH Grup İnşaat.',
    ar: 'تصميم معماري: MH Grup İnşaat.',
    tr: 'Mimari görselleştirme: MH Grup İnşaat.',
  },
} as const;
/**
 * Real estate insights on Türkiye and international markets. Facts follow the HADARA Real Estate
 * guides (İkinci BYHADARA, src/i18n/*.json "blogData") and its project pages; figures that change
 * by regulation (such as the citizenship threshold) are deliberately not quoted.
 */
export const realEstate: Article[] = [
  {
    slug: 'buying-property-in-turkiye',
    category: 'turkiye',
    status: 'published',
    approved: true,
    publishedAt: '2026-09-26',
    company: 'real-estate',
    related: ['marmara-haven-villa', 'beylikduzu-living', 'diamond-marin'],
    translations: {
      en: {
        title: 'Buying property in Türkiye: from reservation to title deed',
        seoTitle: 'Buying property in Türkiye: a step-by-step guide',
        description:
          'A clear guide for international buyers to purchasing property in Türkiye: choosing a unit, the reservation, payment, the valuation report and the title deed (tapu).',
        body: [
          'For international buyers, purchasing property in Türkiye follows [a well-defined sequence](/buyers-guide). Knowing each step in advance makes the process calmer and helps avoid delays at the final stage.',
          'It begins with choosing the right unit and signing a reservation agreement that secures it. Payment follows, either in full or through an instalment plan agreed with the developer.',
          'Before the transfer, foreign buyers obtain a Turkish tax number, and a licensed appraiser prepares [an official valuation report](/property-laws). The report sets an objective market value for the property and is a mandatory step before the title deed is transferred.',
          'The transfer itself takes place at the Land Registry Office, where the title deed, known as the tapu, is issued in the buyer’s name. Buyers can attend in person or appoint an authorised representative through a power of attorney.',
          'Beyond the purchase price, buyers should budget for the title deed transfer fee, calculated as a percentage of the declared value and usually shared between buyer and seller, the valuation report fee and, once the property is registered, a modest annual property tax paid to the municipality.',
          'Working with an experienced team keeps every step on schedule. HADARA Real Estate accompanies its buyers from the first viewing to the Land Registry Office, so the transfer is completed correctly and on time.',
        ],
        image: image('lotus-yasam-street'),
        imageAlt: 'Residential blocks with shops at street level in Beylikdüzü, Istanbul',
        imageCredit: credit.lotus.en,
        cta: visit(
          'en',
          'Explore projects in Istanbul',
          'Current projects, availability and viewings are on the HADARA Real Estate website.',
        ),
      },
      ar: {
        title: 'شراء عقار في تركيا: من الحجز إلى سند الملكية',
        seoTitle: 'شراء عقار في تركيا: دليل خطوة بخطوة',
        description:
          'دليل واضح للمشترين الدوليين لشراء عقار في تركيا: اختيار الوحدة، والحجز، والدفع، وتقرير التقييم العقاري، ثم نقل سند الملكية المعروف بالطابو باسم المشتري.',
        body: [
          'يتبع شراء العقار في تركيا بالنسبة للمشترين الدوليين [تسلسلاً واضحاً](/buyers-guide)، ومعرفة كل خطوة مسبقاً تجعل العملية أكثر سلاسة وتجنّب التأخير في المرحلة الأخيرة.',
          'تبدأ العملية باختيار الوحدة المناسبة وتوقيع اتفاقية حجز تضمنها، ثم يأتي الدفع، إما دفعة واحدة أو وفق خطة تقسيط يُتفق عليها مع المطوّر.',
          'وقبل نقل الملكية، يحصل المشتري الأجنبي على رقم ضريبي تركي، ويُعدّ خبير مرخّص [تقرير تقييم رسمياً](/property-laws) يحدد القيمة السوقية للعقار بشكل موضوعي، وهو خطوة إلزامية قبل نقل سند الملكية.',
          'ويتم نقل الملكية في مديرية السجل العقاري، حيث يصدر سند الملكية المعروف بالطابو باسم المشتري. ويمكن للمشتري الحضور بنفسه أو تعيين ممثل عنه بموجب وكالة رسمية.',
          'وإلى جانب سعر الشراء، ينبغي احتساب رسوم نقل الطابو، التي تُحسب نسبةً من القيمة المصرّح بها وتُقسم عادة بين البائع والمشتري، ورسوم تقرير التقييم، ثم ضريبة عقارية سنوية معتدلة تُدفع للبلدية بعد التسجيل.',
          'ويساعد العمل مع فريق متمرّس على إنجاز كل خطوة في موعدها، إذ ترافق حضارة العقارية مشتريها من المعاينة الأولى حتى مديرية السجل العقاري، ليتم نقل الملكية بشكل صحيح وفي الوقت المحدد.',
        ],
        image: image('lotus-yasam-street'),
        imageAlt: 'مبانٍ سكنية تعلوها محلات تجارية في شارع ببيليكدوزو في إسطنبول',
        imageCredit: credit.lotus.ar,
        cta: visit(
          'ar',
          'اكتشف مشاريعنا في إسطنبول',
          'المشاريع الحالية والوحدات المتاحة وطلبات المعاينة على موقع حضارة العقارية.',
        ),
      },
      tr: {
        title: 'Türkiye’de gayrimenkul satın almak: rezervasyondan tapuya',
        seoTitle: 'Türkiye’de gayrimenkul satın alma rehberi',
        description:
          'Uluslararası alıcılar için Türkiye’de gayrimenkul satın alma rehberi: daire seçimi, rezervasyon, ödeme, ekspertiz raporu ve tapu devri adım adım anlatılıyor.',
        body: [
          'Uluslararası alıcılar için Türkiye’de gayrimenkul satın almak [belirli bir sırayı](/buyers-guide) izler. Her adımı önceden bilmek süreci rahatlatır ve son aşamadaki gecikmelerin önüne geçer.',
          'Süreç, doğru daireyi seçmek ve onu güvence altına alan bir rezervasyon sözleşmesi imzalamakla başlar. Ardından ödeme gelir; tek seferde ya da geliştiriciyle kararlaştırılan bir taksit planıyla.',
          'Devirden önce yabancı alıcılar bir Türk vergi numarası alır ve lisanslı bir değerleme uzmanı [resmi bir ekspertiz raporu](/property-laws) hazırlar. Rapor, gayrimenkulün piyasa değerini objektif olarak belirler ve tapu devrinden önce zorunlu bir adımdır.',
          'Devir işlemi tapu müdürlüğünde gerçekleşir ve tapu alıcı adına düzenlenir. Alıcı işleme bizzat katılabilir veya vekâletname ile yetkili bir temsilci atayabilir.',
          'Satın alma bedelinin yanı sıra; beyan edilen değer üzerinden yüzde olarak hesaplanan ve genellikle alıcı ile satıcı arasında paylaşılan tapu harcı, ekspertiz raporu ücreti ve tescilden sonra belediyeye ödenen makul bir yıllık emlak vergisi bütçelenmelidir.',
          'Deneyimli bir ekiple çalışmak her adımın zamanında tamamlanmasını sağlar. HADARA Real Estate, alıcılarına ilk ziyaretten tapu müdürlüğüne kadar eşlik ederek devrin doğru ve zamanında yapılmasını sağlar.',
        ],
        image: image('lotus-yasam-street'),
        imageAlt: 'Beylikdüzü’nde zemin katında mağazalar bulunan konut blokları',
        imageCredit: credit.lotus.tr,
        cta: visit(
          'tr',
          'İstanbul’daki projelerimizi keşfedin',
          'Güncel projeler, müsait daireler ve ziyaret talepleri HADARA Real Estate web sitesinde.',
        ),
      },
    },
  },
  {
    slug: 'turkish-citizenship-through-real-estate',
    category: 'investment',
    status: 'published',
    approved: true,
    publishedAt: '2026-09-26',
    company: 'real-estate',
    related: ['marmara-haven-villa', 'beylikduzu-living', 'lotus-koru-2'],
    translations: {
      en: {
        title: 'Turkish citizenship through real estate: how the route works',
        seoTitle: 'Turkish citizenship through real estate',
        description:
          'How buying qualifying property in Türkiye can lead to Turkish citizenship for investors and their families, the steps involved and what to confirm before buying.',
        body: [
          'Türkiye’s [citizenship-by-investment programme](/citizenship) is one of the most accessible routes to a second citizenship. Among its qualifying routes, real estate is the one most international investors choose.',
          'Under the current rules, a foreign national who buys property above the minimum value set by regulation, and undertakes not to sell it for at least three years, may apply for citizenship together with a spouse and children under 18.',
          'The process combines the property purchase, an official valuation report that confirms its value, and a citizenship application submitted to the relevant authorities once the purchase is registered.',
          'The appeal goes beyond the passport. Investors gain a foothold in a large, growing property market, rental income potential and a base in a country that connects Europe, Asia and the Middle East.',
          'Because thresholds and documentation can be updated by the Turkish government, it is important to confirm the latest requirements before committing. HADARA Real Estate’s advisers check the current rules with each investor and help select projects that qualify.',
        ],
        image: '/images/istanbul-bosphorus.jpg',
        imageAlt: 'The Bosphorus and its bridge seen from above Istanbul',
        imageCredit: 'Photo: Kaan Kosemen, Unsplash.',
        cta: {
          title: 'Discuss an investment',
          text: 'Share your plans and our team in Istanbul will get back to you.',
          label: 'Explore investment opportunities',
          href: '/en/inquiries/investment',
        },
      },
      ar: {
        title: 'الجنسية التركية عبر الاستثمار العقاري: كيف يعمل هذا المسار',
        seoTitle: 'الجنسية التركية عبر الاستثمار العقاري',
        description:
          'كيف يمكن لشراء عقار مؤهل في تركيا أن يفتح الطريق إلى الجنسية التركية للمستثمر وعائلته، وما خطوات العملية، وما الذي ينبغي التحقق منه قبل الشراء.',
        body: [
          'يُعد [برنامج الجنسية التركية عبر الاستثمار](/citizenship) من أيسر الطرق للحصول على جنسية ثانية، ومن بين مساراته المؤهلة يبقى العقار الخيار الأكثر إقبالاً لدى المستثمرين الدوليين.',
          'ووفق القواعد الحالية، يحق للأجنبي الذي يشتري عقاراً تتجاوز قيمته الحد الأدنى المحدد في اللوائح، ويتعهد بعدم بيعه لمدة ثلاث سنوات على الأقل، التقدم بطلب الجنسية مع الزوج أو الزوجة والأبناء دون سن الثامنة عشرة.',
          'وتجمع العملية بين شراء العقار، وتقرير تقييم رسمي يؤكد قيمته، وطلب جنسية يُقدَّم إلى الجهات المختصة بعد تسجيل الشراء.',
          'ولا تقتصر الجاذبية على جواز السفر، إذ يحصل المستثمر على موطئ قدم في سوق عقارية كبيرة ونامية، وإمكانية دخل إيجاري، وقاعدة في بلد يربط أوروبا وآسيا والشرق الأوسط.',
          'ولأن الحدود المطلوبة والمستندات قد تُحدَّث بقرارات حكومية، من المهم التحقق من أحدث المتطلبات قبل الالتزام. ويراجع مستشارو حضارة العقارية القواعد السارية مع كل مستثمر، ويساعدونه في اختيار مشاريع مؤهلة.',
        ],
        image: '/images/istanbul-bosphorus.jpg',
        imageAlt: 'مضيق البوسفور وجسره من أعلى إسطنبول',
        imageCredit: 'الصورة: Kaan Kosemen، Unsplash.',
        cta: {
          title: 'ناقش استثمارك معنا',
          text: 'شاركنا خططك وسيتواصل معك فريقنا في إسطنبول.',
          label: 'استكشف فرص الاستثمار',
          href: '/ar/inquiries/investment',
        },
      },
      tr: {
        title: 'Gayrimenkul yatırımıyla Türk vatandaşlığı: süreç nasıl işler?',
        seoTitle: 'Gayrimenkul yatırımıyla Türk vatandaşlığı',
        description:
          'Türkiye’de uygun bir gayrimenkul almanın yatırımcı ve ailesi için vatandaşlığa nasıl kapı açtığı, sürecin adımları ve satın almadan önce kontrol edilecekler.',
        body: [
          'Türkiye’nin [yatırım yoluyla vatandaşlık programı](/citizenship), ikinci bir vatandaşlığa giden en erişilebilir yollardan biridir. Programın uygun yatırım seçenekleri arasında uluslararası yatırımcıların en çok tercih ettiği gayrimenkuldür.',
          'Mevcut kurallara göre, mevzuatta belirlenen asgari değerin üzerinde gayrimenkul satın alan ve bunu en az üç yıl satmamayı taahhüt eden yabancı bir kişi; eşi ve 18 yaşından küçük çocuklarıyla birlikte vatandaşlık başvurusunda bulunabilir.',
          'Süreç; gayrimenkulün satın alınmasını, değeri teyit eden resmi bir ekspertiz raporunu ve satış tescil edildikten sonra ilgili makamlara yapılan vatandaşlık başvurusunu kapsar.',
          'Cazibe pasaportla sınırlı değildir. Yatırımcı büyük ve büyüyen bir gayrimenkul piyasasında yer edinir, kira geliri potansiyeli kazanır ve Avrupa, Asya ile Orta Doğu’yu birbirine bağlayan bir ülkede bir üs elde eder.',
          'Eşikler ve belgeler hükümet kararlarıyla güncellenebildiğinden, taahhütte bulunmadan önce güncel şartları teyit etmek önemlidir. HADARA Real Estate danışmanları her yatırımcıyla yürürlükteki kuralları kontrol eder ve uygun projelerin seçilmesine yardımcı olur.',
        ],
        image: '/images/istanbul-bosphorus.jpg',
        imageAlt: 'İstanbul’un yukarısından Boğaz ve köprüsü',
        imageCredit: 'Fotoğraf: Kaan Kosemen, Unsplash.',
        cta: {
          title: 'Yatırımınızı konuşalım',
          text: 'Planlarınızı paylaşın, İstanbul’daki ekibimiz size dönüş yapsın.',
          label: 'Yatırım fırsatlarını keşfedin',
          href: '/tr/inquiries/investment',
        },
      },
    },
  },
  {
    slug: 'western-istanbul-beylikduzu-buyukcekmece',
    category: 'real-estate',
    status: 'published',
    approved: true,
    publishedAt: '2026-09-26',
    company: 'real-estate',
    related: ['marmara-haven-villa', 'beylikduzu-living', 'lotus-koru-2'],
    translations: {
      en: {
        title: 'Western Istanbul: why Beylikdüzü and Büyükçekmece draw families and investors',
        seoTitle: 'Western Istanbul: Beylikdüzü and Büyükçekmece',
        description:
          'Beylikdüzü and Büyükçekmece on Istanbul’s European side combine the coast, marinas, new infrastructure and modern residential communities. Why they stand out.',
        body: [
          'Istanbul is Türkiye’s largest city and its economic heart, and its growth has increasingly moved west along the European side. In districts such as [Beylikdüzü](/blog/beylikduzu-district-guide) and Büyükçekmece, new infrastructure, shopping centres and residential communities continue to reshape the skyline.',
          'Much of the appeal is the setting. The Sea of Marmara is never far away: West Istanbul Marina and the Beylikdüzü Yaşam Vadisi park are within easy reach in Beylikdüzü, while Büyükçekmece offers a long coastline, beaches and Güzelce Marina.',
          'Connections matter too. The Metrobüs line links the area with the rest of the city, and shopping centres such as MarmaraPark and private hospitals such as Medicana International Istanbul are close by.',
          'The homes on offer have changed as well. Instead of standalone blocks, many new projects are planned communities with landscaped gardens, pools, sports facilities and 24/7 security, while villa enclaves in Beylikdüzü and Büyükçekmece add private gardens and sea-view terraces.',
          'For families, that means space, greenery and the sea within the city. For investors, it means steady demand from residents looking for exactly that, supported by the area’s continuing development.',
          'HADARA Real Estate’s portfolio is concentrated here, from Lotus Koru and Lotus Yaşam in Beylikdüzü to [Marmara Haven Villa](/projects/marmara-haven-villa) in Büyükçekmece.',
        ],
        image: image('western-istanbul-villas'),
        imageAlt: 'Villas with private gardens among trees in Büyükçekmece, western Istanbul',
        imageCredit: credit.lotus.en,
        cta: visit(
          'en',
          'Projects in western Istanbul',
          'See the HADARA Real Estate portfolio in Beylikdüzü, Büyükçekmece and beyond.',
        ),
      },
      ar: {
        title: 'غرب إسطنبول: لماذا تجذب بيليكدوزو وبيوكجكمجة العائلات والمستثمرين',
        seoTitle: 'غرب إسطنبول: بيليكدوزو وبيوكجكمجة',
        description:
          'تجمع بيليكدوزو وبيوكجكمجة على الجانب الأوروبي من إسطنبول بين الساحل والمارينات والبنية التحتية الحديثة والمجمعات السكنية المتكاملة. إليك ما يميزهما.',
        body: [
          'إسطنبول أكبر مدن تركيا وقلبها الاقتصادي، ويتجه نموها بشكل متزايد نحو الغرب على الجانب الأوروبي، حيث تعيد البنية التحتية الجديدة ومراكز التسوق والمجمعات السكنية رسم ملامح مناطق مثل [بيليكدوزو](/blog/beylikduzu-district-guide) وبيوكجكمجة.',
          'ويكمن جزء كبير من الجاذبية في الموقع، فبحر مرمرة قريب دائماً: مارينا غرب إسطنبول ومنتزه وادي الحياة في متناول سكان بيليكدوزو، بينما تقدم بيوكجكمجة ساحلاً طويلاً وشواطئ ومارينا غوزلجه.',
          'وللمواصلات أهميتها أيضاً، إذ يربط خط المتروبوس المنطقة ببقية المدينة، وتقع بالقرب منها مراكز تسوق مثل مرمرة بارك ومستشفيات خاصة مثل مستشفى ميديكانا الدولي.',
          'كما تغيّر شكل المساكن المعروضة، فبدلاً من المباني المنفردة، باتت مشاريع كثيرة مجمعات مخططة بحدائق منسّقة ومسابح ومرافق رياضية وحراسة على مدار الساعة، فيما تضيف مجمعات الفلل في بيليكدوزو وبيوكجكمجة حدائق خاصة وتراسات مطلة على البحر.',
          'بالنسبة للعائلات، يعني ذلك المساحة والخضرة والبحر داخل المدينة، وبالنسبة للمستثمرين طلباً مستمراً من سكان يبحثون عن ذلك تحديداً، يدعمه التطور المتواصل للمنطقة.',
          'وتتركز محفظة حضارة العقارية في هذا الجزء من إسطنبول، من لوتس كورو ولوتس ياشام في بيليكدوزو إلى [فيلا مرمرة هيفن](/projects/marmara-haven-villa) في بيوكجكمجة.',
        ],
        image: image('western-istanbul-villas'),
        imageAlt: 'فلل بحدائق خاصة بين الأشجار في بيوكجكمجة غرب إسطنبول',
        imageCredit: credit.lotus.ar,
        cta: visit(
          'ar',
          'مشاريعنا في غرب إسطنبول',
          'تعرّف على محفظة حضارة العقارية في بيليكدوزو وبيوكجكمجة وما حولهما.',
        ),
      },
      tr: {
        title: 'Batı İstanbul: Beylikdüzü ve Büyükçekmece neden aileleri ve yatırımcıları çekiyor?',
        seoTitle: 'Batı İstanbul: Beylikdüzü ve Büyükçekmece',
        description:
          'İstanbul’un Avrupa yakasındaki Beylikdüzü ve Büyükçekmece; sahili, marinaları, yeni altyapısı ve modern konut projeleriyle öne çıkıyor. İşte bunun nedenleri.',
        body: [
          'İstanbul, Türkiye’nin en büyük şehri ve ekonomik kalbidir; büyümesi giderek Avrupa yakasında batıya doğru kayıyor. [Beylikdüzü](/blog/beylikduzu-district-guide) ve Büyükçekmece gibi ilçelerde yeni altyapı, alışveriş merkezleri ve konut projeleri silueti yeniden şekillendiriyor.',
          'Cazibenin önemli bir kısmı konumdan geliyor. Marmara Denizi hep yakında: Batı İstanbul Marina ve Beylikdüzü Yaşam Vadisi, Beylikdüzü sakinlerinin kolayca ulaşabileceği mesafede; Büyükçekmece ise uzun bir sahil şeridi, plajlar ve Güzelce Marina sunuyor.',
          'Ulaşım da önemli. Metrobüs hattı bölgeyi şehrin geri kalanına bağlıyor; MarmaraPark gibi alışveriş merkezleri ve Medicana International İstanbul gibi özel hastaneler yakında bulunuyor.',
          'Sunulan konutlar da değişti. Tek başına bloklar yerine birçok yeni proje; peyzajlı bahçeleri, havuzları, spor alanları ve 7/24 güvenliğiyle planlı yaşam alanları olarak tasarlanıyor. Beylikdüzü ve Büyükçekmece’deki villa projeleri ise özel bahçeler ve deniz manzaralı teraslar ekliyor.',
          'Aileler için bu; şehrin içinde alan, yeşil ve deniz demek. Yatırımcılar için ise tam da bunu arayan sakinlerden gelen ve bölgenin süregelen gelişimiyle desteklenen istikrarlı bir talep.',
          'HADARA Real Estate’in portföyü de bu bölgede yoğunlaşıyor: Beylikdüzü’ndeki Lotus Koru ve Lotus Yaşam’dan Büyükçekmece’deki [Marmara Haven Villa](/projects/marmara-haven-villa)’ya.',
        ],
        image: image('western-istanbul-villas'),
        imageAlt: 'Batı İstanbul’da, Büyükçekmece’de ağaçlar arasında özel bahçeli villalar',
        imageCredit: credit.lotus.tr,
        cta: visit(
          'tr',
          'Batı İstanbul’daki projelerimiz',
          'HADARA Real Estate’in Beylikdüzü, Büyükçekmece ve çevresindeki portföyünü keşfedin.',
        ),
      },
    },
  },
  {
    slug: 'what-homebuyers-expect-today',
    category: 'real-estate',
    status: 'published',
    approved: true,
    publishedAt: '2026-09-26',
    company: 'real-estate',
    related: ['beylikduzu-living', 'diamond-marin', 'marmara-haven-villa'],
    translations: {
      en: {
        title: 'What homebuyers around the world expect from a new home today',
        seoTitle: 'What homebuyers expect from a new home today',
        description:
          'From build quality and energy efficiency to amenities, security and flexible space, homebuyers’ priorities are shifting worldwide, and Istanbul is no exception.',
        body: [
          'Across major cities, the questions buyers ask about a new home have changed. Location and price still come first, but the conversation quickly moves to how a home is built, how it performs and how it supports daily life.',
          'Build quality has become a headline criterion. Buyers look closely at materials, insulation and the reputation of the developer behind a project, knowing that these decide how a home ages and how it holds its value.',
          'Energy efficiency follows close behind. Heat and sound insulation, efficient heating and cooling, and smart home systems lower running costs and add comfort, and buyers increasingly compare them project by project.',
          'Shared amenities now shape the choice of a home as much as the apartment itself. Landscaped gardens, fitness centres, pools, children’s play areas, walking tracks, covered parking and round-the-clock security turn a building into a community.',
          'Space is used differently, too. Many buyers want room to work from home, generous balconies and terraces, and storage such as dressing and laundry rooms.',
          'These priorities are shaping new projects in Istanbul as well, and they guide the developments HADARA Real Estate presents to its buyers, from family residences to villas with private gardens.',
        ],
        image: image('lotus-manzara-living-room'),
        imageAlt: 'Open-plan living room in a contemporary villa',
        imageCredit: credit.lotus.en,
        cta: visit(
          'en',
          'Discover our projects',
          'Current projects and available homes are on the HADARA Real Estate website.',
        ),
      },
      ar: {
        title: 'ما الذي يتوقعه مشترو المنازل حول العالم من المسكن الجديد اليوم',
        seoTitle: 'ما يتوقعه المشترون من المسكن الجديد اليوم',
        description:
          'من جودة البناء وكفاءة الطاقة إلى المرافق والأمان والمساحات المرنة، تتغير أولويات مشتري المنازل حول العالم، وإسطنبول ليست استثناءً من هذا التحول.',
        body: [
          'في المدن الكبرى حول العالم، تغيّرت الأسئلة التي يطرحها المشترون عن المسكن الجديد. ما زال الموقع والسعر في المقدمة، لكن الحديث ينتقل سريعاً إلى طريقة بناء المسكن وأدائه وكيف يخدم الحياة اليومية.',
          'أصبحت جودة البناء معياراً رئيسياً، إذ يدقق المشترون في المواد والعزل وسمعة المطوّر، لأنها تحدد كيف يصمد المسكن مع الزمن وكيف يحافظ على قيمته.',
          'وتليها كفاءة الطاقة، فالعزل الحراري والصوتي وأنظمة التدفئة والتبريد الفعالة وأنظمة المنزل الذكي تخفض تكاليف التشغيل وتزيد الراحة، ويقارنها المشترون بشكل متزايد بين مشروع وآخر.',
          'وباتت المرافق المشتركة تؤثر في اختيار المسكن بقدر الشقة نفسها، فالحدائق المنسّقة والصالات الرياضية والمسابح ومناطق لعب الأطفال ومسارات المشي والمواقف المغطاة والحراسة على مدار الساعة تحوّل المبنى إلى مجتمع متكامل.',
          'كما تُستخدم المساحات بطريقة مختلفة، فكثير من المشترين يريدون مكاناً للعمل من المنزل، وشرفات وتراسات واسعة، ومساحات تخزين مثل غرف الملابس والغسيل.',
          'وتنعكس هذه الأولويات على المشاريع الجديدة في إسطنبول أيضاً، وتوجّه المشاريع التي تقدمها حضارة العقارية لمشتريها، من المساكن العائلية إلى الفلل ذات الحدائق الخاصة.',
        ],
        image: image('lotus-manzara-living-room'),
        imageAlt: 'غرفة معيشة مفتوحة في فيلا عصرية',
        imageCredit: credit.lotus.ar,
        cta: visit(
          'ar',
          'اكتشف مشاريعنا',
          'المشاريع الحالية والوحدات المتاحة على موقع حضارة العقارية.',
        ),
      },
      tr: {
        title: 'Dünyada ev alıcıları bugün yeni bir evden ne bekliyor?',
        seoTitle: 'Ev alıcıları bugün yeni bir evden ne bekliyor?',
        description:
          'Yapı kalitesi ve enerji verimliliğinden sosyal olanaklara, güvenliğe ve esnek alanlara kadar alıcıların öncelikleri dünyada değişiyor; İstanbul da istisna değil.',
        body: [
          'Dünyanın büyük şehirlerinde alıcıların yeni bir ev hakkında sorduğu sorular değişti. Konum ve fiyat hâlâ ilk sırada, ancak konuşma hızla evin nasıl inşa edildiğine, nasıl performans gösterdiğine ve günlük yaşamı nasıl desteklediğine geçiyor.',
          'Yapı kalitesi başlıca kriterlerden biri hâline geldi. Alıcılar malzemeleri, yalıtımı ve projenin arkasındaki geliştiricinin itibarını yakından inceliyor; çünkü bunlar evin zamanla nasıl yaşlanacağını ve değerini nasıl koruyacağını belirliyor.',
          'Enerji verimliliği hemen ardından geliyor. Isı ve ses yalıtımı, verimli ısıtma ve soğutma ile akıllı ev sistemleri işletme maliyetlerini düşürüyor ve konforu artırıyor; alıcılar bunları giderek daha fazla proje proje karşılaştırıyor.',
          'Ortak olanaklar artık ev seçiminde dairenin kendisi kadar belirleyici. Peyzajlı bahçeler, fitness merkezleri, havuzlar, çocuk oyun alanları, yürüyüş parkurları, kapalı otopark ve 7/24 güvenlik bir binayı bir yaşam alanına dönüştürüyor.',
          'Alanlar da farklı kullanılıyor. Pek çok alıcı evden çalışmak için yer, geniş balkon ve teraslar, giyinme ve çamaşır odası gibi depolama alanları istiyor.',
          'Bu öncelikler İstanbul’daki yeni projeleri de şekillendiriyor ve HADARA Real Estate’in alıcılarına sunduğu projelere, aile konutlarından özel bahçeli villalara kadar yön veriyor.',
        ],
        image: image('lotus-manzara-living-room'),
        imageAlt: 'Çağdaş bir villada açık plan oturma odası',
        imageCredit: credit.lotus.tr,
        cta: visit(
          'tr',
          'Projelerimizi keşfedin',
          'Güncel projeler ve müsait konutlar HADARA Real Estate web sitesinde.',
        ),
      },
    },
  },
  {
    slug: 'off-plan-or-ready-property',
    category: 'investment',
    status: 'published',
    approved: true,
    publishedAt: '2026-09-26',
    company: 'real-estate',
    related: ['beylikduzu-living', 'diamond-marin', 'lotus-koru-2'],
    translations: {
      en: {
        title: 'Off-plan or ready to move in? How to judge a new residential project',
        seoTitle: 'Off-plan or ready property: what to check',
        description:
          'Buying off-plan can offer better prices and payment plans, while a ready home removes delivery risk. Here is what to check before choosing a new residential project.',
        body: [
          'Many of the most attractive new homes are sold before they are finished. Buying off-plan often means a better entry price, a wider choice of units and [payments spread over the construction period](/blog/payment-plans-explained), while a completed home offers certainty from day one.',
          'The first thing to judge is the developer. Completed projects, delivery record and construction quality say more than any brochure, and visiting a finished development is the best way to see them.',
          'Next comes the paperwork. In Türkiye, check that the project has its building permit and [ask which title deed you will receive](/blog/title-deed-check-before-buying): units under construction can be registered with a construction servitude (kat irtifakı), which becomes full condominium ownership (kat mülkiyeti) once the building is completed and receives its occupancy permit.',
          'Read the sales contract carefully. The delivery date, specifications, what happens in case of delay and the payment schedule should all be written down, not only promised.',
          'A ready home, on the other hand, lets you see exactly what you are buying, move in or rent it out at once and avoid construction risk, usually at a higher price and with shorter payment terms.',
          'Neither choice suits everyone. HADARA Real Estate presents both new launches and completed projects, and helps buyers weigh timing, budget and goals before they decide.',
        ],
        image: image('cadde-ispartakule-tower'),
        imageAlt: 'New residential tower beside a landscaped park in western Istanbul',
        imageCredit: credit.mh.en,
        cta: visit(
          'en',
          'Compare new launches and completed homes',
          'Browse current projects on the HADARA Real Estate website.',
        ),
      },
      ar: {
        title: 'على المخطط أم جاهز للسكن؟ كيف تقيّم مشروعاً سكنياً جديداً',
        seoTitle: 'العقار على المخطط أم الجاهز: ما الذي تتحقق منه',
        description:
          'قد يمنح الشراء على المخطط سعراً أفضل وخطط دفع مريحة، بينما يزيل المسكن الجاهز مخاطر التسليم. إليك ما ينبغي التحقق منه قبل اختيار مشروع سكني جديد.',
        body: [
          'يُباع كثير من أجمل المساكن الجديدة قبل اكتمالها، فالشراء على المخطط يعني غالباً سعر دخول أفضل وخيارات أوسع من الوحدات و[دفعات موزعة على فترة البناء](/blog/payment-plans-explained)، بينما يمنح المسكن المكتمل يقيناً منذ اليوم الأول.',
          'أول ما ينبغي تقييمه هو المطوّر، فالمشاريع المنجزة وسجل التسليم وجودة البناء تقول أكثر من أي كتيّب، وزيارة مشروع مكتمل هي أفضل طريقة لرؤيتها.',
          'ثم تأتي الأوراق. في تركيا، تأكد من حصول المشروع على رخصة البناء، و[اسأل عن نوع سند الملكية الذي ستحصل عليه](/blog/title-deed-check-before-buying): يمكن تسجيل الوحدات قيد الإنشاء بسند ارتفاق طابقي (kat irtifakı)، يتحول إلى ملكية طابقية كاملة (kat mülkiyeti) بعد اكتمال المبنى وحصوله على رخصة السكن.',
          'واقرأ عقد البيع بعناية، فموعد التسليم والمواصفات وما يحدث في حال التأخير وجدول الدفع ينبغي أن تُكتب جميعها، لا أن يُكتفى بالوعد بها.',
          'أما المسكن الجاهز فيتيح لك رؤية ما تشتريه تماماً، والسكن فيه أو تأجيره فوراً، وتجنّب مخاطر البناء، لكن غالباً بسعر أعلى وفترات دفع أقصر.',
          'لا يوجد خيار يناسب الجميع، إذ تقدم حضارة العقارية مشاريع جديدة وأخرى مكتملة، وتساعد المشترين على الموازنة بين التوقيت والميزانية والأهداف قبل اتخاذ القرار.',
        ],
        image: image('cadde-ispartakule-tower'),
        imageAlt: 'برج سكني جديد بجوار حديقة منسّقة في غرب إسطنبول',
        imageCredit: credit.mh.ar,
        cta: visit(
          'ar',
          'قارن بين المشاريع الجديدة والمكتملة',
          'تصفّح المشاريع الحالية على موقع حضارة العقارية.',
        ),
      },
      tr: {
        title: 'Projeden mi, hazır konut mu? Yeni bir konut projesi nasıl değerlendirilir?',
        seoTitle: 'Projeden mi, hazır konut mu? Nelere bakılmalı',
        description:
          'Projeden almak daha iyi fiyat ve ödeme planı sunabilir, hazır konut ise teslim riskini kaldırır. Yeni bir konut projesi seçmeden önce kontrol edilecekler.',
        body: [
          'En cazip yeni konutların birçoğu tamamlanmadan satılır. Projeden satın almak çoğu zaman daha iyi bir giriş fiyatı, daha geniş daire seçeneği ve [inşaat süresine yayılan ödemeler](/blog/payment-plans-explained) anlamına gelir; tamamlanmış bir ev ise ilk günden kesinlik sunar.',
          'Değerlendirilecek ilk konu geliştiricidir. Tamamlanan projeler, teslim geçmişi ve yapı kalitesi her broşürden daha fazlasını anlatır; bunları görmenin en iyi yolu bitmiş bir projeyi ziyaret etmektir.',
          'Ardından belgeler gelir. Türkiye’de projenin yapı ruhsatı olduğunu kontrol edin ve [hangi tür tapu alacağınızı sorun](/blog/title-deed-check-before-buying): inşaat hâlindeki bağımsız bölümler kat irtifakı ile tescil edilebilir; bina tamamlanıp iskân aldığında bu, kat mülkiyetine dönüşür.',
          'Satış sözleşmesini dikkatle okuyun. Teslim tarihi, teknik özellikler, gecikme hâlinde ne olacağı ve ödeme takvimi yalnızca vaat edilmemeli, yazılı olmalıdır.',
          'Hazır konut ise ne satın aldığınızı tam olarak görmenizi, hemen taşınmanızı veya kiraya vermenizi ve inşaat riskinden kaçınmanızı sağlar; genellikle daha yüksek bir fiyat ve daha kısa ödeme vadeleriyle.',
          'Herkese uyan tek bir seçenek yok. HADARA Real Estate hem yeni projeler hem de tamamlanmış projeler sunar ve alıcıların karar vermeden önce zamanlama, bütçe ve hedeflerini tartmasına yardımcı olur.',
        ],
        image: image('cadde-ispartakule-tower'),
        imageAlt: 'Batı İstanbul’da peyzajlı bir parkın yanında yeni bir konut kulesi',
        imageCredit: credit.mh.tr,
        cta: visit(
          'tr',
          'Yeni ve tamamlanmış projeleri karşılaştırın',
          'Güncel projelere HADARA Real Estate web sitesinden göz atın.',
        ),
      },
    },
  },
  {
    // Project facts from the İkinci BYHADARA real estate site (projects.ts and i18n "projectsData",
    // "lotus-koru-1" and "lotus-koru-2"). Two separate projects by Lotus Yapı Proje; HADARA Real
    // Estate is their marketing partner, never their developer. Searchers look for both names.
    slug: 'lotus-koru-1-and-2-beylikduzu',
    category: 'real-estate',
    status: 'published',
    approved: true,
    publishedAt: '2026-10-22',
    company: 'real-estate',
    related: ['lotus-koru-2', 'beylikduzu-living', 'diamond-marin'],
    translations: {
      en: {
        title: 'Lotus Koru 1 and Lotus Koru 2: two completed communities in Beylikdüzü',
        seoTitle: 'Lotus Koru 2 and Koru 1, Beylikdüzü Istanbul',
        description:
          'Lotus Koru 2 in Beylikdüzü: 204 homes ready to move in, with apartments available. Lotus Koru 1 next to it, 144 homes, is sold out. Both by Lotus Yapı Proje.',
        body: [
          'Lotus Koru 1 and Lotus Koru 2 are two separate residential communities developed by Lotus Yapı Proje in [Beylikdüzü](/blog/beylikduzu-district-guide), on the western side of Istanbul. Both are complete, and HADARA Real Estate, a BYHADARA Group company, is their marketing partner.',
          'Lotus Koru 1 was built between January 2022 and May 2024 on 10,500 m² of land, 6,500 m² of it landscaped, with a 7,000 m² municipal park in front of the project. Its 10 blocks of five floors hold 144 apartments and 27 shops in around 33,000 m² of construction. The community is fully sold.',
          'Lotus Koru 2 followed between 2023 and 2025 on a 15,005 m² plot, with 10,500 m² of landscaped green space and a 7,000 m² public park directly in front. Its 13 blocks of five floors hold 204 apartments in about 40,000 m² of construction, and its central Beylikdüzü location gives easy access to the rest of Istanbul.',
          'Residents of both communities share services that include separate swimming pools for men and women, a fitness centre, indoor parking, 24/7 security with camera surveillance and a backup generator.',
          'For buyers the difference is simple: Lotus Koru 1 is sold out, while Lotus Koru 2 is ready to move in, with apartments still available. Buyers abroad can start with a private video tour by HADARA Real Estate before visiting Istanbul.',
        ],
        image: '/images/real-estate/lotus-koru-2.jpg',
        imageAlt: 'Landscaped walkways and gardens between the residential blocks of Lotus Koru 2',
        imageCredit: credit.lotus.en,
        facts: [
          ['144', 'Apartments in Lotus\u00a0Koru\u00a01, sold out'],
          ['204', 'Apartments in Lotus\u00a0Koru\u00a02'],
          ['5 floors', 'Low-rise blocks in both'],
        ],
        gallery: [
          {
            src: image('lotus-koru-1-sports-court'),
            alt: 'Sports court, pool and walking path at Lotus Koru 1',
          },
          { src: image('lotus-koru-2-aerial'), alt: 'Aerial view of the Lotus Koru 2 blocks' },
        ],
        cta: {
          title: 'Discover Lotus Koru 2',
          text: 'Available apartments and viewing requests are on the HADARA Real Estate website.',
          label: 'View the project',
          href: lotusKoru2Page(false),
        },
      },
      ar: {
        title: 'لوتس كورو 1 ولوتس كورو 2: مجمّعان سكنيان مكتملان في بيليكدوزو',
        seoTitle: 'لوتس كورو 2 وكورو 1 في بيليكدوزو',
        description:
          'لوتس كورو 2 في بيليكدوزو: 204 شقق جاهزة للسكن وفيها وحدات متاحة، وبجواره لوتس كورو 1 بـ144 شقة بيعت بالكامل. المشروعان من تطوير لوتس يابي بروجي.',
        body: [
          'لوتس كورو 1 ولوتس كورو 2 (Lotus Koru) مجمّعان سكنيان منفصلان من تطوير شركة لوتس يابي بروجي في [بيليكدوزو](/blog/beylikduzu-district-guide)، على الجانب الغربي من إسطنبول. اكتمل إنشاء المشروعين، وحضارة العقارية، إحدى شركات مجموعة باي حضارة، هي شريكهما التسويقي.',
          'شُيّد لوتس كورو 1 بين يناير 2022 ومايو 2024 على أرض مساحتها 10,500 م²، منها 6,500 م² مساحات خضراء منسّقة، وأمامه حديقة بلدية بمساحة 7,000 م². ويضم 10 مبانٍ من خمسة طوابق فيها 144 شقة و27 محلاً تجارياً، بمساحة بناء تبلغ نحو 33,000 م². وقد بيعت جميع وحداته.',
          'وتلاه لوتس كورو 2، الذي شُيّد بين عامي 2023 و2025 على قطعة أرض مساحتها 15,005 م²، فيها 10,500 م² من المساحات الخضراء المنسّقة، وأمامه مباشرة حديقة عامة بمساحة 7,000 م². ويضم 13 مبنى من خمسة طوابق فيها 204 شقق، بمساحة بناء تبلغ نحو 40,000 م²، ويتيح موقعه المركزي في بيليكدوزو سهولة الوصول إلى بقية إسطنبول.',
          'ويتشارك سكان المجمّعين خدمات تشمل مسابح منفصلة للرجال والنساء، وصالة رياضية، ومرآباً مغلقاً، وحراسة على مدار الساعة مع كاميرات مراقبة، ومولداً احتياطياً.',
          'والفرق بالنسبة للمشتري واضح: لوتس كورو 1 بيع بالكامل، أما لوتس كورو 2 فجاهز للسكن ولا تزال فيه شقق متاحة. ويمكن للمشترين من خارج تركيا البدء بجولة فيديو خاصة مع حضارة العقارية قبل زيارة إسطنبول.',
        ],
        image: '/images/real-estate/lotus-koru-2.jpg',
        imageAlt: 'ممرات وحدائق منسّقة بين المباني السكنية في لوتس كورو 2',
        imageCredit: credit.lotus.ar,
        facts: [
          ['144', 'شقة في لوتس\u00a0كورو\u00a01، بيعت بالكامل'],
          ['204', 'شقق في لوتس\u00a0كورو\u00a02'],
          ['5 طوابق', 'مبانٍ منخفضة في المشروعين'],
        ],
        gallery: [
          {
            src: image('lotus-koru-1-sports-court'),
            alt: 'ملعب رياضي ومسبح وممر مشي في لوتس كورو 1',
          },
          { src: image('lotus-koru-2-aerial'), alt: 'منظر جوي لمباني لوتس كورو 2' },
        ],
        cta: {
          title: 'اكتشف لوتس كورو 2',
          text: 'الشقق المتاحة وطلبات المعاينة على موقع حضارة العقارية.',
          label: 'عرض المشروع',
          href: lotusKoru2Page(true),
        },
      },
      tr: {
        title: 'Lotus Koru 1 ve Lotus Koru 2: Beylikdüzü’nde tamamlanan iki yaşam alanı',
        seoTitle: 'Lotus Koru 2 ve Koru 1: Beylikdüzü daireleri',
        description:
          'Lotus Koru 2, Beylikdüzü’nde taşınmaya hazır 204 daire; satılık daireleri var. Yanındaki Lotus Koru 1’in 144 dairesi satıldı. İkisi de Lotus Yapı Proje’nin projesi.',
        body: [
          'Lotus Koru 1 ve Lotus Koru 2, Lotus Yapı Proje’nin İstanbul’un batı yakasında, [Beylikdüzü](/blog/beylikduzu-district-guide)’nde geliştirdiği iki ayrı konut projesidir. Her ikisi de tamamlandı; BYHADARA Group şirketlerinden HADARA Real Estate projelerin pazarlama ortağıdır.',
          'Lotus Koru 1, Ocak 2022 ile Mayıs 2024 arasında, 6.500 m²’si peyzaj alanı olan 10.500 m² arsa üzerinde inşa edildi; projenin önünde 7.000 m² belediye parkı bulunuyor. Beş katlı 10 blokta 144 daire ve 27 dükkân yer alıyor, toplam inşaat alanı yaklaşık 33.000 m². Projenin tüm daireleri satıldı.',
          'Lotus Koru 2, 2023–2025 yılları arasında 15.005 m² arsa üzerinde yükseldi; 10.500 m² peyzajlı yeşil alanı ve hemen önünde 7.000 m² kamu parkı var. Beş katlı 13 blokta 204 daire bulunuyor, toplam inşaat alanı yaklaşık 40.000 m². Beylikdüzü’nün merkezindeki konumu İstanbul’un her yerine kolay ulaşım sağlıyor.',
          'İki projenin sakinleri; kadınlar ve erkekler için ayrı yüzme havuzları, fitness merkezi, kapalı otopark, kamera sistemiyle desteklenen 7/24 güvenlik ve yedek jeneratör gibi ortak hizmetlerden yararlanıyor.',
          'Alıcılar için fark açık: Lotus Koru 1’in satışı tamamlandı, Lotus Koru 2 ise taşınmaya hazır ve satılık daireleri bulunuyor. Yurt dışındaki alıcılar, İstanbul’a gelmeden önce HADARA Real Estate ile özel bir video turla başlayabilir.',
        ],
        image: '/images/real-estate/lotus-koru-2.jpg',
        imageAlt: 'Lotus Koru 2 konut blokları arasındaki peyzajlı yürüyüş yolları ve bahçeler',
        imageCredit: credit.lotus.tr,
        facts: [
          ['144', 'Lotus\u00a0Koru\u00a01’de daire, satışı tamamlandı'],
          ['204', 'Lotus\u00a0Koru\u00a02’de daire'],
          ['5 kat', 'İki projede de az katlı bloklar'],
        ],
        gallery: [
          {
            src: image('lotus-koru-1-sports-court'),
            alt: 'Lotus Koru 1’de spor sahası, havuz ve yürüyüş yolu',
          },
          { src: image('lotus-koru-2-aerial'), alt: 'Lotus Koru 2 bloklarının havadan görünümü' },
        ],
        cta: {
          title: 'Lotus Koru 2’yi keşfedin',
          text: 'Satılık daireler ve ziyaret talepleri HADARA Real Estate web sitesinde.',
          label: 'Projeyi görüntüleyin',
          href: lotusKoru2Page(false),
        },
      },
    },
  },
  {
    slug: 'marmara-haven-villa-buyukcekmece',
    category: 'real-estate',
    status: 'published',
    approved: true,
    publishedAt: '2026-11-23',
    company: 'real-estate',
    related: ['marmara-haven-villa', 'lotus-yali', 'lotus-manzara-guzelce'],
    translations: {
      en: {
        title: 'Marmara Haven Villa: a private residence above the sea in Büyükçekmece',
        seoTitle: 'Marmara Haven Villa in Büyükçekmece, Istanbul',
        description:
          'Marmara Haven Villa, HADARA Real Estate’s own development in Büyükçekmece: 576.63 m² over four levels, a private pool, five bedrooms and Marmara Sea views.',
        body: [
          '[Marmara Haven Villa](/projects/marmara-haven-villa) is a private residence in Büyükçekmece, on the western shore of Istanbul, and the one project that HADARA Real Estate, a BYHADARA Group company, has developed itself. Set on a 637 m² plot, it offers 576.63 m² of gross living space over four levels, complete privacy, a private pool and panoramic views of the Sea of Marmara. Built between 2024 and 2026, the villa is complete and ready to move in.',
          'Because the villa is its own development, HADARA Real Estate is both the developer and the buyer’s single point of contact, from the first conversation to the handover of the keys. The company describes the house simply: a private sanctuary with panoramic views of the Marmara Sea.',
          '## A home arranged around the sea',
          'The ground floor opens through a main entrance with a marble floor and a storage room onto a 53 m² living room and a 24.70 m² kitchen. Both lead out to a 29.50 m² garden terrace and a 26 m² private swimming pool, so daily life moves easily between the house and the garden.',
          'The first floor holds four bedrooms and four bathrooms, a dressing room for the master suite, three balconies and a laundry room. Above it, the rooftop level adds a fifth bedroom with its own bathroom, a 34.88 m² living room with kitchen and a 24.49 m² roof terrace with open views over the Sea of Marmara: a second living space for quiet evenings and for receiving guests.',
          'The basement adapts to the owner’s way of life. It can be divided into rooms or a studio, or fitted out as a home cinema or gym, and it includes two spacious storage rooms, water and rainwater tanks and a bathroom. In all, the villa has five bedrooms and seven bathrooms.',
          '## Comfort built into the house',
          'An elevator serves every floor, and an integrated smart-home system controls lighting, heating and security from a phone. Underfloor heating, a modern high-efficiency fireplace and a private water well 220 metres deep complete the comfort. The villa was built with premium materials and luxury finishes, to the 2018 Turkish Earthquake Code, with a soil survey report and certificates.',
          '## Documents and location',
          'The villa has an independent title deed (müstakil tapu), a building permit issued by Büyükçekmece Municipality and its occupancy permit (iskan). It carries no encumbrance, a warranty is provided, the area is open to foreign residents’ registration, and the property may be eligible for [Turkish citizenship](/citizenship) under the programme’s conditions. The Marmara swimming coast is five minutes away, the E-5 highway three minutes and the E-80 (TEM) seven, while Istanbul Airport is about 37 minutes by road, First Avenue Mall 18 minutes and Mall of Istanbul 40.',
          'The project page on the HADARA Real Estate website presents the villa’s photographs, floor plans and a video tour that shows its spaces, its finishes and its view over the sea. Buyers abroad can begin with a private video tour with an advisor, then arrange a viewing in Istanbul, directly with the team that built the villa.',
        ],
        image: image('marmara-haven-villa-aerial'),
        imageAlt: 'Marmara Haven Villa seen from the air, with its private pool and timber terrace',
        imageCredit: credit.hadara.en,
        facts: [
          ['576.63 m²', 'Gross living space over four levels'],
          ['5 bedrooms', 'And seven bathrooms, with a master suite'],
          ['26 m²', 'Private pool beside a garden terrace'],
        ],
        gallery: [
          {
            src: image('marmara-haven-villa-living-room'),
            alt: 'Living room of Marmara Haven Villa opening onto the terrace, with the sea beyond',
          },
          {
            src: image('marmara-haven-villa-balcony-pool'),
            alt: 'The private pool and the Sea of Marmara seen from a balcony of the villa',
          },
        ],
        cta: {
          title: 'Discover Marmara Haven Villa',
          text: 'Photographs, floor plans, the video tour and viewing requests are on the HADARA Real Estate website.',
          label: 'View the project',
          href: marmaraHavenPage(false),
        },
      },
      ar: {
        title: 'فيلا مرمرة هيفن: مسكن خاص يطل على البحر في بيوكجكمجة',
        seoTitle: 'فيلا مرمرة هيفن في بيوكجكمجة بإسطنبول',
        description:
          'فيلا مرمرة هيفن من تطوير حضارة العقارية في بيوكجكمجة: 576.63 م² على أربعة طوابق، ومسبح خاص، وخمس غرف نوم، وإطلالة بانورامية على بحر مرمرة.',
        body: [
          '[فيلا مرمرة هيفن](/projects/marmara-haven-villa) (Marmara Haven Villa) مسكن خاص في بيوكجكمجة على الساحل الغربي لإسطنبول، وهي المشروع الوحيد الذي طوّرته حضارة العقارية، إحدى شركات مجموعة باي حضارة، بنفسها. تقوم الفيلا على أرض مساحتها 637 م²، بمساحة معيشة إجمالية تبلغ 576.63 م² موزّعة على أربعة طوابق، مع خصوصية كاملة ومسبح خاص وإطلالة بانورامية على بحر مرمرة. شُيّدت بين عامي 2024 و2026، واكتمل إنشاؤها وأصبحت جاهزة للسكن.',
          'ولأن الفيلا من تطويرها، فإن حضارة العقارية هي المطوّر وجهة التواصل الوحيدة للمشتري في آنٍ معاً، من أول حديث حتى تسليم المفاتيح. وتصف الشركة الفيلا بعبارة واحدة: ملاذ خاص بإطلالة بانورامية على بحر مرمرة.',
          '## منزل يتمحور حول البحر',
          'يستقبلك الطابق الأرضي بمدخل رئيسي بأرضية من الرخام ومخزن، وصالون بمساحة 53 م² ومطبخ بمساحة 24.70 م²، ينفتحان على تراس أرضي بمساحة 29.50 م² ومسبح خاص بمساحة 26 م²، فتنساب الحياة اليومية بين البيت والحديقة.',
          'ويضم الطابق الأول أربع غرف نوم وأربعة حمّامات، وغرفة ملابس للجناح الرئيسي، وثلاث شرفات وغرفة غسيل. وفوقه يضيف طابق السطح غرفة نوم خامسة بحمّامها، وصالوناً مع مطبخ بمساحة 34.88 م²، وتراس سطح بمساحة 24.49 م² بإطلالة مفتوحة على بحر مرمرة: مساحة معيشة ثانية للأمسيات الهادئة واستقبال الضيوف.',
          'ويتكيّف الطابق السفلي مع أسلوب حياة المالك؛ إذ يمكن تقسيمه إلى غرف أو استوديو، أو تخصيصه كغرفة سينما أو صالة رياضية، وهو يضم مستودعين واسعين وخزانات مياه ومياه أمطار وحمّاماً. وفي المجمل، تضم الفيلا خمس غرف نوم وسبعة حمّامات.',
          '## راحة مدمجة في تصميم المنزل',
          'يخدم مصعد جميع الطوابق، ويتيح نظام المنزل الذكي المتكامل التحكم بالإضاءة والتدفئة والأمن عبر الهاتف. وتكتمل الراحة بالتدفئة الأرضية ومدفأة حديثة عالية الكفاءة وبئر مياه خاص بعمق 220 متراً. وقد شُيّدت الفيلا بمواد عالية الجودة وتشطيبات فاخرة، وفق لائحة الزلازل التركية لعام 2018، مع تقرير فحص التربة والشهادات اللازمة.',
          '## الوثائق والموقع',
          'تتمتع الفيلا بسند ملكية مستقل (Müstakil Tapu)، ورخصة بناء صادرة عن بلدية بيوكجكمجة، وإذن الإشغال (إسكان). ولا يترتب عليها أي رهن أو قيد، وتتوفر لها ضمانة، والحي مفتوح لتسجيل إقامة الأجانب، وقد تكون مؤهلة للحصول على [الجنسية التركية](/citizenship) وفق شروط البرنامج. ويقع ساحل السباحة على بحر مرمرة على بُعد خمس دقائق، وطريق E-5 السريع على بُعد ثلاث دقائق، وطريق E-80 (TEM) على بُعد سبع دقائق، فيما يبعد مطار إسطنبول نحو 37 دقيقة بالسيارة، وفيرست أفينيو مول 18 دقيقة، ومول أوف إسطنبول 40 دقيقة.',
          'تعرض صفحة المشروع على موقع حضارة العقارية صور الفيلا ومخططاتها وجولة فيديو تعرض مساحاتها وتشطيباتها وإطلالتها على البحر. ويمكن للمشترين من خارج تركيا البدء بجولة فيديو خاصة مع أحد المستشارين، ثم ترتيب موعد للمعاينة في إسطنبول مباشرة مع الفريق الذي شيّد الفيلا.',
        ],
        image: image('marmara-haven-villa-aerial'),
        imageAlt: 'فيلا مرمرة هيفن من الجو مع مسبحها الخاص وتراسها الخشبي',
        imageCredit: credit.hadara.ar,
        facts: [
          ['576.63 م²', 'مساحة معيشة إجمالية على أربعة طوابق'],
          ['5 غرف نوم', 'وسبعة حمّامات، منها جناح رئيسي'],
          ['26 م²', 'مسبح خاص بجوار تراس الحديقة'],
        ],
        gallery: [
          {
            src: image('marmara-haven-villa-living-room'),
            alt: 'صالون فيلا مرمرة هيفن ينفتح على التراس والبحر في الأفق',
          },
          {
            src: image('marmara-haven-villa-balcony-pool'),
            alt: 'المسبح الخاص وبحر مرمرة من إحدى شرفات الفيلا',
          },
        ],
        cta: {
          title: 'اكتشف فيلا مرمرة هيفن',
          text: 'الصور والمخططات وجولة الفيديو وطلبات المعاينة على موقع حضارة العقارية.',
          label: 'عرض المشروع',
          href: marmaraHavenPage(true),
        },
      },
      tr: {
        title: 'Marmara Haven Villa: Büyükçekmece’de denize bakan özel bir konut',
        seoTitle: 'Marmara Haven Villa, Büyükçekmece, İstanbul',
        description:
          'Marmara Haven Villa, HADARA Real Estate’in Büyükçekmece’deki kendi projesi: dört katta 576,63 m², özel havuz, beş yatak odası ve Marmara Denizi manzarası.',
        body: [
          '[Marmara Haven Villa](/projects/marmara-haven-villa), İstanbul’un batı kıyısında, Büyükçekmece’de yer alan özel bir konut ve BYHADARA Group şirketlerinden HADARA Real Estate’in bizzat geliştirdiği tek projedir. 637 m² arsa üzerinde, dört katta 576,63 m² brüt yaşam alanı sunan villa; tam mahremiyet, özel havuz ve Marmara Denizi’ne panoramik manzara bir araya getiriyor. 2024–2026 yılları arasında inşa edilen villa tamamlandı ve taşınmaya hazır.',
          'Villa kendi projesi olduğu için HADARA Real Estate, ilk görüşmeden anahtar teslimine kadar hem geliştirici hem de alıcının tek muhatabıdır. Şirket villayı tek cümleyle anlatıyor: Marmara Denizi’ne panoramik manzaralı özel bir sığınak.',
          '## Denize göre kurgulanmış bir ev',
          'Zemin kat, mermer zeminli ve depolu ana girişten 53 m² salona ve 24,70 m² mutfağa açılıyor. Her ikisi de 29,50 m² bahçe terasına ve 26 m² özel yüzme havuzuna uzanıyor; böylece gündelik yaşam ev ile bahçe arasında rahatça akıyor.',
          'Birinci katta dört yatak odası ve dört banyo, ebeveyn süiti için giyinme odası, üç balkon ve çamaşır odası bulunuyor. Çatı katı ise kendi banyosu olan beşinci bir yatak odası, 34,88 m² mutfaklı salon ve Marmara Denizi’ne açık manzaralı 24,49 m² çatı terası ekliyor: sakin akşamlar ve misafir ağırlamak için ikinci bir yaşam alanı.',
          'Bodrum kat, sahibinin yaşam tarzına uyum sağlıyor. Odalara ya da bir stüdyoya bölünebilir veya ev sineması ya da spor salonu olarak düzenlenebilir; iki geniş depo, su ve yağmur suyu tankları ile bir banyo içeriyor. Villada toplam beş yatak odası ve yedi banyo bulunuyor.',
          '## Evin içine yerleşmiş konfor',
          'Asansör tüm katlara hizmet veriyor; entegre akıllı ev sistemi aydınlatma, ısıtma ve güvenliği telefondan yönetmeyi sağlıyor. Yerden ısıtma, modern ve yüksek verimli şömine ve 220 metre derinliğinde özel su kuyusu konforu tamamlıyor. Villa, birinci sınıf malzemeler ve lüks işçilikle, 2018 Türkiye Bina Deprem Yönetmeliği’ne uygun olarak, zemin etüdü raporu ve sertifikalarıyla inşa edildi.',
          '## Belgeler ve konum',
          'Villanın müstakil tapusu, Büyükçekmece Belediyesi’nce verilmiş yapı ruhsatı ve iskânı bulunuyor. Üzerinde herhangi bir takyidat yok, garanti sağlanıyor, bölge yabancıların ikamet kaydına açık ve mülk, program koşulları çerçevesinde [Türk vatandaşlığına](/citizenship) uygun olabilir. Marmara Denizi’ndeki yüzme sahili beş dakika, E-5 karayolu üç dakika, E-80 (TEM) yedi dakika uzaklıkta; İstanbul Havalimanı karayoluyla yaklaşık 37 dakika, First Avenue AVM 18 dakika, Mall of Istanbul ise 40 dakika.',
          'HADARA Real Estate web sitesindeki proje sayfası villanın fotoğraflarını, kat planlarını ve mekânlarını, işçiliğini ve deniz manzarasını gösteren video turunu sunuyor. Yurt dışındaki alıcılar bir danışmanla özel video turla başlayabilir, ardından İstanbul’da villayı inşa eden ekiple doğrudan yerinde görme randevusu ayarlayabilir.',
        ],
        image: image('marmara-haven-villa-aerial'),
        imageAlt: 'Marmara Haven Villa’nın özel havuzu ve ahşap terasıyla havadan görünümü',
        imageCredit: credit.hadara.tr,
        facts: [
          ['576,63 m²', 'Dört katta brüt yaşam alanı'],
          ['5 yatak odası', 'Ve ebeveyn süitiyle yedi banyo'],
          ['26 m²', 'Bahçe terasının yanında özel havuz'],
        ],
        gallery: [
          {
            src: image('marmara-haven-villa-living-room'),
            alt: 'Marmara Haven Villa’nın terasa ve denize açılan salonu',
          },
          {
            src: image('marmara-haven-villa-balcony-pool'),
            alt: 'Villanın bir balkonundan özel havuz ve Marmara Denizi',
          },
        ],
        cta: {
          title: 'Marmara Haven Villa’yı keşfedin',
          text: 'Fotoğraflar, kat planları, video tur ve görme talepleri HADARA Real Estate web sitesinde.',
          label: 'Projeyi görüntüleyin',
          href: marmaraHavenPage(false),
        },
      },
    },
  },
  {
    slug: 'lotus-sisli',
    category: 'real-estate',
    status: 'published',
    approved: true,
    publishedAt: '2026-11-25',
    company: 'real-estate',
    related: ['lotus-sisli', 'referans-besiktas', 'buyukyali'],
    translations: {
      en: {
        title: 'Lotus Şişli: home offices and residences in the heart of Şişli',
        seoTitle: 'Lotus Şişli: home offices in Şişli, Istanbul',
        description:
          'Lotus Şişli by Lotus Yapı Proje: 320 home offices, apartments, penthouses and shops in two 18-storey towers on Piyalepaşa Boulevard, delivery planned for 2026.',
        body: [
          'Lotus Şişli is a mixed-use project rising on Piyalepaşa Boulevard, in the [business heart of Şişli](/blog/sisli-district-guide) on Istanbul’s European side. Developed by Lotus Yapı Proje and designed by the architect Hakan Saçık, it brings together 320 home offices, apartments, penthouses and street-front shops in two towers of 18 storeys. HADARA Real Estate, a BYHADARA Group company, is its marketing partner.',
          'The developer presents Lotus Şişli as an innovative mixed-use landmark in the heart of Istanbul, set to become one of the most prestigious addresses in the district. Its address is Kaptan Paşa Mahallesi, on Piyalepaşa Boulevard at Okmeydanı Caddesi. The project covers 35,342 m² of construction, and the two towers share a retail podium at their entrance. Work began in December 2024; the project is under construction, units are currently on sale, and according to the developer delivery is scheduled for December 2026.',
          '## A home, an office, or both',
          'The home offices are designed to serve as a workplace, a home or both. They come as 1+1 and 2+1 apartments, or as closed or open-plan offices of the same sizes. A 1+1 measures 57.56 m² gross and 43.41 m² net, with a saleable area of 75.97 m²; a 2+1 measures 83.75 m² gross, 63.16 m² net and 110.53 m² saleable. Reading the three figures together gives the clearest picture of the space itself. The arrangement suits owners who want to live and work at the same address, or to keep the freedom to change how the unit is used later.',
          'The penthouses crown the towers with generous terraces over the city, and three street-front shops occupy the ground floor. A flex space concept lets owners add extra space to their home only when they need it, with no charge while it is unused.',
          '## Services within the building',
          'Residents have a concierge service and a lounge, an indoor swimming pool, a fitness centre, a reformer Pilates studio and a spa with a Turkish bath, a sauna, a Finnish bath and massage rooms. Meeting rooms, a café and vitamin bar, a private cinema room and a PlayStation room complete the shared spaces, alongside ample parking, private security and camera systems, so much of daily life and work can stay within the building.',
          '## At the centre of the city',
          'The towers stand steps from the metro, the Metrobüs and the E-5 highway, surrounded by hospitals, hotels, the Istanbul Courthouse and shopping centres. Memorial Şişli Hospital is 100 m away, Okmeydanı Training and Research Hospital 280 m, the Perpa Business Centre 500 m and the Darülaceze–Perpa Metrobüs stop 540 m. The Istanbul Courthouse is 880 m away, Çağlayan Metro 1 km and Cevahir Mall 1.5 km, while Nişantaşı is 2 km away, Taksim 2.9 km and Zorlu Center 4.1 km.',
          'The developer offers [a payment plan](/blog/payment-plans-explained) with a 30% down payment and the balance over 30 months. Buyers abroad can begin with a private video tour with HADARA Real Estate, then visit Istanbul to see the project and choose their unit.',
          'Floor plans, current availability and viewing requests for Lotus Şişli are on the HADARA Real Estate website.',
        ],
        image: image('lotus-sisli-towers'),
        imageAlt: 'The Lotus Şişli towers at dusk above their street-front shops',
        imageCredit: credit.lotus.en,
        facts: [
          ['320', 'Home offices, with apartments, penthouses and shops'],
          ['2 × 18', 'Two towers of 18 storeys'],
          ['Dec 2026', 'Scheduled delivery, according to the developer'],
        ],
        gallery: [
          {
            src: image('lotus-sisli-living-room'),
            alt: 'Living room and open kitchen of a Lotus Şişli apartment',
          },
          {
            src: image('lotus-sisli-penthouse-terrace'),
            alt: 'Penthouse terrace at Lotus Şişli overlooking the city',
          },
        ],
        cta: {
          title: 'Discover Lotus Şişli',
          text: 'Floor plans, availability and viewing requests are on the HADARA Real Estate website.',
          label: 'View the project',
          href: lotusSisliPage(false),
        },
      },
      ar: {
        title: 'لوتس شيشلي: مكاتب منزلية ومساكن في قلب شيشلي',
        seoTitle: 'لوتس شيشلي: مكاتب منزلية في شيشلي بإسطنبول',
        description:
          'لوتس شيشلي من تطوير لوتس يابي بروجي: 320 مكتباً منزلياً وشقق وبنتهاوس ومحلات في برجين من 18 طابقاً على جادة بيالة باشا، والتسليم مقرر في 2026.',
        body: [
          'لوتس شيشلي (Lotus Şişli) مشروع متعدد الاستخدامات يرتفع على جادة بيالة باشا، في قلب [منطقة الأعمال بشيشلي](/blog/sisli-district-guide) على الجانب الأوروبي من إسطنبول. طوّرته شركة لوتس يابي بروجي وصمّمه المعماري حقان صاتشيك، ويجمع 320 مكتباً منزلياً وشققاً سكنية وبنتهاوس ومحلات تجارية على الشارع في برجين من 18 طابقاً. وحضارة العقارية، إحدى شركات مجموعة باي حضارة، هي شريكه التسويقي.',
          'ويقدّم المطوّر لوتس شيشلي معلماً متعدد الاستخدامات ومبتكراً في قلب إسطنبول، يستعد ليكون واحداً من أرقى العناوين في المنطقة. يقع المشروع في حي قبطان باشا، على جادة بيالة باشا عند شارع أوكميداني. وتبلغ مساحة البناء الإجمالية فيه 35,342 م²، ويتشارك البرجان منصة تجارية عند مدخلهما. بدأ العمل فيه في ديسمبر 2024، وهو قيد الإنشاء حالياً والبيع مستمر فيه، والتسليم مقرر بحسب المطوّر في ديسمبر 2026.',
          '## منزل أو مكتب أو الاثنان معاً',
          'صُمّمت المكاتب المنزلية لتكون مكاناً للعمل أو للسكن أو للاثنين معاً، وهي متاحة كشقق 1+1 و2+1، أو كمكاتب مغلقة أو مفتوحة بالمساحات نفسها. تبلغ المساحة الإجمالية لشقة 1+1 نحو 57.56 م² والصافية 43.41 م²، فيما تبلغ مساحتها البيعية 75.97 م²؛ أما شقة 2+1 فمساحتها الإجمالية 83.75 م² والصافية 63.16 م² والبيعية 110.53 م². وقراءة الأرقام الثلاثة معاً تعطي الصورة الأوضح عن المساحة الفعلية. ويناسب هذا الترتيب المالكين الراغبين في السكن والعمل في العنوان نفسه، أو في الاحتفاظ بحرية تغيير طريقة استخدام الوحدة لاحقاً.',
          'وتتوّج وحدات البنتهاوس البرجين بتراسات واسعة مطلة على المدينة، فيما تشغل ثلاثة محلات تجارية الطابق الأرضي على الشارع. ويتيح مفهوم «المساحة المرنة» للمالكين إضافة مساحة إلى منازلهم عند الحاجة فقط، دون أي رسوم خلال فترة عدم استخدامها.',
          '## خدمات داخل المبنى',
          'يتمتع السكان بخدمة كونسيرج وصالة استقبال، ومسبح داخلي، وصالة رياضية، واستوديو بيلاتس ريفورمر، ومركز سبا يضم حماماً تركياً وساونا وحماماً فنلندياً وغرف مساج. وتكتمل المساحات المشتركة بقاعات اجتماعات وكافيه وبار فيتامين وغرفة سينما خاصة وغرفة بلايستيشن، إلى جانب مواقف سيارات واسعة وحراسة خاصة وأنظمة كاميرات، بحيث يبقى جزء كبير من الحياة اليومية والعمل داخل المبنى.',
          '## في قلب المدينة',
          'يقع البرجان على بُعد خطوات من المترو والمتروبوس وطريق E-5، وتحيط بهما المستشفيات والفنادق وقصر العدل في إسطنبول ومراكز التسوق. يبعد مستشفى ميموريال شيشلي 100 م، ومستشفى أوكميداني للتعليم والأبحاث 280 م، ومركز بيربا للأعمال 500 م، ومحطة متروبوس دارالعجزة – بيربا 540 م. ويبعد قصر العدل في إسطنبول 880 م، ومترو تشاغليان 1 كم، وجواهر مول 1.5 كم، فيما تبعد نيشانتاشي 2 كم، وتقسيم 2.9 كم، وزورلو سنتر 4.1 كم.',
          'ويقدّم المطوّر [خطة سداد](/blog/payment-plans-explained) بدفعة أولى بنسبة ⁦30%⁩ والباقي على 30 شهراً. ويمكن للمشترين من خارج تركيا البدء بجولة فيديو خاصة مع حضارة العقارية، ثم زيارة إسطنبول لمعاينة المشروع واختيار وحدتهم.',
          'المخططات والوحدات المتاحة حالياً وطلبات المعاينة الخاصة بلوتس شيشلي على موقع حضارة العقارية.',
        ],
        image: image('lotus-sisli-towers'),
        imageAlt: 'برجا لوتس شيشلي عند الغروب فوق المحلات التجارية على الشارع',
        imageCredit: credit.lotus.ar,
        facts: [
          ['320', 'مكتباً منزلياً، مع شقق وبنتهاوس ومحلات'],
          ['⁦2 × 18⁩', 'برجان من 18 طابقاً'],
          ['ديسمبر 2026', 'موعد التسليم المقرر بحسب المطوّر'],
        ],
        gallery: [
          {
            src: image('lotus-sisli-living-room'),
            alt: 'صالون ومطبخ مفتوح في إحدى شقق لوتس شيشلي',
          },
          {
            src: image('lotus-sisli-penthouse-terrace'),
            alt: 'تراس بنتهاوس في لوتس شيشلي مطل على المدينة',
          },
        ],
        cta: {
          title: 'اكتشف لوتس شيشلي',
          text: 'المخططات والوحدات المتاحة وطلبات المعاينة على موقع حضارة العقارية.',
          label: 'عرض المشروع',
          href: lotusSisliPage(true),
        },
      },
      tr: {
        title: 'Lotus Şişli: Şişli’nin merkezinde ev-ofis ve konutlar',
        seoTitle: 'Lotus Şişli: Şişli’de ev-ofis ve daireler',
        description:
          'Lotus Yapı Proje’nin Lotus Şişli projesi: Piyalepaşa Bulvarı’nda 18 katlı iki kulede 320 ev-ofis, daire, çatı dubleksi ve dükkân; teslim 2026’da planlanıyor.',
        body: [
          'Lotus Şişli, İstanbul’un Avrupa yakasında, [Şişli’nin iş merkezinde](/blog/sisli-district-guide) Piyalepaşa Bulvarı üzerinde yükselen karma kullanımlı bir projedir. Lotus Yapı Proje tarafından geliştirilen ve mimar Hakan Saçık’ın tasarladığı proje, 18 katlı iki kulede 320 ev-ofis, daire, çatı dubleksi ve cadde dükkânlarını bir araya getiriyor. BYHADARA Group şirketlerinden HADARA Real Estate projenin pazarlama ortağıdır.',
          'Geliştirici, Lotus Şişli’yi İstanbul’un kalbinde yenilikçi, karma kullanımlı bir simge yapı ve bölgenin en prestijli adreslerinden biri olmaya aday bir proje olarak tanımlıyor. Adresi Kaptan Paşa Mahallesi, Piyalepaşa Bulvarı, Okmeydanı Caddesi. Projenin toplam inşaat alanı 35.342 m²; iki kule girişte ortak bir ticari podyumu paylaşıyor. Çalışmalar Aralık 2024’te başladı; proje inşaat aşamasında, daireler satışta ve geliştiriciye göre teslim Aralık 2026’da planlanıyor.',
          '## Ev, ofis ya da ikisi birden',
          'Ev-ofisler iş yeri, konut ya da her ikisi olarak kullanılmak üzere tasarlandı. 1+1 ve 2+1 daire olarak ya da aynı büyüklükte kapalı veya açık ofis olarak sunuluyor. 1+1 birimler 57,56 m² brüt ve 43,41 m² net olup satışa esas alanı 75,97 m²; 2+1 birimler ise 83,75 m² brüt, 63,16 m² net ve 110,53 m² satışa esas alana sahip. Üç rakamı birlikte okumak, alanın kendisine dair en net resmi verir. Bu düzen, aynı adreste hem yaşamak hem çalışmak isteyen ya da birimin kullanım şeklini ileride değiştirme özgürlüğünü korumak isteyen sahiplere uygundur.',
          'Çatı dubleksleri, kuleleri şehre bakan geniş teraslarla taçlandırıyor; zemin katta üç cadde dükkânı yer alıyor. Esnek alan konsepti, sahiplerin evlerine yalnızca ihtiyaç duyduklarında ek alan eklemesine imkân tanıyor; kullanılmadığı sürece ücret alınmıyor.',
          '## Bina içindeki hizmetler',
          'Sakinler konsiyerj hizmeti ve dinlenme salonu, kapalı yüzme havuzu, fitness merkezi, reformer pilates stüdyosu ve Türk hamamı, sauna, Fin hamamı ile masaj odalarından oluşan bir spadan yararlanıyor. Toplantı odaları, kafe ve vitamin bar, özel sinema odası ve PlayStation odası ortak alanları tamamlarken geniş otopark, özel güvenlik ve kamera sistemleri de bulunuyor; böylece gündelik yaşamın ve işin büyük bölümü bina içinde kalabiliyor.',
          '## Şehrin tam merkezinde',
          'Kuleler metroya, metrobüse ve E-5 karayoluna birkaç adım mesafede; çevresinde hastaneler, oteller, İstanbul Adliyesi ve alışveriş merkezleri bulunuyor. Memorial Şişli Hastanesi 100 m, Okmeydanı Eğitim ve Araştırma Hastanesi 280 m, Perpa Ticaret Merkezi 500 m, Darülaceze–Perpa metrobüs durağı 540 m uzaklıkta. İstanbul Adliyesi 880 m, Çağlayan metrosu 1 km, Cevahir AVM 1,5 km; Nişantaşı 2 km, Taksim 2,9 km ve Zorlu Center 4,1 km mesafede.',
          'Geliştirici, %30 peşinat ve kalanı 30 ayda ödenen bir [ödeme planı](/blog/payment-plans-explained) sunuyor. Yurt dışındaki alıcılar HADARA Real Estate ile özel bir video turla başlayabilir, ardından projeyi görmek ve dairesini seçmek için İstanbul’a gelebilir.',
          'Lotus Şişli’nin kat planları, güncel satılık birimleri ve ziyaret talepleri HADARA Real Estate web sitesinde.',
        ],
        image: image('lotus-sisli-towers'),
        imageAlt: 'Cadde dükkânlarının üzerinde alacakaranlıkta Lotus Şişli kuleleri',
        imageCredit: credit.lotus.tr,
        facts: [
          ['320', 'Ev-ofis; ayrıca daire, çatı dubleksi ve dükkân'],
          ['2 × 18', '18 katlı iki kule'],
          ['Aralık 2026', 'Geliştiriciye göre planlanan teslim'],
        ],
        gallery: [
          {
            src: image('lotus-sisli-living-room'),
            alt: 'Bir Lotus Şişli dairesinde salon ve açık mutfak',
          },
          {
            src: image('lotus-sisli-penthouse-terrace'),
            alt: 'Lotus Şişli’de şehre bakan çatı dubleksi terası',
          },
        ],
        cta: {
          title: 'Lotus Şişli’yi keşfedin',
          text: 'Kat planları, satılık birimler ve ziyaret talepleri HADARA Real Estate web sitesinde.',
          label: 'Projeyi görüntüleyin',
          href: lotusSisliPage(false),
        },
      },
    },
  },
  {
    slug: 'sea-pearl-atakoy',
    category: 'real-estate',
    status: 'published',
    approved: true,
    publishedAt: '2026-11-27',
    company: 'real-estate',
    related: ['sea-pearl-atakoy', 'buyukyali', 'hayat-flora'],
    translations: {
      en: {
        title: 'Sea Pearl Ataköy: seafront living in Ataköy, Istanbul',
        seoTitle: 'Sea Pearl Ataköy: seafront homes in Istanbul',
        description:
          'Sea Pearl Ataköy by Kuzu İnşaat: 631 apartments in four 20-storey blocks, a 1.2 km seafront for residents and Ottoman-style gardens. Complete and ready to move in.',
        body: [
          'Sea Pearl Ataköy is a seafront residential community in Ataköy, in [the Bakırköy district](/blog/bakirkoy-atakoy-district-guide) on the European shore of the Sea of Marmara. It was developed by Kuzu İnşaat, a company known for major real estate and construction projects in Türkiye and for its work on infrastructure. The project is complete and ready to move in, and HADARA Real Estate, a BYHADARA Group company, is its marketing partner.',
          'Its defining feature is the shore itself: a 1.2 km seafront reserved for residents. Residents can also use yacht mooring and sea transport towards Ataköy Marina, about 1 km away. The developer sums up the project in one line: a residents-only seafront, Ottoman-style gardens and sea views in Ataköy. Its address is Zeytinlik Mahallesi, Rauf Orbay Caddesi, on the Ataköy coast road.',
          '## Gardens between the towers and the sea',
          'The site covers about 55,000 m², and around 60% of it, some 33,000 m², is given over to green space. The landscaping is inspired by Ottoman palace gardens, with a carefully chosen selection of plants and roses imported from Japan, and an artificial lake adds quiet places to rest between the buildings and the water. At night the gardens and the lake are lit, and the lawns lead the eye from the towers down to the shore.',
          '## Residences and services',
          'Four blocks of 20 floors, each with two entrances and its own residents’ gym, hold 631 apartments. Layouts range from 1+1 to 4.5+1, with gross areas from 88 m² to 398 m²: 1+1 homes of 88 to 104 m², 2+1 homes of 117 to 270 m², 3+1 homes of 193 to 204 m², 3.5+1 homes of 235 to 277 m², 4+1 homes of 237 to 276 m² and 4.5+1 homes of 248 to 398 m². Around 200 apartments with direct sea views are currently available.',
          'Residents also benefit from special offers and reduced annual fees for some services of the JW Marriott hotel. Given its seafront setting, the project was built to modern construction standards and in line with Türkiye’s seismic code, and according to the developer it may be eligible for [Turkish citizenship](/citizenship) under the programme’s conditions.',
          '## Ataköy and its surroundings',
          'Ataköy is one of Istanbul’s most refined and sought-after residential districts, popular with Turkish residents and with the city’s elite. A Plus mall is a minute away, Galleria about 3 minutes and the Florya shopping centre about 10. Medicana hospital, built by the same construction company, stands right next to the project, and Acıbadem hospital is about 6 minutes away. The Eurasia Tunnel is about 5 minutes away, and the Marmaray and M9 metro stations are about a 10-minute walk.',
          'Buyers abroad can begin with a private video tour with HADARA Real Estate to compare views, floors and layouts among the available sea-view apartments, then visit Istanbul to see the apartments in person. Because the project is complete, buyers see the finished apartments, the gardens and the shore before they decide.',
          'Available apartments, layouts and viewing requests for Sea Pearl Ataköy are on the HADARA Real Estate website.',
        ],
        image: image('sea-pearl-atakoy-coast'),
        imageAlt: 'Sea Pearl Ataköy towers and gardens on the Marmara shore at dusk',
        imageCredit: credit.kuzu.en,
        facts: [
          ['1.2 km', 'Seafront reserved for residents'],
          ['631', 'Apartments in four 20-storey blocks'],
          ['33,000 m²', 'Gardens, about 60% of the site'],
        ],
        gallery: [
          {
            src: image('sea-pearl-atakoy-gardens'),
            alt: 'Ottoman-style gardens between the Sea Pearl Ataköy towers, opening onto the sea',
          },
          {
            src: image('sea-pearl-atakoy-terrace'),
            alt: 'Garden terrace of a Sea Pearl Ataköy apartment above the Sea of Marmara',
          },
        ],
        cta: {
          title: 'Discover Sea Pearl Ataköy',
          text: 'Available apartments, layouts and viewing requests are on the HADARA Real Estate website.',
          label: 'View the project',
          href: seaPearlPage(false),
        },
      },
      ar: {
        title: 'سي بيرل أتاكوي: سكن على الواجهة البحرية في أتاكوي بإسطنبول',
        seoTitle: 'سي بيرل أتاكوي: شقق على البحر في إسطنبول',
        description:
          'سي بيرل أتاكوي من تطوير Kuzu İnşaat: 631 شقة في أربعة مبانٍ من 20 طابقاً، وواجهة بحرية بطول 1.2 كم للسكان، وحدائق على الطراز العثماني. مكتمل وجاهز للسكن.',
        body: [
          'سي بيرل أتاكوي (Sea Pearl Ataköy) مجمّع سكني على الواجهة البحرية في أتاكوي، ضمن [بلدية باكركوي](/blog/bakirkoy-atakoy-district-guide) على الساحل الأوروبي لبحر مرمرة. طوّرته شركة Kuzu İnşaat المعروفة بتنفيذ المشاريع العقارية والإنشائية الكبرى في تركيا وبمشاركتها في مشاريع البنية التحتية. والمشروع مكتمل وجاهز للسكن، وحضارة العقارية، إحدى شركات مجموعة باي حضارة، هي شريكه التسويقي.',
          'وأبرز ما يميّزه الساحل نفسه: واجهة بحرية تمتد 1.2 كم مخصّصة لسكانه. كما يمكن للسكان الاستفادة من خدمات رسوّ اليخوت والتنقل البحري باتجاه مارينا أتاكوي التي تبعد نحو كيلومتر واحد. ويلخّص المطوّر المشروع في سطر واحد: واجهة بحرية خاصة بالسكان، وحدائق على الطراز العثماني، وإطلالات على البحر في أتاكوي. ويقع المشروع في حي زيتونلك، على شارع رؤوف أورباي، على طريق أتاكوي الساحلي.',
          '## حدائق بين الأبراج والبحر',
          'يمتد المشروع على مساحة تقارب 55,000 م²، خُصّص نحو ⁦60%⁩ منها، أي قرابة 33,000 م²، للمساحات الخضراء. ويستوحي تنسيقها الحدائق العثمانية، مع مجموعة مختارة بعناية من النباتات والورود المستوردة من اليابان، فيما تضيف بحيرة صناعية مساحات هادئة للاسترخاء بين المباني والماء. وفي المساء تُضاء الحدائق والبحيرة، وتقود المروج النظر من الأبراج نزولاً إلى الشاطئ.',
          '## الشقق والخدمات',
          'يتألف المشروع من أربعة مبانٍ من 20 طابقاً، لكلٍّ منها مدخلان وصالة رياضية مخصّصة للمقيمين، وتضم 631 شقة. وتتراوح أنماطها بين 1+1 و4.5+1 بمساحات إجمالية من 88 إلى 398 م²: شقق 1+1 بين 88 و104 م²، وشقق 2+1 بين 117 و270 م²، وشقق 3+1 بين 193 و204 م²، وشقق 3.5+1 بين 235 و277 م²، وشقق 4+1 بين 237 و276 م²، وشقق 4.5+1 بين 248 و398 م². وتتوفر حالياً نحو 200 شقة بإطلالات بحرية مباشرة.',
          'ويستفيد السكان أيضاً من عروض خاصة ورسوم سنوية مخفّضة لبعض خدمات فندق JW Marriott. ونظراً إلى موقعه الساحلي، شُيّد المشروع وفق معايير بناء حديثة ووفق الكود الزلزالي المعتمد في تركيا، وقد يكون مؤهلاً للحصول على [الجنسية التركية](/citizenship) وفق شروط البرنامج بحسب المطوّر.',
          '## أتاكوي ومحيطها',
          'تُعدّ أتاكوي من أرقى المناطق السكنية في إسطنبول وأكثرها طلباً، وتحظى بإقبال كبير من السكان الأتراك ونخبة المدينة. يبعد مول A Plus دقيقة واحدة، ومول Galleria نحو 3 دقائق، ومركز Florya التجاري نحو 10 دقائق. ويقع مستشفى Medicana، الذي نفّذته الشركة الإنشائية ذاتها، بجوار المشروع مباشرة، ويبعد مستشفى Acıbadem نحو 6 دقائق. أما نفق أوراسيا فيبعد نحو 5 دقائق، ومحطتا مرمراي ومترو M9 نحو 10 دقائق سيراً على الأقدام.',
          'ويمكن للمشترين من خارج تركيا البدء بجولة فيديو خاصة مع حضارة العقارية للمقارنة بين الإطلالات والطوابق والمخططات في الشقق المتاحة المطلة على البحر، ثم زيارة إسطنبول لمعاينة الشقق على أرض الواقع. ولأن المشروع مكتمل، يرى المشتري الشقق المنجزة والحدائق والشاطئ قبل أن يقرر.',
          'الشقق المتاحة والمخططات وطلبات المعاينة الخاصة بسي بيرل أتاكوي على موقع حضارة العقارية.',
        ],
        image: image('sea-pearl-atakoy-coast'),
        imageAlt: 'أبراج سي بيرل أتاكوي وحدائقه على ساحل مرمرة عند الغروب',
        imageCredit: credit.kuzu.ar,
        facts: [
          ['1.2 كم', 'واجهة بحرية مخصّصة للسكان'],
          ['631', 'شقة في أربعة مبانٍ من 20 طابقاً'],
          ['33,000 م²', 'حدائق، نحو ⁦60%⁩ من المساحة'],
        ],
        gallery: [
          {
            src: image('sea-pearl-atakoy-gardens'),
            alt: 'حدائق على الطراز العثماني بين أبراج سي بيرل أتاكوي تنفتح على البحر',
          },
          {
            src: image('sea-pearl-atakoy-terrace'),
            alt: 'تراس حديقة في إحدى شقق سي بيرل أتاكوي فوق بحر مرمرة',
          },
        ],
        cta: {
          title: 'اكتشف سي بيرل أتاكوي',
          text: 'الشقق المتاحة والمخططات وطلبات المعاينة على موقع حضارة العقارية.',
          label: 'عرض المشروع',
          href: seaPearlPage(true),
        },
      },
      tr: {
        title: 'Sea Pearl Ataköy: Ataköy’de denize sıfır yaşam',
        seoTitle: 'Sea Pearl Ataköy: denize sıfır daireler',
        description:
          'Kuzu İnşaat’ın Sea Pearl Ataköy projesi: 20 katlı dört blokta 631 daire, sakinlere özel 1,2 km sahil ve Osmanlı tarzı bahçeler. Tamamlandı, taşınmaya hazır.',
        body: [
          'Sea Pearl Ataköy, Marmara Denizi’nin Avrupa kıyısında, [Bakırköy ilçesine](/blog/bakirkoy-atakoy-district-guide) bağlı Ataköy’de denize sıfır bir konut projesidir. Türkiye’de büyük gayrimenkul ve inşaat projeleri ile altyapı çalışmalarıyla tanınan Kuzu İnşaat tarafından geliştirildi. Proje tamamlandı ve taşınmaya hazır; BYHADARA Group şirketlerinden HADARA Real Estate projenin pazarlama ortağıdır.',
          'Projeyi asıl ayıran kıyının kendisidir: sakinlere ayrılmış 1,2 km’lik bir sahil. Sakinler ayrıca yat bağlama imkânından ve yaklaşık 1 km uzaklıktaki Ataköy Marina’ya deniz ulaşımından yararlanabiliyor. Geliştirici projeyi tek cümleyle özetliyor: sakinlere özel sahil, Osmanlı tarzı bahçeler ve Ataköy’de deniz manzarası. Adresi Zeytinlik Mahallesi, Rauf Orbay Caddesi, Ataköy Sahil Yolu.',
          '## Kuleler ile deniz arasında bahçeler',
          'Proje yaklaşık 55.000 m² alana yayılıyor ve bunun yaklaşık %60’ı, yani 33.000 m² civarı yeşil alana ayrılmış. Peyzaj Osmanlı saray bahçelerinden ilham alıyor; özenle seçilmiş bitkiler ve Japonya’dan getirilen güller kullanılmış. Yapay bir göl ise binalar ile deniz arasında sakin dinlenme alanları sunuyor. Akşamları bahçeler ve göl aydınlatılıyor; çimenler bakışı kulelerden kıyıya doğru taşıyor.',
          '## Daireler ve hizmetler',
          'Her biri iki girişli ve sakinlere özel spor salonuna sahip 20 katlı dört blokta 631 daire bulunuyor. Daire tipleri 1+1’den 4,5+1’e, brüt alanlar 88 m²’den 398 m²’ye uzanıyor: 1+1 daireler 88–104 m², 2+1 daireler 117–270 m², 3+1 daireler 193–204 m², 3,5+1 daireler 235–277 m², 4+1 daireler 237–276 m², 4,5+1 daireler ise 248–398 m². Şu anda doğrudan deniz manzaralı yaklaşık 200 daire satışta.',
          'Sakinler ayrıca JW Marriott otelinin bazı hizmetlerinde özel tekliflerden ve indirimli yıllık ücretlerden yararlanıyor. Kıyıdaki konumu nedeniyle proje modern yapı standartlarına ve Türkiye deprem yönetmeliğine uygun inşa edildi; geliştiriciye göre program koşulları çerçevesinde [Türk vatandaşlığına](/citizenship) uygun olabilir.',
          '## Ataköy ve çevresi',
          'Ataköy, İstanbul’un en seçkin ve en çok tercih edilen konut bölgelerinden biridir; Türk sakinlerin ve şehrin seçkinlerinin gözdesidir. A Plus AVM bir dakika, Galleria yaklaşık 3 dakika, Florya alışveriş merkezi yaklaşık 10 dakika uzaklıkta. Aynı inşaat şirketinin yaptığı Medicana Hastanesi projenin hemen yanında, Acıbadem Hastanesi ise yaklaşık 6 dakika mesafede. Avrasya Tüneli yaklaşık 5 dakika, Marmaray ve M9 metro istasyonları yaklaşık 10 dakikalık yürüme mesafesinde.',
          'Yurt dışındaki alıcılar satıştaki deniz manzaralı dairelerin manzaralarını, katlarını ve planlarını karşılaştırmak için HADARA Real Estate ile özel bir video turla başlayabilir, ardından daireleri yerinde görmek için İstanbul’a gelebilir. Proje tamamlandığı için alıcılar karar vermeden önce bitmiş daireleri, bahçeleri ve sahili görebiliyor.',
          'Sea Pearl Ataköy’ün satılık daireleri, planları ve ziyaret talepleri HADARA Real Estate web sitesinde.',
        ],
        image: image('sea-pearl-atakoy-coast'),
        imageAlt: 'Alacakaranlıkta Marmara kıyısında Sea Pearl Ataköy kuleleri ve bahçeleri',
        imageCredit: credit.kuzu.tr,
        facts: [
          ['1,2 km', 'Sakinlere ayrılmış sahil'],
          ['631', '20 katlı dört blokta daire'],
          ['33.000 m²', 'Bahçe, alanın yaklaşık %60’ı'],
        ],
        gallery: [
          {
            src: image('sea-pearl-atakoy-gardens'),
            alt: 'Sea Pearl Ataköy kuleleri arasında denize açılan Osmanlı tarzı bahçeler',
          },
          {
            src: image('sea-pearl-atakoy-terrace'),
            alt: 'Marmara Denizi’ne bakan bir Sea Pearl Ataköy dairesinin bahçe terası',
          },
        ],
        cta: {
          title: 'Sea Pearl Ataköy’ü keşfedin',
          text: 'Satılık daireler, planlar ve ziyaret talepleri HADARA Real Estate web sitesinde.',
          label: 'Projeyi görüntüleyin',
          href: seaPearlPage(false),
        },
      },
    },
  },
  {
    slug: 'buyukyali-zeytinburnu',
    category: 'real-estate',
    status: 'published',
    approved: true,
    publishedAt: '2026-11-30',
    company: 'real-estate',
    related: ['buyukyali', 'sea-pearl-atakoy', 'referans-besiktas'],
    translations: {
      en: {
        title: 'Büyükyalı: a sea district on the Kazlıçeşme coast in Zeytinburnu',
        seoTitle: 'Büyükyalı, Zeytinburnu: seafront homes',
        description:
          'Büyükyalı in Zeytinburnu: 1,540 homes in 15 blocks on a 111,000 m² seafront site, lofts in the historic Fişekhane, a FENDI Casa block and a bridge to the shore.',
        body: [
          '[Büyükyalı](/projects/buyukyali) rises on the Kazlıçeşme coast in Zeytinburnu, at the entrance to the Bosphorus, where Istanbul’s historic city walls open onto the sea. It was built by a partnership of Özak GYO, Ziylan Gayrimenkul and Yenigün İnşaat with the assurance of [Emlak Konut GYO](/blog/emlak-konut-vs-toki), and conceived as a new sea district rather than a single building; the developer presents it as Istanbul’s new sea district on the Kazlıçeşme coast. HADARA Real Estate, a BYHADARA Group company, is its marketing partner.',
          'The master plan, by the international architects Chapman Taylor, keeps traffic below ground and leaves the surface to pedestrian squares, courtyards and gardens, so residents move through the district on foot, away from cars. Monumental trees more than 100 years old were preserved in place. Residents have been living in Büyükyalı since 2019.',
          '## Homes turned towards the sea',
          'The 111,000 m² site holds 1,540 homes in 15 blocks of 17 to 23 floors, from 1+1 to 5+1, along with penthouses and lofts. The blocks are U-shaped, so the homes turn towards the Marmara Sea and the Historic Peninsula, and the apartments come with smart-home systems.',
          'Homes are offered in three concepts. Limited covers the project’s luxury apartments. Loft brings together 23 two-storey lofts inside the 180-metre historic Fişekhane cartridge factory, restored with its original walls and suited to family life or a home office. FENDI Casa is a block furnished by the Italian brand in its first Istanbul project after Miami and Dubai, with a rooftop infinity pool reserved for its residents; its apartments are offered as 2+1 and 4+1 homes.',
          '## A district with its own shore and culture',
          'A residents-only bridge leads to the coast road, so the pier is a minute’s walk from home. Büyükyalı Club offers outdoor and indoor pools, a hamam, a sauna and a steam room, with tennis and swimming lessons with coaches. The Fişekhane culture centre brings two theatres, six cinemas, exhibitions, concerts, restaurants and an organic market open around the clock, alongside 59 shops and a 24/7 concierge.',
          'According to the developer, the blocks were designed above the legally required level of seismic safety, based on detailed soil studies. Marmaray’s Zeytinburnu station is about 500 m away, and the Eurasia Tunnel, the TEM and E-5 highways, the Yenikapı ferry pier, the Historic Peninsula and the Grand Bazaar are all close by, while the Fişekhane culture centre and its restaurants are inside the project itself.',
          '## Buying at Büyükyalı',
          'The project is complete and lived in, with apartments available in several concepts. The developer offers a payment plan with a 50% down payment and the rest in 12 monthly instalments, and the project may be eligible for Turkish citizenship under the programme’s conditions. Buyers abroad can begin with a private video tour with HADARA Real Estate to compare the concepts, then visit Istanbul to see the apartments, the lofts and the shore in person. Because residents have lived here since 2019, buyers see a working neighbourhood rather than a plan.',
          'Current availability, layouts and viewing requests for Büyükyalı are on the HADARA Real Estate website.',
        ],
        image: image('buyukyali-pool-sea'),
        imageAlt: 'Büyükyalı gardens and outdoor pool between the blocks and the Marmara Sea',
        imageCredit: credit.buyukyali.en,
        facts: [
          ['1,540', 'Homes in 15 blocks of 17 to 23 floors'],
          ['111,000 m²', 'Seafront site on the Kazlıçeşme coast'],
          ['23 lofts', 'In the restored historic Fişekhane'],
        ],
        gallery: [
          {
            src: image('buyukyali-fisekhane-square'),
            alt: 'Pedestrian square in front of the restored Fişekhane at Büyükyalı',
          },
          {
            src: image('buyukyali-loft-living'),
            alt: 'Living room of a two-storey loft inside the historic Fişekhane',
          },
        ],
        cta: {
          title: 'Discover Büyükyalı',
          text: 'Current availability, layouts and viewing requests are on the HADARA Real Estate website.',
          label: 'View the project',
          href: buyukyaliPage(false),
        },
      },
      ar: {
        title: 'بيوك يالي: حيّ بحري على ساحل قازلي تشيشمه في زيتون بورنو',
        seoTitle: 'بيوك يالي في زيتون بورنو بإسطنبول',
        description:
          'بيوك يالي في زيتون بورنو: 1,540 مسكناً في 15 مبنى على أرض ساحلية مساحتها 111,000 م²، وشقق لوفت في مبنى فيشكهانه التاريخي، ومبنى FENDI Casa، وجسر إلى الشاطئ.',
        body: [
          'يرتفع [بيوك يالي](/projects/buyukyali) (Büyükyalı) على ساحل قازلي تشيشمه في زيتون بورنو، عند مدخل البوسفور حيث تنفتح أسوار إسطنبول التاريخية على البحر. نفّذته شراكة بين شركات أوزاك وزيلان ويني غون بضمان [إملاك كونوت](/blog/emlak-konut-vs-toki)، وصُمّم ليكون حيّاً بحرياً جديداً لا مبنى واحداً، ويقدّمه المطوّر بوصفه الحيّ البحري الجديد لإسطنبول على ساحل قازلي تشيشمه. وحضارة العقارية، إحدى شركات مجموعة باي حضارة، هي شريكه التسويقي.',
          'وضع المخطط العام المكتب المعماري العالمي تشابمان تايلور، فنُقلت حركة السيارات إلى ما تحت الأرض، وتُركت المساحة فوقها للساحات المخصّصة للمشاة والأفنية والحدائق، فيتنقّل السكان في الحيّ سيراً بعيداً عن السيارات، مع الحفاظ في أماكنها على أشجار معمّرة يزيد عمرها على 100 عام. ويقيم السكان في بيوك يالي منذ عام 2019.',
          '## مساكن تتجه نحو البحر',
          'تضم الأرض البالغة مساحتها 111,000 م² ما مجموعه 1,540 مسكناً في 15 مبنى يتراوح ارتفاعها بين 17 و23 طابقاً، من 1+1 إلى 5+1، إضافة إلى شقق بنتهاوس ولوفت. وقد صُمّمت المباني على شكل حرف U لتطل المساكن على بحر مرمرة وشبه الجزيرة التاريخية، وتُجهَّز الشقق بأنظمة المنزل الذكي.',
          'وتُقدَّم المساكن وفق ثلاثة مفاهيم. «Limited» وهي الشقق الفاخرة في المشروع. و«Loft» وتضم 23 شقة لوفت من طابقين داخل مبنى فيشكهانه التاريخي، مصنع الذخيرة الذي يمتد 180 متراً، وقد رُمّم مع الحفاظ على جدرانه الأصلية، وتناسب حياة العائلة أو العمل من المنزل، و«FENDI Casa» وهو مبنى تؤثّثه العلامة الإيطالية في أول مشروع لها في إسطنبول بعد ميامي ودبي، وعلى سطحه مسبح لا متناهٍ مخصّص لسكانه، وتُقدَّم شققه بنمطَي 2+1 و4+1.',
          '## حيّ له شاطئه وثقافته',
          'يصل جسر خاص بالسكان إلى الطريق الساحلي، فلا يبعد الرصيف البحري عن المنزل سوى دقيقة واحدة سيراً. ويضم نادي Büyükyalı Club مسابح خارجية وداخلية وحمّاماً تركياً وساونا وغرفة بخار، إلى جانب دروس التنس والسباحة بإشراف مدرّبين. ويقدّم مركز فيشكهانه الثقافي مسرحين وست قاعات سينما ومعارض وحفلات موسيقية ومطاعم وسوقاً للمنتجات العضوية تعمل على مدار الساعة، فضلاً عن 59 محلاً تجارياً وخدمة كونسيرج على مدار الساعة.',
          'ويفيد المطوّر بأن المباني صُمّمت بمستوى أمان زلزالي أعلى مما يفرضه القانون، استناداً إلى دراسات مفصّلة للتربة. وتبعد محطة مرمراي في زيتون بورنو نحو 500 م، ويقترب المشروع من نفق أوراسيا وطريقَي TEM وE-5 ورصيف العبّارات في يني كابي وشبه الجزيرة التاريخية والبازار الكبير، فيما يقع مركز فيشكهانه الثقافي ومطاعمه داخل المشروع نفسه.',
          '## الشراء في بيوك يالي',
          'المشروع مكتمل ومأهول، وفيه شقق متاحة في عدة مفاهيم. ويقدّم المطوّر خطة سداد بدفعة أولى بنسبة ⁦50%⁩ والباقي على 12 قسطاً شهرياً، وقد يكون المشروع مؤهلاً للحصول على الجنسية التركية وفق شروط البرنامج. ويمكن للمشترين من خارج تركيا البدء بجولة فيديو خاصة مع حضارة العقارية للمقارنة بين المفاهيم، ثم زيارة إسطنبول لمعاينة الشقق واللوفت والشاطئ على أرض الواقع. ولأن السكان يقيمون فيه منذ عام 2019، يرى المشتري حيّاً نابضاً بالحياة لا مخططاً على الورق.',
          'الوحدات المتاحة حالياً والمخططات وطلبات المعاينة الخاصة ببيوك يالي على موقع حضارة العقارية.',
        ],
        image: image('buyukyali-pool-sea'),
        imageAlt: 'حدائق بيوك يالي ومسبحه الخارجي بين المباني وبحر مرمرة',
        imageCredit: credit.buyukyali.ar,
        facts: [
          ['1,540', 'مسكناً في 15 مبنى من 17 إلى 23 طابقاً'],
          ['111,000 م²', 'أرض ساحلية على شاطئ قازلي تشيشمه'],
          ['23 لوفت', 'داخل مبنى فيشكهانه التاريخي المرمَّم'],
        ],
        gallery: [
          {
            src: image('buyukyali-fisekhane-square'),
            alt: 'ساحة المشاة أمام مبنى فيشكهانه المرمَّم في بيوك يالي',
          },
          {
            src: image('buyukyali-loft-living'),
            alt: 'صالون شقة لوفت من طابقين داخل مبنى فيشكهانه التاريخي',
          },
        ],
        cta: {
          title: 'اكتشف بيوك يالي',
          text: 'الوحدات المتاحة والمخططات وطلبات المعاينة على موقع حضارة العقارية.',
          label: 'عرض المشروع',
          href: buyukyaliPage(true),
        },
      },
      tr: {
        title: 'Büyükyalı: Kazlıçeşme sahilinde yeni bir deniz mahallesi',
        seoTitle: 'Büyükyalı Zeytinburnu: daire ve Fişekhane loft',
        description:
          'Zeytinburnu’nda Büyükyalı sitesi: 15 blokta 1.540 konut, satılık daireler, tarihi Fişekhane’de loftlar, FENDI Casa bloğu ve sahile uzanan sakinlere özel köprü.',
        body: [
          '[Büyükyalı](/projects/buyukyali), Zeytinburnu’nda Kazlıçeşme sahilinde, İstanbul’un tarihi surlarının denize açıldığı Boğaz girişinde yükseliyor. [Emlak Konut GYO](/blog/emlak-konut-vs-toki) güvencesiyle Özak GYO, Ziylan Gayrimenkul ve Yenigün İnşaat ortaklığı tarafından inşa edilen proje, tek bir yapı olarak değil, yeni bir deniz mahallesi olarak tasarlandı; geliştirici onu Kazlıçeşme sahilinde İstanbul’un yeni deniz mahallesi olarak tanımlıyor. BYHADARA Group şirketlerinden HADARA Real Estate projenin pazarlama ortağıdır.',
          'Uluslararası mimarlık ofisi Chapman Taylor’ın imzasını taşıyan vaziyet planı trafiği yerin altına alıyor ve yüzeyi yaya meydanlarına, avlulara ve bahçelere bırakıyor; böylece sakinler mahallede arabalardan uzak, yürüyerek dolaşıyor. 100 yaşını aşkın anıt ağaçlar yerlerinde korundu. Büyükyalı’da 2019’dan bu yana yaşanıyor.',
          '## Denize dönük konutlar',
          '111.000 m²’lik arazide 17 ila 23 katlı 15 blokta, 1+1’den 5+1’e 1.540 konut ile çatı katı daireleri ve loftlar bulunuyor. U biçimli bloklar konutları Marmara Denizi’ne ve Tarihi Yarımada’ya çeviriyor; daireler akıllı ev sistemleriyle donatılmış.',
          'Konutlar üç konseptte sunuluyor. Limited, projenin lüks daireleridir. Loft, 180 metrelik tarihi Fişekhane binasında, özgün duvarları korunarak restore edilen, aile yaşamına ya da ev-ofise uygun 23 dubleks lofttan oluşuyor. FENDI Casa ise İtalyan markanın Miami ve Dubai’den sonra İstanbul’daki ilk projesi olarak döşediği, çatısında sakinlerine özel sonsuzluk havuzu bulunan bir blok; daireleri 2+1 ve 4+1 olarak sunuluyor.',
          '## Kendi sahili ve kültürüyle bir mahalle',
          'Sakinlere özel bir köprü sahil yoluna ulaşıyor; iskele evden bir dakikalık yürüme mesafesinde. Büyükyalı Club açık ve kapalı havuzlar, hamam, sauna ve buhar odası ile eğitmen eşliğinde tenis ve yüzme dersleri sunuyor. Fişekhane kültür merkezi iki tiyatro, altı sinema, sergiler, konserler, restoranlar ve 7/24 açık organik pazarı bir araya getiriyor; bunlara 59 dükkân ve 7/24 konsiyerj eşlik ediyor.',
          'Geliştiriciye göre bloklar, ayrıntılı zemin etütlerine dayanarak yasal zorunluluğun üzerinde deprem güvenliğiyle tasarlandı. Marmaray Zeytinburnu istasyonu yaklaşık 500 m uzaklıkta; Avrasya Tüneli, TEM ve E-5 karayolları, Yenikapı iskelesi, Tarihi Yarımada ve Kapalıçarşı yakın mesafede; Fişekhane kültür merkezi ve restoranları ise projenin içinde.',
          '## Büyükyalı’dan konut almak',
          'Proje tamamlandı ve yaşanıyor; farklı konseptlerde satılık daireler bulunuyor. Geliştirici %50 peşinat ve kalanı 12 aylık taksitle ödenen bir ödeme planı sunuyor; proje, program koşulları çerçevesinde Türk vatandaşlığına uygun olabilir. Yurt dışındaki alıcılar konseptleri karşılaştırmak için HADARA Real Estate ile özel bir video turla başlayabilir, ardından daireleri, loftları ve sahili yerinde görmek için İstanbul’a gelebilir. 2019’dan beri yaşanan bir proje olduğu için alıcılar bir plan değil, yaşayan bir mahalle görüyor.',
          'Büyükyalı’nın güncel satılık birimleri, planları ve ziyaret talepleri HADARA Real Estate web sitesinde.',
        ],
        image: image('buyukyali-pool-sea'),
        imageAlt: 'Bloklar ile Marmara Denizi arasında Büyükyalı bahçeleri ve açık havuzu',
        imageCredit: credit.buyukyali.tr,
        facts: [
          ['1.540', '17 ila 23 katlı 15 blokta konut'],
          ['111.000 m²', 'Kazlıçeşme sahilinde arazi'],
          ['23 loft', 'Restore edilen tarihi Fişekhane’de'],
        ],
        gallery: [
          {
            src: image('buyukyali-fisekhane-square'),
            alt: 'Büyükyalı’da restore edilen Fişekhane önündeki yaya meydanı',
          },
          {
            src: image('buyukyali-loft-living'),
            alt: 'Tarihi Fişekhane’deki dubleks bir loftun salonu',
          },
        ],
        cta: {
          title: 'Büyükyalı’yı keşfedin',
          text: 'Güncel satılık birimler, planlar ve ziyaret talepleri HADARA Real Estate web sitesinde.',
          label: 'Projeyi görüntüleyin',
          href: buyukyaliPage(false),
        },
      },
    },
  },
  {
    slug: 'referans-besiktas',
    category: 'real-estate',
    status: 'published',
    approved: true,
    publishedAt: '2026-12-02',
    company: 'real-estate',
    related: ['referans-besiktas', 'lotus-sisli', 'buyukyali'],
    translations: {
      en: {
        title: 'Referans Beşiktaş: low-rise homes around a garden in Abbasağa',
        seoTitle: 'Referans Beşiktaş: homes in Abbasağa, Istanbul',
        description:
          'Referans Beşiktaş by Kiler GYO on TOKİ’s revenue-sharing model: 10 low-rise blocks around a central garden in Abbasağa, from 1+1 to a 5.5+2 penthouse, due 2027.',
        body: [
          'Referans Beşiktaş is rising in Abbasağa, one of the most central neighbourhoods of Beşiktaş, a few minutes from Nişantaşı, the Bosphorus shore, Yıldız Park and Beşiktaş centre. It is developed by Kiler GYO, the listed real estate investment company behind İstanbul Sapphire, on the [revenue-sharing model of TOKİ](/blog/emlak-konut-vs-toki), the state housing administration. HADARA Real Estate, a BYHADARA Group company, is its marketing partner.',
          'According to the developer’s catalogue, buyers’ payments are made into TOKİ collateral accounts. The project is under construction, sales are under way, and delivery is planned for January 2027 according to the developer. The developer sums up the idea in one line: low-rise homes around a private garden in Abbasağa, between Nişantaşı and the Bosphorus.',
          '## A garden at the centre',
          'The project brings together 295 homes in 10 low-rise blocks designed by İki Design Group, with interiors by Metex Design. The blocks, lettered A to J, are set around a landscaped central garden by Spiga, with green spaces between every block, a cascading ornamental pool and a biological pool, pergolas, private garden lounges, a viewing terrace and a children’s play area.',
          'Residents share 900 m² of facilities: an indoor swimming pool, a fully equipped fitness centre and studio, a sauna, a steam room, a Turkish bath and massage rooms. The site is protected by 24-hour camera surveillance and security staff.',
          '## From 1+1 to a duplex penthouse',
          'The homes range from 1+1 to 4+1. A 1+1, offered in four plan types, measures 49.90 to 56.80 m² gross and 42.40 to 47.80 m² net; 2+1 homes, some of them duplexes with private terraces, range from 97.80 to 109.20 m² gross and 82.20 to 95.20 m² net; a 3+1 measures 160.80 m² gross and 141.90 m² net, or 166.10 m² and 142.70 m² as a duplex; and a 4+1 measures 181.80 m² gross and 159.40 m² net. At the top, a 5.5+2 duplex penthouse of 282.20 m² gross and 224.30 m² net has a 129.7 m² roof terrace, and several upper-floor homes open onto rooftop terraces. Every home has its own storage room, and the sample interiors show a calm living and dining room and a master bedroom with balcony doors.',
          '## Abbasağa and its surroundings',
          'Abbasağa Park is 600 m away and Ihlamur Pavilion 700 m. City’s Nişantaşı is 1.3 km away, Acıbadem Fulya Hospital and İTÜ’s Maçka campus 1.4 km, Yıldız Technical University 1.5 km and the American Hospital 1.6 km. Maçka Park is 2 km away, Yıldız Park 2.3 km, Zorlu Center 2.7 km, Akmerkez 4.2 km and Kanyon 5.3 km.',
          'Referans projects are offered with a payment plan of 40% down and the balance over 24 to 36 months, and the project may be eligible for [Turkish citizenship](/citizenship) under the programme’s conditions. Buyers abroad can begin with a private video tour with HADARA Real Estate to compare plan types and floors, then visit Istanbul to see the site and the sample homes.',
          'Floor plans, availability and viewing requests for Referans Beşiktaş are on the HADARA Real Estate website.',
        ],
        image: image('referans-besiktas-garden'),
        imageAlt: 'The central garden of Referans Beşiktaş between its low-rise blocks at dusk',
        imageCredit: credit.kiler.en,
        facts: [
          ['295', 'Homes in 10 low-rise blocks'],
          ['900 m²', 'Shared facilities with an indoor pool and spa'],
          ['Jan 2027', 'Planned delivery, according to the developer'],
        ],
        gallery: [
          {
            src: image('referans-besiktas-pool'),
            alt: 'Ornamental pool with fountains in the Referans Beşiktaş garden',
          },
          {
            src: image('referans-besiktas-living-room'),
            alt: 'Sample living and dining room at Referans Beşiktaş',
          },
        ],
        cta: {
          title: 'Discover Referans Beşiktaş',
          text: 'Floor plans, availability and viewing requests are on the HADARA Real Estate website.',
          label: 'View the project',
          href: referansBesiktasPage(false),
        },
      },
      ar: {
        title: 'ريفيرانس بشكتاش: مساكن منخفضة الارتفاع حول حديقة في عباس آغا',
        seoTitle: 'ريفيرانس بشكتاش في عباس آغا بإسطنبول',
        description:
          'ريفيرانس بشكتاش من Kiler GYO وفق نموذج تقاسم الإيرادات مع توكي: 10 مبانٍ منخفضة حول حديقة مركزية في عباس آغا، من 1+1 حتى بنتهاوس 5.5+2، والتسليم في 2027.',
        body: [
          'يرتفع ريفيرانس بشكتاش (Referans Beşiktaş) في حي عباس آغا، أحد أكثر أحياء بشكتاش مركزيةً، على بُعد دقائق من نيشانتاشي وساحل البوسفور وحديقة يلدز ومركز بشكتاش. تطوّره شركة Kiler GYO، شركة الاستثمار العقاري المدرجة في البورصة وصاحبة برج إسطنبول سافاير، وفق [نموذج تقاسم الإيرادات مع توكي](/blog/emlak-konut-vs-toki)، إدارة الإسكان الحكومية. وحضارة العقارية، إحدى شركات مجموعة باي حضارة، هي شريكه التسويقي.',
          'وبحسب كتالوج المطوّر، تُودَع دفعات المشترين في حسابات ضمان لدى توكي. والمشروع قيد الإنشاء، والبيع جارٍ فيه، والتسليم مخطّط في يناير 2027 بحسب المطوّر. ويلخّص المطوّر الفكرة في سطر واحد: مساكن منخفضة الارتفاع حول حديقة خاصة في عباس آغا، بين نيشانتاشي والبوسفور.',
          '## حديقة في القلب',
          'يضم المشروع 295 مسكناً في 10 مبانٍ منخفضة الارتفاع صمّمتها İki Design Group، وصمّمت Metex Design ديكوراتها الداخلية. وتلتف المباني، المرقّمة بالأحرف من A إلى J، حول حديقة مركزية نسّقتها Spiga، مع مساحات خضراء بين المباني كلها، وحوض زينة متدرّج وحوض بيولوجي، وعرائش، وجلسات حدائق خاصة، وشرفة مطلّة، ومنطقة ألعاب للأطفال.',
          'ويتشارك السكان 900 م² من المرافق: مسبحاً داخلياً، ونادياً رياضياً مجهّزاً بالكامل واستوديو، وساونا، وغرفة بخار، وحمّاماً تركياً، وغرف تدليك. ويحمي الموقعَ نظامُ مراقبة بالكاميرات وفريق أمن على مدار الساعة.',
          '## من 1+1 إلى بنتهاوس دوبلكس',
          'تتراوح المساكن بين 1+1 و4+1. تبلغ المساحة الإجمالية لشقة 1+1، المتاحة بأربعة مخططات، بين 49.90 و56.80 م² والصافية بين 42.40 و47.80 م²، ولشقق 2+1، ومنها شقق دوبلكس بتراسات خاصة، بين 97.80 و109.20 م² إجمالية و82.20 و95.20 م² صافية، ولشقة 3+1 نحو 160.80 م² إجمالية و141.90 م² صافية، أو 166.10 م² و142.70 م² بنظام الدوبلكس، ولشقة 4+1 نحو 181.80 م² إجمالية و159.40 م² صافية. وفي الأعلى بنتهاوس دوبلكس 5.5+2 بمساحة إجمالية 282.20 م² وصافية 224.30 م²، مع تراس سطح مساحته 129.7 م²، فيما تنفتح عدة مساكن في الطوابق العليا على تراسات سطح. ولكل مسكن مخزنه الخاص، وتعرض الشقق النموذجية صالوناً وغرفة طعام بأجواء هادئة وغرفة نوم رئيسية بأبواب تفتح على الشرفة.',
          '## عباس آغا ومحيطها',
          'تبعد حديقة عباس آغا 600 م، وقصر الإهلامور 700 م. ويبعد مركز سيتيز نيشانتاشي 1.3 كم، ومستشفى أجيبادم فولية وحرم جامعة إسطنبول التقنية في ماتشكا 1.4 كم، وجامعة يلدز التقنية 1.5 كم، والمستشفى الأمريكي 1.6 كم. أما حديقة ماتشكا فتبعد 2 كم، وحديقة يلدز 2.3 كم، وزورلو سنتر 2.7 كم، وأكمركز 4.2 كم، وكانيون 5.3 كم.',
          'وتُطرح مشاريع ريفيرانس بخطة سداد بدفعة أولى بنسبة ⁦40%⁩ والباقي على مدى 24 إلى 36 شهراً، وقد يكون المشروع مؤهلاً للحصول على [الجنسية التركية](/citizenship) وفق شروط البرنامج. ويمكن للمشترين من خارج تركيا البدء بجولة فيديو خاصة مع حضارة العقارية للمقارنة بين المخططات والطوابق، ثم زيارة إسطنبول لمعاينة الموقع والشقق النموذجية.',
          'المخططات والوحدات المتاحة وطلبات المعاينة الخاصة بريفيرانس بشكتاش على موقع حضارة العقارية.',
        ],
        image: image('referans-besiktas-garden'),
        imageAlt: 'الحديقة المركزية في ريفيرانس بشكتاش بين المباني المنخفضة عند الغروب',
        imageCredit: credit.kiler.ar,
        facts: [
          ['295', 'مسكناً في 10 مبانٍ منخفضة الارتفاع'],
          ['900 م²', 'مرافق مشتركة بمسبح داخلي وسبا'],
          ['يناير 2027', 'موعد التسليم المخطّط بحسب المطوّر'],
        ],
        gallery: [
          {
            src: image('referans-besiktas-pool'),
            alt: 'حوض زينة بنوافير في حديقة ريفيرانس بشكتاش',
          },
          {
            src: image('referans-besiktas-living-room'),
            alt: 'صالون وغرفة طعام نموذجيان في ريفيرانس بشكتاش',
          },
        ],
        cta: {
          title: 'اكتشف ريفيرانس بشكتاش',
          text: 'المخططات والوحدات المتاحة وطلبات المعاينة على موقع حضارة العقارية.',
          label: 'عرض المشروع',
          href: referansBesiktasPage(true),
        },
      },
      tr: {
        title: 'Referans Beşiktaş: Abbasağa’da bahçe çevresinde az katlı konutlar',
        seoTitle: 'Referans Beşiktaş Abbasağa konutları',
        description:
          'Kiler GYO’nun TOKİ hasılat paylaşımı modeliyle geliştirdiği Referans Beşiktaş: Abbasağa’da merkezi bahçe çevresinde 10 az katlı blok, 1+1’den 5.5+2 çatı dubleksine.',
        body: [
          'Referans Beşiktaş, Beşiktaş’ın en merkezi mahallelerinden Abbasağa’da; Nişantaşı’na, Boğaz kıyısına, Yıldız Parkı’na ve Beşiktaş merkezine birkaç dakika mesafede yükseliyor. Proje, İstanbul Sapphire’ın arkasındaki borsada işlem gören gayrimenkul yatırım şirketi Kiler GYO tarafından, [TOKİ’nin hasılat paylaşımı modeliyle](/blog/emlak-konut-vs-toki) geliştiriliyor. BYHADARA Group şirketlerinden HADARA Real Estate projenin pazarlama ortağıdır.',
          'Geliştiricinin kataloğuna göre alıcıların ödemeleri TOKİ teminat hesaplarına yapılıyor. Proje inşaat aşamasında, satışlar sürüyor ve geliştiriciye göre teslim Ocak 2027’de planlanıyor. Geliştirici fikri tek cümleyle özetliyor: Nişantaşı ile Boğaz arasında, Abbasağa’da özel bir bahçe çevresinde az katlı konutlar.',
          '## Merkezde bir bahçe',
          'Proje, İki Design Group’un tasarladığı, iç mimarisi Metex Design’a ait 10 az katlı blokta 295 konutu bir araya getiriyor. A’dan J’ye harflendirilen bloklar Spiga’nın peyzajını yaptığı merkezi bahçenin çevresinde konumlanıyor; her blok arasında yeşil alanlar, kademeli süs havuzu ve biyolojik havuz, pergolalar, özel bahçe oturma alanları, seyir terası ve çocuk oyun alanı bulunuyor.',
          'Sakinler 900 m²’lik ortak tesisleri paylaşıyor: kapalı yüzme havuzu, tam donanımlı fitness merkezi ve stüdyo, sauna, buhar odası, Türk hamamı ve masaj odaları. Alan 7/24 kamera sistemi ve güvenlik personeliyle korunuyor.',
          '## 1+1’den çatı dubleksine',
          'Konutlar 1+1’den 4+1’e uzanıyor. dört farklı planı olan 1+1 daireler 49,90–56,80 m² brüt ve 42,40–47,80 m² net; bir kısmı özel teraslı dubleks olan 2+1 daireler 97,80–109,20 m² brüt ve 82,20–95,20 m² net; 3+1 daire 160,80 m² brüt ve 141,90 m² net, dubleks olarak 166,10 m² ve 142,70 m²; 4+1 daire ise 181,80 m² brüt ve 159,40 m² net. En üstte 282,20 m² brüt ve 224,30 m² net, 129,7 m² çatı teraslı 5.5+2 dubleks çatı katı yer alıyor; üst katlardaki birçok konut da çatı teraslarına açılıyor. Her konutun kendine ait deposu var; örnek daireler sakin bir salon ve yemek alanı ile balkona açılan ebeveyn yatak odasını gösteriyor.',
          '## Abbasağa ve çevresi',
          'Abbasağa Parkı 600 m, Ihlamur Kasrı 700 m uzaklıkta. City’s Nişantaşı 1,3 km, Acıbadem Fulya Hastanesi ve İTÜ Maçka kampüsü 1,4 km, Yıldız Teknik Üniversitesi 1,5 km, Amerikan Hastanesi 1,6 km mesafede. Maçka Parkı 2 km, Yıldız Parkı 2,3 km, Zorlu Center 2,7 km, Akmerkez 4,2 km ve Kanyon 5,3 km uzaklıkta.',
          'Referans projeleri %40 peşinat ve kalanı 24 ila 36 ayda ödenen bir planla sunuluyor; proje, program koşulları çerçevesinde [Türk vatandaşlığına](/citizenship) uygun olabilir. Yurt dışındaki alıcılar HADARA Real Estate ile özel bir video turla plan tiplerini ve katları karşılaştırabilir, ardından alanı ve örnek daireleri görmek için İstanbul’a gelebilir.',
          'Referans Beşiktaş’ın kat planları, satılık birimleri ve ziyaret talepleri HADARA Real Estate web sitesinde.',
        ],
        image: image('referans-besiktas-garden'),
        imageAlt: 'Alacakaranlıkta az katlı bloklar arasındaki Referans Beşiktaş merkezi bahçesi',
        imageCredit: credit.kiler.tr,
        facts: [
          ['295', '10 az katlı blokta konut'],
          ['900 m²', 'Kapalı havuz ve spa içeren ortak tesisler'],
          ['Ocak 2027', 'Geliştiriciye göre planlanan teslim'],
        ],
        gallery: [
          {
            src: image('referans-besiktas-pool'),
            alt: 'Referans Beşiktaş bahçesinde fıskiyeli süs havuzu',
          },
          {
            src: image('referans-besiktas-living-room'),
            alt: 'Referans Beşiktaş’ta örnek salon ve yemek alanı',
          },
        ],
        cta: {
          title: 'Referans Beşiktaş’ı keşfedin',
          text: 'Kat planları, satılık birimler ve ziyaret talepleri HADARA Real Estate web sitesinde.',
          label: 'Projeyi görüntüleyin',
          href: referansBesiktasPage(false),
        },
      },
    },
  },
  {
    slug: 'vadi-panorama-basaksehir',
    category: 'real-estate',
    status: 'published',
    approved: true,
    publishedAt: '2026-12-04',
    company: 'real-estate',
    related: ['vadi-panorama', 'mesa-yenikent', 'gokturk-kemer-evleri'],
    translations: {
      en: {
        title: 'Vadi Panorama: homes and villas in a green valley of Başakşehir',
        seoTitle: 'Vadi Panorama, Başakşehir: homes and villas',
        description:
          'Vadi Panorama in Başakşehir, with the Emlak Konut guarantee: 268 homes from 2+1 to 5+1, including 12 detached villas with gardens, and delivery in December 2028.',
        body: [
          'Vadi Panorama is being built in a green valley of [Başakşehir](/blog/basaksehir-district-guide), between Kayaşehir Nation’s Garden and Şamlar Nature Park, with the northern forests of Istanbul on one side and the city on the other. It is delivered with the guarantee of Emlak Konut and built in partnership with Binbay and Enam. HADARA Real Estate, a BYHADARA Group company, is its marketing partner.',
          '[Emlak Konut](/blog/emlak-konut-vs-toki) is the listed real estate investment company whose main shareholder is TOKİ, Türkiye’s public housing administration. The developer sums up the project in one line: a green valley in Başakşehir, with the Emlak Konut guarantee.',
          '## Apartments, garden homes and villas',
          'The project brings together 268 homes and 26 shops. Apartments range from 2+1 to 5+1, many with private garden use or wide terraces, and 12 detached villas of 5+1 rise over three floors, each with its own garden. Towers, terraced low-rise blocks and the villa lane are set around a central garden, and the garden-floor homes open onto private lawns. The address is Kayabaşı, in Başakşehir.',
          'By the developer’s plans, a 2+1 measures about 126 to 129 m² gross and 79 to 80 m² net; a 3+1, in four plan types, 158 to 194 m² gross and 100 to 124 m² net; a 4+1, around 201 to 205 m² gross and 130 to 134 m² net; and a 5+1 apartment, 251.41 m² gross and 180.82 m² net. Each 5+1 villa, planned over a basement, a ground floor and a first floor, offers 268.49 m² gross and 210.05 m² net, with a garden of about 175 to 249 m².',
          '## Finishes inside every home',
          'Every home comes with a smart home system in all rooms, electric shutters, wind-resistant window frames, A+ built-in kitchen appliances and underfloor heating. Floors are in high-quality ceramic, bathrooms are fully tiled, kitchen worktops are ceramic, and doors and furniture have a silk-matt lacquer. Ceilings rise to 2.90 metres, and each bathroom includes a private Turkish bath, a hamam basin within the home. Around the homes, swimming pools, sports areas, children’s play areas and wide landscaped gardens are designed for every age, and a walking track loops through the central garden.',
          '## Location and buying',
          'Kayaşehir Merkez metro station on the M3 line, Başakşehir City Square and Başakşehir Çam and Sakura City Hospital are nearby, as are the Atatürk Olympic Stadium and Mall of Istanbul, with direct links to the TEM motorway, the North Marmara Motorway and the road to Istanbul Airport. The setting brings together what buyers often weigh against each other: green space around the home and fast links to the rest of the city.',
          'The project is under construction, with delivery scheduled for December 2028 and a payment plan of 40% down and the balance over 48 months. Buyers abroad can begin with a private video tour with HADARA Real Estate to compare apartments, garden homes and villas, then visit Istanbul to see the site.',
          'Floor plans, availability and viewing requests for Vadi Panorama are on the HADARA Real Estate website.',
        ],
        image: image('vadi-panorama-valley'),
        imageAlt: 'Vadi Panorama towers and terraced blocks above the valley at dusk',
        imageCredit: credit.vadi.en,
        facts: [
          ['268', 'Homes from 2+1 to 5+1, plus 26 shops'],
          ['12 villas', '5+1 over three floors, each with a garden'],
          ['Dec 2028', 'Scheduled delivery'],
        ],
        gallery: [
          {
            src: image('vadi-panorama-garden-terrace'),
            alt: 'Garden-floor homes at Vadi Panorama with private lawns',
          },
          {
            src: image('vadi-panorama-hamam'),
            alt: 'Private hamam basin inside a Vadi Panorama bathroom',
          },
        ],
        cta: {
          title: 'Discover Vadi Panorama',
          text: 'Floor plans, availability and viewing requests are on the HADARA Real Estate website.',
          label: 'View the project',
          href: vadiPanoramaPage(false),
        },
      },
      ar: {
        title: 'وادي بانوراما: شقق وفلل في وادٍ أخضر بباشاك شهير',
        seoTitle: 'وادي بانوراما في باشاك شهير بإسطنبول',
        description:
          'وادي بانوراما في باشاك شهير بضمانة إملاك كونوت: 268 مسكناً من 2+1 إلى 5+1، منها 12 فيلا مستقلة بحدائق خاصة، والتسليم مقرّر في ديسمبر 2028.',
        body: [
          'يُشيَّد مشروع وادي بانوراما (Vadi Panorama) في وادٍ أخضر بمنطقة [باشاك شهير](/blog/basaksehir-district-guide)، بين حديقة الأمة في كايا شهير ومنتزه شاملار الطبيعي، حيث غابات إسطنبول الشمالية من جهة والمدينة من الجهة الأخرى. ويُنفَّذ بضمانة إملاك كونوت وبالشراكة مع شركتَي بينباي وإنام. وحضارة العقارية، إحدى شركات مجموعة باي حضارة، هي شريكه التسويقي.',
          'و[إملاك كونوت](/blog/emlak-konut-vs-toki) شركة استثمار عقاري مدرجة في البورصة، مساهمها الرئيسي إدارة الإسكان الجماعي الحكومية توكي (TOKİ). ويلخّص المطوّر المشروع في سطر واحد: وادٍ أخضر في باشاك شهير، بضمانة إملاك كونوت.',
          '## شقق ومساكن بحدائق وفلل',
          'يضم المشروع 268 مسكناً و26 محلاً تجارياً. وتتراوح الشقق بين 2+1 و5+1، وكثير منها بحديقة خاصة أو بتراسات واسعة، إلى جانب 12 فيلا مستقلة بنظام 5+1 على ثلاثة طوابق، لكل منها حديقتها الخاصة. وتلتف الأبراج والمباني المنخفضة المتدرّجة وممر الفلل حول حديقة مركزية، فيما تنفتح مساكن الطابق الأرضي على حدائق خاصة. ويقع المشروع في حي كاياباشي بباشاك شهير.',
          'وبحسب مخططات المطوّر، تبلغ المساحة الإجمالية لشقة 2+1 نحو 126 إلى 129 م² والصافية بين 79 و80 م²، ولشقة 3+1، المتاحة بأربعة مخططات، بين 158 و194 م² إجمالية وبين 100 و124 م² صافية، ولشقة 4+1 نحو 201 إلى 205 م² إجمالية وبين 130 و134 م² صافية، ولشقة 5+1 نحو 251.41 م² إجمالية و180.82 م² صافية. أما كل فيلا 5+1، الموزّعة على طابق سفلي وطابق أرضي وطابق أول، فمساحتها الإجمالية 268.49 م² والصافية 210.05 م²، مع حديقة تتراوح بين 175 و249 م² تقريباً.',
          '## تشطيبات في كل مسكن',
          'يأتي كل مسكن بنظام منزل ذكي في جميع الغرف، وستائر كهربائية، ونوافذ عازلة للرياح، وأجهزة مطبخ مدمجة بتصنيف A+، وتدفئة أرضية. والأرضيات من السيراميك عالي الجودة، والحمّامات مكسوّة بالكامل، وأسطح المطبخ من السيراميك، والأبواب والأثاث بطلاء حريري مطفأ. ويبلغ ارتفاع الأسقف 2.90 متر، ويضم كل حمّام حمّاماً تركياً خاصاً بحوضه داخل المسكن. وحول المساكن مسابح وملاعب رياضية ومناطق لعب للأطفال وحدائق منسّقة واسعة صُمّمت لجميع الأعمار، ويلتف مسار للمشي داخل الحديقة المركزية.',
          '## الموقع والشراء',
          'تقع بالقرب من المشروع محطة مترو كايا شهير المركزية على خط M3، وساحة باشاك شهير، ومستشفى باشاك شهير تشام وساكورا الجامعي، وكذلك ملعب أتاتورك الأولمبي ومول أوف إسطنبول، مع وصول مباشر إلى طريق TEM السريع وطريق شمال مرمرة السريع والطريق إلى مطار إسطنبول. ويجمع هذا الموقع بين أمرين كثيراً ما يوازن المشتري بينهما: المساحات الخضراء حول المنزل وسهولة الوصول إلى بقية المدينة.',
          'والمشروع قيد الإنشاء، والتسليم مقرَّر في ديسمبر 2028، مع خطة دفع بدفعة أولى نسبتها ⁦40%⁩ والباقي على 48 شهراً. ويمكن للمشترين من خارج تركيا البدء بجولة فيديو خاصة مع حضارة العقارية للمقارنة بين الشقق والمساكن ذات الحدائق والفلل، ثم زيارة إسطنبول لمعاينة الموقع.',
          'المخططات والوحدات المتاحة وطلبات المعاينة الخاصة بوادي بانوراما على موقع حضارة العقارية.',
        ],
        image: image('vadi-panorama-valley'),
        imageAlt: 'أبراج وادي بانوراما ومبانيها المتدرّجة فوق الوادي عند الغروب',
        imageCredit: credit.vadi.ar,
        facts: [
          ['268', 'مسكناً من 2+1 إلى 5+1، و26 محلاً تجارياً'],
          ['12 فيلا', 'بنظام 5+1 على ثلاثة طوابق، لكل منها حديقة'],
          ['ديسمبر 2028', 'موعد التسليم المقرّر'],
        ],
        gallery: [
          {
            src: image('vadi-panorama-garden-terrace'),
            alt: 'مساكن الطابق الأرضي في وادي بانوراما بحدائق خاصة',
          },
          {
            src: image('vadi-panorama-hamam'),
            alt: 'حوض الحمّام التركي الخاص داخل أحد حمّامات وادي بانوراما',
          },
        ],
        cta: {
          title: 'اكتشف وادي بانوراما',
          text: 'المخططات والوحدات المتاحة وطلبات المعاينة على موقع حضارة العقارية.',
          label: 'عرض المشروع',
          href: vadiPanoramaPage(true),
        },
      },
      tr: {
        title: 'Vadi Panorama: Başakşehir’de yeşil bir vadide daire ve villalar',
        seoTitle: 'Vadi Panorama Evleri Başakşehir: daire ve villa',
        description:
          'Başakşehir’de Vadi Panorama Evleri, Emlak Konut güvencesiyle: bahçeli 12 müstakil villa dahil 2+1’den 5+1’e 268 konut; teslim Aralık 2028’de planlanıyor.',
        body: [
          'Vadi Panorama, [Başakşehir’de](/blog/basaksehir-district-guide) yeşil bir vadide, Kayaşehir Millet Bahçesi ile Şamlar Tabiat Parkı arasında, bir yanda İstanbul’un kuzey ormanları, diğer yanda şehir olacak şekilde yükseliyor. Proje Emlak Konut güvencesiyle, Binbay ve Enam iş birliğiyle inşa ediliyor. BYHADARA Group şirketlerinden HADARA Real Estate projenin pazarlama ortağıdır.',
          '[Emlak Konut](/blog/emlak-konut-vs-toki), ana hissedarı Türkiye’nin kamu konut idaresi TOKİ olan, borsada işlem gören bir gayrimenkul yatırım şirketidir. Geliştirici projeyi tek cümleyle özetliyor: Başakşehir’de, Emlak Konut güvencesiyle yeşil bir vadi.',
          '## Daireler, bahçeli konutlar ve villalar',
          'Proje 268 konut ve 26 dükkânı bir araya getiriyor. Daireler 2+1’den 5+1’e uzanıyor; birçoğu özel bahçe kullanımlı ya da geniş teraslı. Bunlara her biri kendi bahçesine sahip, üç katlı 12 adet 5+1 müstakil villa ekleniyor. Kuleler, kademeli az katlı bloklar ve villa sokağı merkezi bir bahçenin çevresinde konumlanıyor; bahçe katı konutları özel çimenlere açılıyor. Adres Başakşehir, Kayabaşı.',
          'Geliştiricinin planlarına göre 2+1 daireler yaklaşık 126–129 m² brüt ve 79–80 m² net; dört farklı planı olan 3+1 daireler 158–194 m² brüt ve 100–124 m² net; 4+1 daireler yaklaşık 201–205 m² brüt ve 130–134 m² net; 5+1 daire ise 251,41 m² brüt ve 180,82 m² net. Bodrum, zemin ve birinci kattan oluşan her 5+1 villa 268,49 m² brüt ve 210,05 m² net alan sunuyor; bahçesi yaklaşık 175–249 m².',
          '## Her konutta aynı donanım',
          'Her konut; tüm odalarda akıllı ev sistemi, elektrikli panjur, rüzgâra dayanıklı pencere doğramaları, A+ ankastre mutfak cihazları ve yerden ısıtmayla geliyor. Zeminler birinci kalite seramik, banyolar tamamen fayanslı, mutfak tezgâhları seramik; kapı ve mobilyalar ipek mat lake. Tavan yüksekliği 2,90 metre ve her banyoda konutun içinde kurnalı özel bir Türk hamamı bulunuyor. Konutların çevresinde her yaşa göre tasarlanmış yüzme havuzları, spor alanları, çocuk oyun alanları ve geniş peyzajlı bahçeler yer alıyor; merkezi bahçede bir yürüyüş parkuru dolaşıyor.',
          '## Konum ve satın alma',
          'M3 hattındaki Kayaşehir Merkez metro istasyonu, Başakşehir Kent Meydanı ve Başakşehir Çam ve Sakura Şehir Hastanesi yakında; Atatürk Olimpiyat Stadı ve Mall of Istanbul da yakın mesafede. TEM otoyolu, Kuzey Marmara Otoyolu ve İstanbul Havalimanı yoluna doğrudan bağlantı var. Bu konum, alıcıların çoğu zaman birbirine karşı tarttığı iki şeyi bir araya getiriyor: evin çevresinde yeşil alan ve şehrin geri kalanına hızlı ulaşım.',
          'Proje inşaat aşamasında; teslim Aralık 2028’de planlanıyor, ödeme planı %40 peşinat ve kalanı 48 ay. Yurt dışındaki alıcılar daire, bahçeli konut ve villaları karşılaştırmak için HADARA Real Estate ile özel bir video turla başlayabilir, ardından alanı görmek için İstanbul’a gelebilir.',
          'Vadi Panorama’nın kat planları, satılık birimleri ve ziyaret talepleri HADARA Real Estate web sitesinde.',
        ],
        image: image('vadi-panorama-valley'),
        imageAlt: 'Alacakaranlıkta vadinin üzerinde Vadi Panorama kuleleri ve kademeli blokları',
        imageCredit: credit.vadi.tr,
        facts: [
          ['268', '2+1’den 5+1’e konut ve 26 dükkân'],
          ['12 villa', 'Üç katlı 5+1, her biri bahçeli'],
          ['Aralık 2028', 'Planlanan teslim'],
        ],
        gallery: [
          {
            src: image('vadi-panorama-garden-terrace'),
            alt: 'Vadi Panorama’da özel çimenli bahçe katı konutları',
          },
          {
            src: image('vadi-panorama-hamam'),
            alt: 'Vadi Panorama banyosunda konuta özel hamam kurnası',
          },
        ],
        cta: {
          title: 'Vadi Panorama’yı keşfedin',
          text: 'Kat planları, satılık birimler ve ziyaret talepleri HADARA Real Estate web sitesinde.',
          label: 'Projeyi görüntüleyin',
          href: vadiPanoramaPage(false),
        },
      },
    },
  },
  {
    slug: 'casablu-vadi-beylikduzu',
    category: 'real-estate',
    status: 'published',
    approved: true,
    publishedAt: '2026-12-07',
    company: 'real-estate',
    related: ['casablu-vadi', 'diamond-marin', 'lotus-koru-2'],
    translations: {
      en: {
        title: 'CasaBlu Vadi: 71 homes where the valley meets the sea in Beylikdüzü',
        seoTitle: 'CasaBlu Vadi, Beylikdüzü: homes by the sea',
        description:
          'CasaBlu Vadi in Beylikdüzü: a boutique project of 71 homes from 2+1 to 6+1 in seven blocks, 300 m from the sea, by Mutlu İnşaat, with delivery in November 2027.',
        body: [
          'CasaBlu Vadi stands in [Beylikdüzü](/blog/beylikduzu-district-guide), at the point where Yaşam Vadisi, the district’s green valley park, meets the Sea of Marmara on the western side of Istanbul. It is a boutique project of only 71 homes in seven blocks, developed by Mutlu İnşaat, and HADARA Real Estate, a BYHADARA Group company, is its marketing partner.',
          'Mutlu İnşaat was founded in 1974 and builds its projects with its own capital. For CasaBlu Vadi it chose modern horizontal architecture: seven low-rise blocks around a landscaped central garden, so that every family enjoys a calm and private setting rather than the scale of a large estate. The developer sums up the idea in one line: where the sea meets the valley.',
          '## Homes from 2+1 to 6+1',
          'Homes range from 2+1 to 6+1 and open onto panoramic views of the sea and the valley. The upper floors have sea-view terraces, the ground level has garden floors, and the largest 6+1 residences spread over two levels with a roof floor and generous terraces. The project covers 17,263 m² of total construction area. The developer’s visualisations show living rooms opening onto sea-view terraces, kitchens and dining areas facing the water, and bedrooms with sea views and walk-in wardrobes.',
          'By the developer’s catalogue, a 2+1 comes in seven plan types, from 102.51 to 192.56 m² gross and 56.80 to 98.25 m² net. A 3+1 comes in thirteen plan types, from 155.94 to 250.92 m² gross and 100 to 148.15 m² net, and a 4+1 in nine, from 194.15 to 382.87 m² gross and 126.25 to 223.15 m² net. A 5+1 over two floors offers 220.40 m² net with a 21.50 m² garden, and the two 6+1 plan types 215.40 to 240.85 m² net.',
          '## Gardens and residents’ facilities',
          'The landscaped gardens have children’s play areas, walking paths, a cycling track running through the site and quiet seating corners, with a garden pavilion between the blocks. Residents’ facilities include an indoor swimming pool, a modern fitness centre, a Turkish bath, a sauna and a spa, together with an entrance lobby, a spacious car park and high-level security throughout the site.',
          '## Location and buying',
          'Yaşam Vadisi is only 50 metres away, the sea 300 metres and the beach 500 metres, about two minutes on foot. West Istanbul Marina, with its cafés along the water, is 5 minutes by car, a Migros shopping mall 10 minutes, the Metrobüs and the E-5 highway 11 minutes, MarmaraPark Mall 13 minutes and Ambarlı Port 15 minutes. The valley park, the sea and the main roads of western Istanbul are all a few minutes from home.',
          'The project is under construction, with delivery scheduled for November 2027, and the developer offers instalment plans. It may be eligible for [Turkish citizenship](/citizenship) under the programme’s conditions. Buyers abroad can begin with a private video tour with HADARA Real Estate to compare plans and views, then visit Istanbul to see the site.',
          'Floor plans, current payment terms, availability and viewing requests for CasaBlu Vadi are on the HADARA Real Estate website.',
        ],
        image: image('casablu-vadi-valley-sea'),
        imageAlt:
          'CasaBlu Vadi between Yaşam Vadisi and the Sea of Marmara, with Ambarlı in the distance',
        imageCredit: credit.mutlu.en,
        facts: [
          ['71', 'Homes from 2+1 to 6+1 in seven blocks'],
          ['300 m', 'To the sea, and 50 m to Yaşam Vadisi'],
          ['Nov 2027', 'Scheduled delivery'],
        ],
        gallery: [
          {
            src: image('casablu-vadi-terrace'),
            alt: 'CasaBlu Vadi terrace with a sea view at sunset',
          },
          {
            src: image('casablu-vadi-pool'),
            alt: 'CasaBlu Vadi indoor swimming pool',
          },
        ],
        cta: {
          title: 'Discover CasaBlu Vadi',
          text: 'Floor plans, availability and viewing requests are on the HADARA Real Estate website.',
          label: 'View the project',
          href: casabluVadiPage(false),
        },
      },
      ar: {
        title: 'كازا بلو وادي: 71 مسكناً حيث يلتقي الوادي بالبحر في بيليكدوزو',
        seoTitle: 'كازا بلو وادي في بيليكدوزو بإسطنبول',
        description:
          'كازا بلو وادي في بيليكدوزو: مشروع بوتيكي من 71 مسكناً من 2+1 إلى 6+1 في سبعة مبانٍ، على بُعد 300 متر من البحر، من تطوير موتلو إنشاءات، والتسليم في نوفمبر 2027.',
        body: [
          'يقع مشروع كازا بلو وادي (CasaBlu Vadi) في [بيليكدوزو](/blog/beylikduzu-district-guide)، عند النقطة التي يلتقي فيها وادي الحياة (Yaşam Vadisi)، المتنزّه الأخضر في المنطقة، ببحر مرمرة في الجهة الغربية من إسطنبول. وهو مشروع بوتيكي يضم 71 مسكناً فقط في سبعة مبانٍ، من تطوير شركة موتلو إنشاءات، وحضارة العقارية، إحدى شركات مجموعة باي حضارة، هي شريكه التسويقي.',
          'تأسست موتلو إنشاءات عام 1974، وتنفّذ مشاريعها برأس مالها الخاص. واختارت لكازا بلو وادي عمارة أفقية حديثة: سبعة مبانٍ منخفضة حول حديقة مركزية منسّقة، لتنعم كل عائلة بأجواء هادئة وخاصة بعيداً عن ضخامة المجمّعات الكبيرة. ويلخّص المطوّر الفكرة في سطر واحد: حيث يلتقي البحر بالوادي.',
          '## مساكن من 2+1 إلى 6+1',
          'تتراوح المساكن بين 2+1 و6+1، وتنفتح على إطلالات بانورامية على البحر والوادي. ففي الطوابق العليا تراسات بإطلالة بحرية، وفي الطابق الأرضي مساكن بحدائق، فيما تمتد أكبر مساكن 6+1 على مستويين مع طابق السطح وتراسات واسعة. وتبلغ مساحة البناء الإجمالية للمشروع 17,263 م². وتُظهر تصاميم المطوّر غرف معيشة تنفتح على تراسات مطلّة على البحر، ومطابخ وأماكن طعام تواجه الماء، وغرف نوم بإطلالة بحرية وغرف ملابس.',
          'وبحسب كتالوج المطوّر، تأتي شقة 2+1 بسبعة مخططات، بمساحة إجمالية بين 102.51 و192.56 م² وصافية بين 56.80 و98.25 م². وتأتي شقة 3+1 بثلاثة عشر مخططاً، بمساحة إجمالية بين 155.94 و250.92 م² وصافية بين 100 و148.15 م²، وشقة 4+1 بتسعة مخططات، بمساحة إجمالية بين 194.15 و382.87 م² وصافية بين 126.25 و223.15 م². أما شقة 5+1 الموزّعة على طابقين فمساحتها الصافية 220.40 م² مع حديقة مساحتها 21.50 م²، ويقدّم مخططا 6+1 مساحة صافية بين 215.40 و240.85 م².',
          '## الحدائق ومرافق السكان',
          'تضم الحدائق المنسّقة مناطق لعب للأطفال وممرات للمشي ومساراً للدراجات يخترق المشروع وزوايا هادئة للاستراحة، مع جناح في الحديقة بين المباني. وتشمل مرافق السكان مسبحاً داخلياً، وصالة رياضية حديثة، وحمّاماً تركياً، وساونا، وسبا، إلى جانب ردهة استقبال ومرآب واسع للسيارات وحراسة أمنية عالية المستوى في أرجاء المشروع.',
          '## الموقع والشراء',
          'يبعد وادي الحياة 50 متراً فقط، والبحر 300 متر، والشاطئ 500 متر، أي نحو دقيقتين سيراً. وتبعد مارينا غرب إسطنبول بمقاهيها المطلّة على الماء 5 دقائق بالسيارة، ومركز ميغروس التجاري 10 دقائق، والمتروبوس وطريق E-5 إحدى عشرة دقيقة، ومرمرة بارك مول 13 دقيقة، وميناء أمبارلي 15 دقيقة. وهكذا يجتمع المتنزّه والبحر والطرق الرئيسية في غرب إسطنبول على بُعد دقائق من المنزل.',
          'والمشروع قيد الإنشاء، والتسليم مقرّر في نوفمبر 2027، ويقدّم المطوّر خطط دفع بالتقسيط. وقد يكون مؤهلاً للحصول على [الجنسية التركية](/citizenship) وفق شروط البرنامج. ويمكن للمشترين من خارج تركيا البدء بجولة فيديو خاصة مع حضارة العقارية للمقارنة بين المخططات والإطلالات، ثم زيارة إسطنبول لمعاينة الموقع.',
          'المخططات وشروط الدفع الحالية والوحدات المتاحة وطلبات المعاينة الخاصة بكازا بلو وادي على موقع حضارة العقارية.',
        ],
        image: image('casablu-vadi-valley-sea'),
        imageAlt: 'كازا بلو وادي بين وادي الحياة وبحر مرمرة، ويظهر ميناء أمبارلي في البعيد',
        imageCredit: credit.mutlu.ar,
        facts: [
          ['71', 'مسكناً من 2+1 إلى 6+1 في سبعة مبانٍ'],
          ['300 م', 'إلى البحر، و50 م إلى وادي الحياة'],
          ['نوفمبر 2027', 'موعد التسليم المقرّر'],
        ],
        gallery: [
          {
            src: image('casablu-vadi-terrace'),
            alt: 'تراس في كازا بلو وادي بإطلالة على البحر عند الغروب',
          },
          {
            src: image('casablu-vadi-pool'),
            alt: 'المسبح الداخلي في كازا بلو وادي',
          },
        ],
        cta: {
          title: 'اكتشف كازا بلو وادي',
          text: 'المخططات والوحدات المتاحة وطلبات المعاينة على موقع حضارة العقارية.',
          label: 'عرض المشروع',
          href: casabluVadiPage(true),
        },
      },
      tr: {
        title: 'CasaBlu Vadi: Beylikdüzü’nde vadinin denizle buluştuğu yerde 71 konut',
        seoTitle: 'CasaBlu Vadi Beylikdüzü: denize yakın konutlar',
        description:
          'Beylikdüzü’nde CasaBlu Vadi: yedi blokta 2+1’den 6+1’e yalnızca 71 konut, denize 300 metre, Mutlu İnşaat imzası ve Kasım 2027’de planlanan teslim.',
        body: [
          'CasaBlu Vadi, [Beylikdüzü’nde](/blog/beylikduzu-district-guide), ilçenin yeşil vadi parkı Yaşam Vadisi’nin Marmara Denizi’yle buluştuğu noktada, İstanbul’un batısında yükseliyor. Yedi blokta yalnızca 71 konuttan oluşan butik bir proje; geliştiricisi Mutlu İnşaat, pazarlama ortağı ise bir BYHADARA Group şirketi olan HADARA Real Estate.',
          '1974’te kurulan Mutlu İnşaat projelerini kendi sermayesiyle inşa ediyor. CasaBlu Vadi için modern yatay mimariyi seçti: peyzajlı merkezi bir bahçenin çevresinde yedi az katlı blok. Böylece her aile büyük bir sitenin kalabalığı yerine sakin ve mahremiyetli bir ortamda yaşıyor. Geliştirici fikri tek cümleyle özetliyor: denizin vadiyle buluştuğu yer.',
          '## 2+1’den 6+1’e konutlar',
          'Konutlar 2+1’den 6+1’e uzanıyor ve denize ve vadiye panoramik manzaraya açılıyor. Üst katlarda deniz manzaralı teraslar, zeminde bahçe katları bulunuyor; en büyük 6+1 konutlar çatı katıyla iki seviyeye yayılıyor ve geniş teraslara sahip. Projenin toplam inşaat alanı 17.263 m². Geliştiricinin görselleri deniz manzaralı teraslara açılan oturma odalarını, suya bakan mutfak ve yemek alanlarını, deniz manzaralı ve giyinme odalı yatak odalarını gösteriyor.',
          'Geliştiricinin kataloğuna göre 2+1 daireler yedi farklı planla 102,51–192,56 m² brüt ve 56,80–98,25 m² net. 3+1 daireler on üç planla 155,94–250,92 m² brüt ve 100–148,15 m² net; 4+1 daireler dokuz planla 194,15–382,87 m² brüt ve 126,25–223,15 m² net. İki katlı 5+1 daire 220,40 m² net alan ve 21,50 m² bahçe sunuyor; iki farklı 6+1 planı ise 215,40–240,85 m² net.',
          '## Bahçeler ve sosyal olanaklar',
          'Peyzajlı bahçelerde çocuk oyun alanları, yürüyüş yolları, sitenin içinden geçen bir bisiklet parkuru ve sakin oturma köşeleri yer alıyor; bloklar arasında bir bahçe köşkü bulunuyor. Sakinlere kapalı yüzme havuzu, modern fitness merkezi, Türk hamamı, sauna ve spa sunuluyor; bunlara giriş lobisi, geniş otopark ve tüm sitede üst düzey güvenlik ekleniyor.',
          '## Konum ve satın alma',
          'Yaşam Vadisi yalnızca 50 metre, deniz 300 metre, plaj ise 500 metre, yürüyerek yaklaşık iki dakika uzaklıkta. Su kenarındaki kafeleriyle Batı İstanbul Marina arabayla 5 dakika, Migros AVM 10 dakika, Metrobüs ve E-5 karayolu 11 dakika, MarmaraPark AVM 13 dakika, Ambarlı Limanı 15 dakika mesafede. Vadi parkı, deniz ve batı İstanbul’un ana yolları evden birkaç dakika uzakta.',
          'Proje inşaat aşamasında; teslim Kasım 2027’de planlanıyor ve geliştirici taksitli ödeme planları sunuyor. Proje, program koşulları çerçevesinde [Türk vatandaşlığına](/citizenship) uygun olabilir. Yurt dışındaki alıcılar planları ve manzaraları karşılaştırmak için HADARA Real Estate ile özel bir video turla başlayabilir, ardından alanı görmek için İstanbul’a gelebilir.',
          'CasaBlu Vadi’nin kat planları, güncel ödeme koşulları, satılık birimleri ve ziyaret talepleri HADARA Real Estate web sitesinde.',
        ],
        image: image('casablu-vadi-valley-sea'),
        imageAlt: 'Yaşam Vadisi ile Marmara Denizi arasında CasaBlu Vadi, uzakta Ambarlı',
        imageCredit: credit.mutlu.tr,
        facts: [
          ['71', 'Yedi blokta 2+1’den 6+1’e konut'],
          ['300 m', 'Denize; Yaşam Vadisi’ne 50 m'],
          ['Kasım 2027', 'Planlanan teslim'],
        ],
        gallery: [
          {
            src: image('casablu-vadi-terrace'),
            alt: 'Gün batımında CasaBlu Vadi’de deniz manzaralı teras',
          },
          {
            src: image('casablu-vadi-pool'),
            alt: 'CasaBlu Vadi kapalı yüzme havuzu',
          },
        ],
        cta: {
          title: 'CasaBlu Vadi’yi keşfedin',
          text: 'Kat planları, satılık birimler ve ziyaret talepleri HADARA Real Estate web sitesinde.',
          label: 'Projeyi görüntüleyin',
          href: casabluVadiPage(false),
        },
      },
    },
  },
  {
    slug: 'lotus-manzara-beylikduzu',
    category: 'real-estate',
    status: 'published',
    approved: true,
    publishedAt: '2026-12-09',
    company: 'real-estate',
    related: ['lotus-manzara-beylikduzu', 'lotus-manzara-guzelce', 'lotus-koru-2'],
    translations: {
      en: {
        title: 'Lotus Manzara Beylikdüzü: 16 ready villas between the coast and nature',
        seoTitle: 'Lotus Manzara Beylikdüzü: 16 sea-view villas',
        description:
          'Lotus Manzara Beylikdüzü: 16 detached and twin 5+2 villas on 5,600 m² by Lotus Yapı Proje, with gardens, sea-view terraces and garages, completed in 2023.',
        body: [
          'Lotus Manzara Beylikdüzü is an enclave of just 16 villas on 5,600 m² in [Beylikdüzü](/blog/beylikduzu-district-guide), on the western side of Istanbul, between the coast and nature. It was developed by Lotus Yapı Proje for both summer and year-round living, and HADARA Real Estate, a BYHADARA Group company, is its marketing partner.',
          'The developer describes it as an escape from the city today and the heart of life tomorrow. Unlike most projects presented off-plan, it is already finished: construction ran from January to December 2023, the villas are ready to move in, and some are still available for sale. For a buyer, that changes the decision: a finished villa can be seen as it stands, from the light in the living room to the view from the terrace, with no construction period to wait through before moving in.',
          '## Two villa types, one layout',
          'The site plan sets out two rows of eight. Eight detached type A villas offer 322.15 m² gross with gardens of 247 m², and eight twin type B villas offer 303.40 m² gross with gardens of 178 m². Together they make up around 5,500 m² of construction, a low density that keeps the enclave quiet.',
          'Every villa is a 5+2 over three levels. Each has a sea-view terrace, a garden terrace, a private landscaped garden and a covered garage for two cars, so the outdoor space and the parking belong to the home rather than to a shared car park.',
          '## Inside the villas',
          'Interiors are defined by generous glazing, refined materials and ergonomic plans. Open living spaces lead to the dining area and kitchen, and the master suite has its own dressing room and bathroom. The developer’s visualisations show living rooms with large windows onto the garden and a staircase rising from the entrance through all three floors.',
          'Residents share a fitness studio, a sauna and a Turkish bath. Security and camera systems watch over the enclave, and a backup generator keeps the villas running during power cuts. Security is on duty around the clock, and the services include interior cleaning and the care of the landscaped gardens.',
          'Lotus Yapı Proje is also the developer of Lotus Yaşam, Lotus Koru 1 and Lotus Koru 2 in Beylikdüzü, Lotus Yalı on the Büyükçekmece coast, Lotus Manzara Güzelce and Lotus Şişli, projects that HADARA Real Estate presents as their marketing partner. Lotus Manzara Beylikdüzü is the smallest of them, and the only one made up entirely of villas in Beylikdüzü.',
          '## Location and visiting',
          'The address is Şenyurt Caddesi in Dereağzı, Beylikdüzü. West Istanbul Marina, the Gürpınar coastline and Beylikdüzü’s Yaşam Vadisi park are close at hand, as are MarmaraPark and Torium shopping centres, Medilife Beylikdüzü and Kolan Beylikdüzü hospitals, and the E-5 highway with its Metrobüs line. For buyers abroad, a ready villa can be seen as it is: a [private video tour](/video-tour) with HADARA Real Estate is a good first step before a visit to Istanbul. Floor plans, availability and viewing requests are on the HADARA Real Estate website.',
        ],
        image: image('lotus-manzara-beylikduzu-sea'),
        imageAlt: 'Lotus Manzara Beylikdüzü villas from above, with the Sea of Marmara beyond',
        imageCredit: credit.lotus.en,
        facts: [
          ['16 villas', '8 detached and 8 twin, all 5+2'],
          ['178–247 m²', 'Private garden with every villa'],
          ['2023', 'Completed and ready to move in'],
        ],
        gallery: [
          {
            src: image('lotus-manzara-beylikduzu-twin-villas'),
            alt: 'Lotus Manzara Beylikdüzü twin villas with garden terraces',
          },
          {
            src: image('lotus-manzara-beylikduzu-living'),
            alt: 'Living room in a Lotus Manzara Beylikdüzü villa',
          },
        ],
        cta: {
          title: 'Discover Lotus Manzara Beylikdüzü',
          text: 'Floor plans, availability and viewing requests are on the HADARA Real Estate website.',
          label: 'View the project',
          href: lotusManzaraPage(false),
        },
      },
      ar: {
        title: 'لوتس مانزارا بيليكدوزو: 16 فيلا جاهزة بين الساحل والطبيعة',
        seoTitle: 'لوتس مانزارا بيليكدوزو: 16 فيلا بإطلالة بحرية',
        description:
          'لوتس مانزارا بيليكدوزو: 16 فيلا مستقلة وتوأم بنظام 5+2 على 5,600 م² من تطوير لوتس يابي بروجي، بحدائق وتراسات بحرية ومرائب خاصة، اكتمل عام 2023.',
        body: [
          'لوتس مانزارا بيليكدوزو (Lotus Manzara Beylikdüzü) مجمّع يضم 16 فيلا فقط على مساحة 5,600 م² في [بيليكدوزو](/blog/beylikduzu-district-guide)، في الجهة الغربية من إسطنبول، بين الساحل والطبيعة. طوّرته شركة لوتس يابي بروجي ليكون مسكناً صيفياً وشتوياً على حد سواء، وحضارة العقارية، إحدى شركات مجموعة باي حضارة، هي شريكه التسويقي.',
          'ويصفه المطوّر بأنه ملاذ من صخب المدينة اليوم وفي قلب الحياة غداً. وعلى خلاف معظم المشاريع المعروضة على المخطط، فهو مكتمل بالفعل: امتد البناء من يناير إلى ديسمبر 2023، والفلل جاهزة للسكن، ولا يزال بعضها متاحاً للبيع. وهذا يغيّر قرار المشتري: فالفيلا المكتملة تُرى كما هي، من الضوء في غرفة المعيشة إلى الإطلالة من التراس، من دون فترة بناء يُنتظر انقضاؤها قبل السكن.',
          '## نوعان من الفلل ومخطط واحد',
          'يوزّع مخطط الموقع الفلل على صفّين من ثماني فلل. ثماني فلل مستقلة من النوع A بمساحة إجمالية 322.15 م² وحديقة مساحتها 247 م²، وثماني فلل توأم من النوع B بمساحة إجمالية 303.40 م² وحديقة مساحتها 178 م². ويبلغ مجموع مساحة البناء نحو 5,500 م²، وهي كثافة منخفضة تحفظ هدوء المجمّع.',
          'وكل فيلا بنظام 5+2 على ثلاثة طوابق، ولكل منها تراس بإطلالة بحرية، وتراس حديقة، وحديقة خاصة منسّقة، ومرآب مغلق لسيارتين، فتكون المساحة الخارجية ومكان السيارات جزءاً من المنزل لا من موقف مشترك.',
          '## داخل الفلل',
          'تتميّز التصاميم الداخلية بواجهات زجاجية واسعة وخامات راقية ومخططات عملية مريحة. وتنفتح مساحات المعيشة على منطقة الطعام والمطبخ، ولجناح النوم الرئيسي غرفة ملابس وحمّام خاص. وتُظهر تصاميم المطوّر غرف معيشة بنوافذ كبيرة على الحديقة، ودرجاً يرتفع من المدخل عبر الطوابق الثلاثة.',
          'ويتشارك السكان صالة رياضية وساونا وحمّاماً تركياً. وتحرس المجمّعَ أنظمة أمن وكاميرات مراقبة، فيما يُبقي مولّد كهربائي احتياطي الفلل في عمل عند انقطاع التيار. والحراسة قائمة على مدار الساعة، وتشمل الخدمات النظافة الداخلية والعناية بالحدائق المنسّقة.',
          'ولوتس يابي بروجي هي أيضاً مطوّرة لوتس ياشام ولوتس كورو 1 ولوتس كورو 2 في بيليكدوزو، ولوتس يالي على ساحل بيوكجكمجة، ولوتس مانزارا غوزلجه، ولوتس شيشلي، وهي مشاريع تقدّمها حضارة العقارية بصفتها شريكها التسويقي. ولوتس مانزارا بيليكدوزو أصغرها، والوحيد بينها في بيليكدوزو المؤلَّف من فلل بالكامل.',
          '## الموقع والمعاينة',
          'يقع المشروع في شارع شنيورت بحي ديرياغزي في بيليكدوزو. وعلى مقربة منه مارينا غرب إسطنبول وساحل غوربينار ومتنزّه وادي الحياة في بيليكدوزو، إلى جانب مرمرة بارك مول وتوريوم مول، ومستشفى ميديلايف بيليكدوزو ومستشفى كولان بيليكدوزو، وطريق E-5 مع خط المتروبوس. وللمشترين من خارج تركيا، يمكن رؤية الفيلا الجاهزة كما هي: [جولة فيديو خاصة](/video-tour) مع حضارة العقارية خطوة أولى مناسبة قبل زيارة إسطنبول. والمخططات والوحدات المتاحة وطلبات المعاينة على موقع حضارة العقارية.',
        ],
        image: image('lotus-manzara-beylikduzu-sea'),
        imageAlt: 'فلل لوتس مانزارا بيليكدوزو من الأعلى ويظهر بحر مرمرة خلفها',
        imageCredit: credit.lotus.ar,
        facts: [
          ['16 فيلا', '8 مستقلة و8 توأم، كلها بنظام 5+2'],
          ['حتى 247 م²', 'حديقة خاصة لكل فيلا'],
          ['2023', 'مكتمل وجاهز للسكن'],
        ],
        gallery: [
          {
            src: image('lotus-manzara-beylikduzu-twin-villas'),
            alt: 'فلل توأم في لوتس مانزارا بيليكدوزو مع تراسات الحديقة',
          },
          {
            src: image('lotus-manzara-beylikduzu-living'),
            alt: 'غرفة معيشة في إحدى فلل لوتس مانزارا بيليكدوزو',
          },
        ],
        cta: {
          title: 'اكتشف لوتس مانزارا بيليكدوزو',
          text: 'المخططات والوحدات المتاحة وطلبات المعاينة على موقع حضارة العقارية.',
          label: 'عرض المشروع',
          href: lotusManzaraPage(true),
        },
      },
      tr: {
        title: 'Lotus Manzara Beylikdüzü: sahil ile doğa arasında 16 hazır villa',
        seoTitle: 'Lotus Manzara Beylikdüzü: 16 hazır villa',
        description:
          'Lotus Manzara Beylikdüzü: Lotus Yapı Proje imzalı, 5.600 m² üzerinde 16 müstakil ve ikiz 5+2 villa; bahçe, deniz manzaralı teras ve garajla, 2023’te tamamlandı.',
        body: [
          'Lotus Manzara Beylikdüzü, İstanbul’un batısında, sahil ile doğa arasında, [Beylikdüzü’nde](/blog/beylikduzu-district-guide) 5.600 m² üzerinde yalnızca 16 villadan oluşan bir yerleşke. Lotus Yapı Proje tarafından hem yazlık hem de dört mevsim yaşam için geliştirildi; pazarlama ortağı bir BYHADARA Group şirketi olan HADARA Real Estate.',
          'Geliştirici projeyi bugün şehirden bir kaçış, yarın ise hayatın merkezi olarak tanımlıyor. Topraktan satılan projelerin çoğundan farklı olarak inşaat tamamlandı: Ocak–Aralık 2023 arasında yapıldı, villalar oturuma hazır ve bazıları hâlâ satışta. Bu, alıcının kararını değiştiriyor: tamamlanmış bir villa, oturma odasındaki ışıktan terastaki manzaraya kadar olduğu gibi görülebiliyor ve taşınmadan önce beklenecek bir inşaat süresi yok.',
          '## İki villa tipi, tek plan',
          'Vaziyet planı villaları sekizli iki sıraya yerleştiriyor. Sekiz müstakil A tipi villa 322,15 m² brüt alan ve 247 m² bahçe, sekiz ikiz B tipi villa ise 303,40 m² brüt alan ve 178 m² bahçe sunuyor. Toplam inşaat alanı yaklaşık 5.500 m²; bu düşük yoğunluk yerleşkeyi sakin tutuyor.',
          'Her villa üç katlı bir 5+2. Her birinde deniz manzaralı teras, bahçe terası, peyzajlı özel bahçe ve iki araçlık kapalı garaj bulunuyor; böylece açık alan ve otopark ortak bir alana değil, eve ait oluyor.',
          '## Villaların içi',
          'İç mekânlarda geniş camlar, seçkin malzemeler ve ergonomik planlar öne çıkıyor. Açık yaşam alanları yemek alanına ve mutfağa açılıyor; ebeveyn süitinin kendi giyinme odası ve banyosu var. Geliştiricinin görselleri bahçeye bakan büyük pencereli oturma odalarını ve girişten üç katı birden bağlayan merdiveni gösteriyor.',
          'Sakinler fitness salonu, sauna ve Türk hamamını ortak kullanıyor. Yerleşke güvenlik ve kamera sistemleriyle korunuyor; yedek jeneratör elektrik kesintisinde villaları çalışır tutuyor. Güvenlik 7/24 görevde; hizmetler arasında iç temizlik ve peyzajlı bahçelerin bakımı da var.',
          'Lotus Yapı Proje, Beylikdüzü’ndeki Lotus Yaşam, Lotus Koru 1 ve Lotus Koru 2’nin, Büyükçekmece sahilindeki Lotus Yalı’nın, Lotus Manzara Güzelce’nin ve Lotus Şişli’nin de geliştiricisi; HADARA Real Estate bu projeleri pazarlama ortağı olarak sunuyor. Lotus Manzara Beylikdüzü aralarında en küçüğü ve Beylikdüzü’nde tamamen villalardan oluşan tek proje.',
          '## Konum ve ziyaret',
          'Adres Beylikdüzü, Dereağzı Mahallesi, Şenyurt Caddesi. Batı İstanbul Marina, Gürpınar sahili ve Beylikdüzü Yaşam Vadisi yakında; MarmaraPark ve Torium AVM, Medilife Beylikdüzü ve Kolan Beylikdüzü hastaneleri ile Metrobüs hattıyla E-5 karayolu da yakın mesafede. Yurt dışındaki alıcılar hazır bir villayı olduğu gibi görebilir: HADARA Real Estate ile [özel bir video tur](/video-tour), İstanbul ziyaretinden önce iyi bir ilk adım. Kat planları, satılık birimler ve ziyaret talepleri HADARA Real Estate web sitesinde.',
        ],
        image: image('lotus-manzara-beylikduzu-sea'),
        imageAlt: 'Yukarıdan Lotus Manzara Beylikdüzü villaları ve arkada Marmara Denizi',
        imageCredit: credit.lotus.tr,
        facts: [
          ['16 villa', '8 müstakil ve 8 ikiz, hepsi 5+2'],
          ['178–247 m²', 'Her villada özel bahçe'],
          ['2023', 'Tamamlandı, oturuma hazır'],
        ],
        gallery: [
          {
            src: image('lotus-manzara-beylikduzu-twin-villas'),
            alt: 'Lotus Manzara Beylikdüzü’nde bahçe teraslı ikiz villalar',
          },
          {
            src: image('lotus-manzara-beylikduzu-living'),
            alt: 'Lotus Manzara Beylikdüzü villasında oturma odası',
          },
        ],
        cta: {
          title: 'Lotus Manzara Beylikdüzü’nü keşfedin',
          text: 'Kat planları, satılık birimler ve ziyaret talepleri HADARA Real Estate web sitesinde.',
          label: 'Projeyi görüntüleyin',
          href: lotusManzaraPage(false),
        },
      },
    },
  },
  {
    slug: 'lotus-yali-buyukcekmece',
    category: 'real-estate',
    status: 'published',
    approved: true,
    publishedAt: '2026-12-11',
    company: 'real-estate',
    related: ['lotus-yali', 'marmara-haven-villa', 'lotus-manzara-guzelce'],
    translations: {
      en: {
        title: 'Lotus Yalı: 48 seafront homes in Büyükçekmece, ready to move in',
        seoTitle: 'Lotus Yalı, Büyükçekmece: seafront homes',
        description:
          'Lotus Yalı in Büyükçekmece: 48 homes in eight three-storey blocks facing the sea, 75% of the site landscaped, by Lotus Yapı Proje, completed in June 2025.',
        body: [
          'Lotus Yalı is a boutique community of just 48 homes on 8,600 m² in [Büyükçekmece](/blog/buyukcekmece-district-guide), right on the seafront at the western edge of Istanbul. It was developed by Lotus Yapı Proje, inspired by nature and designed for a calm, secure life away from the city’s busy pace, and HADARA Real Estate, a BYHADARA Group company, is its marketing partner.',
          'The developer sums it up as a fairytale life between the green of nature and the blue of the sea. It is no longer a promise on a plan: built between October 2023 and June 2025, the project is complete, the homes are ready to move in, and some are still available for sale. For a buyer, that changes the decision: a finished home can be seen as it stands, from the light in the living room to the view from the windows, with no construction period to wait through.',
          '## Eight blocks turned to the sea',
          'Eight three-storey blocks, lettered A to H on the site plan, are positioned to face the sea, and 75% of the site is given over to landscaping. Water features and rich planting bring green and blue to the centre of daily life, with paths and seating areas between the blocks and a children’s playground on the seaward side. Around 10,000 m² of construction is spread over the whole plot, which keeps the community low and open.',
          'Large windows open onto uninterrupted sea views, while refined materials, modern kitchens and carefully detailed bathrooms complete a simple, elegant design.',
          '## Three types of home',
          'There are three types of home. The 3+1 garden-floor residences measure 146.35 m² gross and come with a private ground terrace. The 3+1 upper-floor residences measure 137.30 m² gross. The spacious 5+2 duplexes offer 247.65 m² gross. Every home is planned with a dressing room, an en-suite master bathroom and a laundry room. The garden-floor homes put outdoor space at ground level, while the duplexes give the most room for a larger family.',
          'Residents enjoy separate indoor pools for men and women, a fitness centre, a sauna and a Turkish bath, with indoor parking, security around the clock, camera surveillance, a backup generator and interior cleaning among the shared services.',
          'Lotus Yapı Proje is also the developer of Lotus Manzara Güzelce, a villa project in the same district, and of Lotus Yaşam, Lotus Koru 1, Lotus Koru 2 and Lotus Manzara in Beylikdüzü, all presented by HADARA Real Estate as their marketing partner. Lotus Yalı is the one built directly on the water.',
          '## Location and visiting',
          'The address is İnönü 2 Caddesi in Mimarsinan, Büyükçekmece. Mimar Sinan Yacht Harbour and Büyükçekmece State Hospital are nearby, as are Kıyı İstanbul Marina, West Istanbul Marina, MarmaraPark Mall and the E-5 highway with its Metrobüs line. Because the homes are finished, buyers abroad can see them as they are: a [private video tour](/video-tour) with HADARA Real Estate is a good first step before a visit to Istanbul. Floor plans, availability and viewing requests are on the HADARA Real Estate website.',
        ],
        image: image('lotus-yali-from-sea'),
        imageAlt: 'Lotus Yalı seen from the sea on the Büyükçekmece coast',
        imageCredit: credit.lotus.en,
        facts: [
          ['48 homes', '3+1 and 5+2 duplexes in eight blocks'],
          ['75%', 'Of the 8,600 m² site landscaped'],
          ['June 2025', 'Completed and ready to move in'],
        ],
        gallery: [
          {
            src: image('lotus-yali-coast'),
            alt: 'Aerial view of Lotus Yalı on the Büyükçekmece coast',
          },
          {
            src: image('lotus-yali-site-plan'),
            alt: 'Lotus Yalı site plan with blocks A to H beside the sea',
          },
        ],
        cta: {
          title: 'Discover Lotus Yalı',
          text: 'Floor plans, availability and viewing requests are on the HADARA Real Estate website.',
          label: 'View the project',
          href: lotusYaliPage(false),
        },
      },
      ar: {
        title: 'لوتس يالي: 48 مسكناً على شاطئ بيوكجكمجة، جاهزة للسكن',
        seoTitle: 'لوتس يالي في بيوكجكمجة على البحر',
        description:
          'لوتس يالي في بيوكجكمجة: 48 مسكناً في ثمانية مبانٍ من ثلاثة طوابق تطل على البحر، و⁦75%⁩ من الموقع حدائق، من تطوير لوتس يابي بروجي، واكتمل في يونيو 2025.',
        body: [
          'لوتس يالي (Lotus Yalı) مجمّع بوتيكي يضم 48 مسكناً فقط على مساحة 8,600 م² في [بيوكجكمجة](/blog/buyukcekmece-district-guide)، على شاطئ البحر مباشرة عند الطرف الغربي لإسطنبول. طوّرته شركة لوتس يابي بروجي مستوحىً من الطبيعة ومصمّماً لحياة هادئة وآمنة بعيداً عن إيقاع المدينة المتسارع، وحضارة العقارية، إحدى شركات مجموعة باي حضارة، هي شريكه التسويقي.',
          'ويلخّصه المطوّر بأنه حياة كالحكايات بين خضرة الطبيعة وزرقة البحر. ولم يعد وعداً على مخطط: فقد شُيّد بين أكتوبر 2023 ويونيو 2025، والمشروع مكتمل، والمساكن جاهزة للسكن، ولا يزال بعضها متاحاً للبيع. وهذا يغيّر قرار المشتري: فالمسكن المكتمل يُرى كما هو، من الضوء في غرفة المعيشة إلى الإطلالة من النوافذ، من دون فترة بناء يُنتظر انقضاؤها.',
          '## ثمانية مبانٍ تتجه إلى البحر',
          'توزّعت ثمانية مبانٍ من ثلاثة طوابق، تحمل الأحرف من A إلى H في مخطط الموقع، لتطلّ على البحر، وخُصّص ⁦75%⁩ من مساحة المشروع للحدائق. وتجمع المسطحات المائية والنباتات المتنوعة بين الأخضر والأزرق في قلب الحياة اليومية، مع ممرات وجلسات بين المباني ومنطقة لعب للأطفال من جهة البحر. وتتوزّع نحو 10,000 م² من مساحة البناء على الأرض كلها، ما يُبقي المجمّع منخفضاً ومفتوحاً.',
          'وتنفتح النوافذ الواسعة على إطلالات بحرية مفتوحة، فيما تكتمل البساطة الأنيقة للتصميم بخامات راقية ومطابخ عصرية وحمّامات مصمّمة بعناية.',
          '## ثلاثة أنواع من المساكن',
          'يضم المشروع ثلاثة أنواع من المساكن. فشقق 3+1 في الطابق الأرضي مساحتها الإجمالية 146.35 م² مع تراس أرضي خاص، وشقق 3+1 في الطوابق العليا مساحتها الإجمالية 137.30 م²، فيما تقدّم شقق الدوبلكس 5+2 الواسعة مساحة إجمالية قدرها 247.65 م². وكل مسكن مخطّط بغرفة ملابس، وحمّام خاص لغرفة النوم الرئيسية، وغرفة غسيل. وتضع مساكن الطابق الأرضي المساحة الخارجية على مستوى الحديقة، فيما تمنح شقق الدوبلكس أكبر مساحة للعائلات الكبيرة.',
          'ويستمتع السكان بمسابح داخلية منفصلة للرجال والنساء، وصالة رياضية، وساونا، وحمّام تركي، إلى جانب مرآب داخلي، وحراسة على مدار الساعة، وكاميرات مراقبة، ومولّد كهربائي احتياطي، ونظافة داخلية ضمن الخدمات المشتركة.',
          'ولوتس يابي بروجي هي أيضاً مطوّرة لوتس مانزارا غوزلجه، وهو مشروع فلل في المنطقة نفسها، ومطوّرة لوتس ياشام ولوتس كورو 1 ولوتس كورو 2 ولوتس مانزارا في بيليكدوزو، وكلها مشاريع تقدّمها حضارة العقارية بصفتها شريكها التسويقي. ولوتس يالي هو المشروع المبني مباشرة على الماء.',
          '## الموقع والمعاينة',
          'يقع المشروع في شارع إينونو 2 بحي معمار سنان في بيوكجكمجة. وعلى مقربة منه ميناء معمار سنان لليخوت ومستشفى بيوكجكمجة الحكومي، وكذلك مارينا كيي إسطنبول ومارينا غرب إسطنبول ومرمرة بارك مول وطريق E-5 مع خط المتروبوس. ولأن المساكن مكتملة، يمكن للمشترين من خارج تركيا رؤيتها كما هي: [جولة فيديو خاصة](/video-tour) مع حضارة العقارية خطوة أولى مناسبة قبل زيارة إسطنبول. والمخططات والوحدات المتاحة وطلبات المعاينة على موقع حضارة العقارية.',
        ],
        image: image('lotus-yali-from-sea'),
        imageAlt: 'لوتس يالي كما يبدو من البحر على ساحل بيوكجكمجة',
        imageCredit: credit.lotus.ar,
        facts: [
          ['48 مسكناً', 'شقق 3+1 ودوبلكس 5+2 في ثمانية مبانٍ'],
          ['⁦75%⁩', 'من أرض المشروع البالغة 8,600 م² حدائق'],
          ['يونيو 2025', 'مكتمل وجاهز للسكن'],
        ],
        gallery: [
          {
            src: image('lotus-yali-coast'),
            alt: 'منظر جوي للوتس يالي على ساحل بيوكجكمجة',
          },
          {
            src: image('lotus-yali-site-plan'),
            alt: 'مخطط موقع لوتس يالي بمبانيه من A إلى H بجانب البحر',
          },
        ],
        cta: {
          title: 'اكتشف لوتس يالي',
          text: 'المخططات والوحدات المتاحة وطلبات المعاينة على موقع حضارة العقارية.',
          label: 'عرض المشروع',
          href: lotusYaliPage(true),
        },
      },
      tr: {
        title: 'Lotus Yalı: Büyükçekmece’de denize sıfır 48 konut, oturuma hazır',
        seoTitle: 'Lotus Yalı Büyükçekmece: denize sıfır konut',
        description:
          'Büyükçekmece’de Lotus Yalı: denize bakan üç katlı sekiz blokta 48 konut, alanın %75’i peyzaj; Lotus Yapı Proje imzalı, Haziran 2025’te tamamlandı.',
        body: [
          'Lotus Yalı, İstanbul’un batı ucunda, [Büyükçekmece’de](/blog/buyukcekmece-district-guide) denize sıfır, 8.600 m² üzerinde yalnızca 48 konuttan oluşan butik bir yerleşke. Lotus Yapı Proje tarafından doğadan ilham alınarak, şehrin yoğun temposundan uzak, sakin ve güvenli bir yaşam için geliştirildi; pazarlama ortağı bir BYHADARA Group şirketi olan HADARA Real Estate.',
          'Geliştirici projeyi doğanın yeşili ile denizin mavisi arasında masalsı bir yaşam olarak özetliyor. Artık bir plan üzerindeki vaat değil: Ekim 2023 ile Haziran 2025 arasında inşa edilen proje tamamlandı, konutlar oturuma hazır ve bazıları hâlâ satışta. Bu, alıcının kararını değiştiriyor: tamamlanmış bir konut, oturma odasındaki ışıktan pencerelerdeki manzaraya kadar olduğu gibi görülebiliyor ve beklenecek bir inşaat süresi yok.',
          '## Denize dönük sekiz blok',
          'Vaziyet planında A’dan H’ye harflendirilen üç katlı sekiz blok denize bakacak şekilde konumlanıyor ve alanın %75’i peyzaja ayrılmış. Su öğeleri ve zengin bitki örtüsü yeşili ve maviyi gündelik hayatın merkezine taşıyor; bloklar arasında yürüyüş yolları ve oturma alanları, deniz tarafında ise bir çocuk oyun alanı bulunuyor. Yaklaşık 10.000 m² inşaat alanı tüm araziye yayılıyor; bu da yerleşkeyi alçak ve ferah tutuyor.',
          'Geniş pencereler kesintisiz deniz manzarasına açılıyor; seçkin malzemeler, modern mutfaklar ve özenle tasarlanmış banyolar sade ve zarif tasarımı tamamlıyor.',
          '## Üç konut tipi',
          'Projede üç konut tipi var. Bahçe katı 3+1 daireler 146,35 m² brüt ve özel zemin terasıyla geliyor. Üst kat 3+1 daireler 137,30 m² brüt. Geniş 5+2 dubleksler ise 247,65 m² brüt alan sunuyor. Her konutta giyinme odası, ebeveyn banyosu ve çamaşır odası planlanmış. Bahçe katı konutları açık alanı zemin seviyesine taşırken dubleksler kalabalık aileler için en geniş alanı sunuyor.',
          'Sakinler kadın ve erkekler için ayrı kapalı havuzlar, fitness merkezi, sauna ve Türk hamamından yararlanıyor; kapalı otopark, 7/24 güvenlik, kamera sistemi, yedek jeneratör ve iç temizlik de ortak hizmetler arasında.',
          'Lotus Yapı Proje, aynı ilçedeki villa projesi Lotus Manzara Güzelce’nin ve Beylikdüzü’ndeki Lotus Yaşam, Lotus Koru 1, Lotus Koru 2 ve Lotus Manzara’nın da geliştiricisi; HADARA Real Estate tüm bu projeleri pazarlama ortağı olarak sunuyor. Lotus Yalı, aralarında doğrudan suyun kıyısında inşa edilen proje.',
          '## Konum ve ziyaret',
          'Adres Büyükçekmece, Mimarsinan Mahallesi, İnönü 2 Caddesi. Mimar Sinan Yat Limanı ve Büyükçekmece Devlet Hastanesi yakında; Kıyı İstanbul Marina, Batı İstanbul Marina, MarmaraPark AVM ve Metrobüs hattıyla E-5 karayolu da yakın mesafede. Konutlar tamamlandığı için yurt dışındaki alıcılar onları olduğu gibi görebilir: HADARA Real Estate ile [özel bir video tur](/video-tour), İstanbul ziyaretinden önce iyi bir ilk adım. Kat planları, satılık birimler ve ziyaret talepleri HADARA Real Estate web sitesinde.',
        ],
        image: image('lotus-yali-from-sea'),
        imageAlt: 'Büyükçekmece kıyısında denizden görünen Lotus Yalı',
        imageCredit: credit.lotus.tr,
        facts: [
          ['48 konut', 'Sekiz blokta 3+1 daireler ve 5+2 dubleksler'],
          ['%75', '8.600 m² arazinin peyzaj alanı'],
          ['Haziran 2025', 'Tamamlandı, oturuma hazır'],
        ],
        gallery: [
          {
            src: image('lotus-yali-coast'),
            alt: 'Büyükçekmece kıyısında Lotus Yalı’nın havadan görünümü',
          },
          {
            src: image('lotus-yali-site-plan'),
            alt: 'Deniz kenarında A’dan H’ye blokları gösteren Lotus Yalı vaziyet planı',
          },
        ],
        cta: {
          title: 'Lotus Yalı’yı keşfedin',
          text: 'Kat planları, satılık birimler ve ziyaret talepleri HADARA Real Estate web sitesinde.',
          label: 'Projeyi görüntüleyin',
          href: lotusYaliPage(false),
        },
      },
    },
  },
  {
    slug: 'lotus-projects-beylikduzu',
    category: 'real-estate',
    status: 'published',
    approved: true,
    publishedAt: '2026-12-12',
    company: 'real-estate',
    related: ['beylikduzu-living', 'lotus-koru-2', 'lotus-manzara-beylikduzu'],
    translations: {
      en: {
        title: 'Lotus projects in Beylikdüzü: Lotus Yaşam, Koru, Manzara and İstanbul',
        seoTitle: 'Lotus projects in Beylikdüzü, Istanbul',
        description:
          'Lotus Yapı Proje’s projects in Beylikdüzü side by side: Lotus İstanbul, Koru 1 and Koru 2, Lotus Manzara, Lotus Yaşam and Diamond Marin, sold, ready or new.',
        body: [
          '[Beylikdüzü](/blog/beylikduzu-district-guide), on the western side of Istanbul, is home to most of the Lotus Yapı Proje projects that HADARA Real Estate presents. Its projects there range from a mixed-use landmark and two large garden communities to a small enclave of villas and two new launches, and several can still be bought, ready or off-plan. HADARA Real Estate, a BYHADARA Group company, is the marketing partner of these projects. This guide sets them side by side.',
          '## Completed and sold out',
          'Lotus İstanbul is a mixed-use development of 102 offices, 62 apartments and 47 shops in three blocks of 11 floors. It was built on 6,800 m² of land, with around 35,200 m² of construction, between February 2021 and December 2023, and it is complete and fully sold.',
          'Lotus Koru 1, built between 2022 and 2024, brought 144 apartments and 27 shops in ten blocks of five floors, with about 33,000 m² of construction and 13,500 m² of green space and park. It is sold out as well.',
          '## Ready to move in, with homes available',
          'Lotus Koru 2 shares a name with Koru 1 but is a separate project beside it. On a 15,005 m² plot it has 10,500 m² of landscaped green space, with a 7,000 m² public park directly in front, and 204 apartments in 13 blocks of five floors, around 40,000 m² of construction in all. Completed between 2023 and 2025, it is ready to move in, with apartments still available.',
          'Lotus Manzara Beylikdüzü is the smallest of them: just 16 villas on 5,600 m². Eight detached type A villas offer 322.15 m² gross with 247 m² gardens, and eight twin type B villas 303.40 m² with 178 m² gardens. Each is a 5+2 over three levels with a sea-view terrace and a covered garage for two cars. It was completed in 2023, and villas are still available.',
          '## New launches',
          'Lotus Yaşam brings together 308 homes and 82 street shops in 18 blocks on 21,000 m², around landscaped courtyards with a children’s playground, a sports court and a walking track. Homes range from 2+1 of about 100 to 109 m² to 3+1 of 134 to 167 m² and 4+1 of 194 to 197 m² gross. It sits in Beylikdüzü’s private schools district near the Yaşam Vadisi park, offers flexible instalment plans, and may be eligible for [Turkish citizenship](/citizenship) under the programme’s conditions. The developer schedules delivery for June 2028.',
          'Diamond Marin is a joint project of Yıltaş, active in construction for more than 40 years, and Lotus Yapı: 58 homes in two blocks, all 3+1 of 117.60 to 143.08 m² gross, with an outdoor pool, a fitness centre and sea views. Delivery is scheduled for the end of 2027.',
          'The choice comes down to timing and type: a ready apartment at Lotus Koru 2, a villa with its own garden at Lotus Manzara, or a home in Lotus Yaşam or Diamond Marin while they are being built. Floor plans, availability and viewing requests for each project are on the HADARA Real Estate website.',
        ],
        image: image('lotus-yasam-aerial'),
        imageAlt: 'Lotus Yaşam blocks and courtyards in Beylikdüzü from above',
        imageCredit: credit.lotus.en,
        facts: [
          ['6 projects', 'By Lotus Yapı Proje in Beylikdüzü, one with Yıltaş'],
          ['2 ready', 'Lotus Koru 2 and Lotus Manzara, homes available'],
          ['2 new', 'Lotus Yaşam (2028) and Diamond Marin (2027)'],
        ],
        gallery: [
          {
            src: image('lotus-koru-2-aerial'),
            alt: 'Lotus Koru 2 blocks and landscaped grounds from above',
          },
          {
            src: image('lotus-manzara-beylikduzu-twin-villas'),
            alt: 'Twin villas with garden terraces at Lotus Manzara Beylikdüzü',
          },
        ],
        cta: {
          title: 'See the projects',
          text: 'Floor plans, availability and viewing requests are on the HADARA Real Estate website.',
          label: 'View the projects',
          href: projectsPage(false),
        },
      },
      ar: {
        title: 'مشاريع لوتس في بيليكدوزو: لوتس ياشام وكورو ومانزارا وإسطنبول',
        seoTitle: 'مشاريع لوتس في بيليكدوزو بإسطنبول',
        description:
          'مشاريع لوتس يابي بروجي في بيليكدوزو جنباً إلى جنب: لوتس إسطنبول وكورو 1 وكورو 2 ولوتس مانزارا ولوتس ياشام ودايموند مارين، المباعة والجاهزة والجديدة.',
        body: [
          '[بيليكدوزو](/blog/beylikduzu-district-guide)، في الجهة الغربية من إسطنبول، تضم معظم مشاريع لوتس يابي بروجي التي تقدّمها حضارة العقارية. وتتنوّع مشاريعها هناك بين مجمّع متعدد الاستخدامات، ومجمّعين سكنيين كبيرين تحيط بهما الحدائق، ومجمّع صغير من الفلل، ومشروعين جديدين، ولا يزال شراء عدد منها ممكناً، جاهزاً أو على المخطط. وحضارة العقارية، إحدى شركات مجموعة باي حضارة، هي الشريك التسويقي لهذه المشاريع. ويضعها هذا الدليل جنباً إلى جنب.',
          '## مكتملة ومباعة بالكامل',
          'لوتس إسطنبول مجمّع متعدد الاستخدامات يضم 102 مكتب و62 شقة و47 محلاً تجارياً في ثلاثة مبانٍ من 11 طابقاً. شُيّد على أرض مساحتها 6,800 م² بمساحة بناء نحو 35,200 م² بين فبراير 2021 وديسمبر 2023، وهو مكتمل ومباع بالكامل.',
          'أما لوتس كورو 1، الذي شُيّد بين 2022 و2024، فقدّم 144 شقة و27 محلاً تجارياً في عشرة مبانٍ من خمسة طوابق، بمساحة بناء نحو 33,000 م² و13,500 م² من المساحات الخضراء والحديقة العامة. وقد بيع بالكامل أيضاً.',
          '## جاهزة للسكن مع وحدات متاحة',
          'يشترك لوتس كورو 2 في الاسم مع كورو 1، لكنه مشروع مستقل بجواره. فعلى أرض مساحتها 15,005 م² يضم 10,500 م² من المساحات الخضراء المنسّقة، وأمامه مباشرة حديقة عامة مساحتها 7,000 م²، و204 شقق في 13 مبنى من خمسة طوابق، بمساحة بناء إجمالية نحو 40,000 م². اكتمل بين 2023 و2025، وهو جاهز للسكن، ولا تزال فيه شقق متاحة.',
          'ولوتس مانزارا بيليكدوزو أصغرها: 16 فيلا فقط على مساحة 5,600 م². ثماني فلل مستقلة من النوع A بمساحة إجمالية 322.15 م² وحدائق مساحتها 247 م²، وثماني فلل توأم من النوع B بمساحة 303.40 م² وحدائق مساحتها 178 م². وكل فيلا بنظام 5+2 على ثلاثة طوابق، مع تراس بإطلالة بحرية ومرآب مغلق لسيارتين. اكتمل المشروع عام 2023، ولا تزال فيه فلل متاحة.',
          '## مشاريع جديدة',
          'يجمع لوتس ياشام 308 مساكن و82 محلاً على الشارع في 18 مبنى على أرض مساحتها 21,000 م²، حول ساحات منسّقة فيها منطقة لعب للأطفال وملعب رياضي ومسار للمشي. وتتراوح المساكن بين شقق 2+1 بمساحة بين 100 و109 م² تقريباً، وشقق 3+1 بين 134 و167 م²، وشقق 4+1 بين 194 و197 م² إجمالية. ويقع في حي المدارس الخاصة في بيليكدوزو قرب متنزّه وادي الحياة، ويقدّم خطط تقسيط مرنة، وقد يكون مؤهلاً للحصول على [الجنسية التركية](/citizenship) وفق شروط البرنامج. ويحدّد المطوّر موعد التسليم في يونيو 2028.',
          'ودايموند مارين مشروع مشترك بين شركة يلتاش، العاملة في البناء منذ أكثر من 40 عاماً، ولوتس يابي: 58 مسكناً في مبنيين، كلها 3+1 بمساحة إجمالية بين 117.60 و143.08 م²، مع مسبح خارجي وصالة رياضية وإطلالات بحرية. والتسليم مقرّر في نهاية 2027.',
          'ويتوقف الاختيار على التوقيت ونوع المسكن: شقة جاهزة في لوتس كورو 2، أو فيلا بحديقتها الخاصة في لوتس مانزارا، أو مسكن في لوتس ياشام أو دايموند مارين خلال فترة البناء. والمخططات والوحدات المتاحة وطلبات المعاينة لكل مشروع على موقع حضارة العقارية.',
        ],
        image: image('lotus-yasam-aerial'),
        imageAlt: 'مباني لوتس ياشام وساحاته في بيليكدوزو من الأعلى',
        imageCredit: credit.lotus.ar,
        facts: [
          ['6 مشاريع', 'للوتس يابي بروجي في بيليكدوزو، أحدها مع يلتاش'],
          ['2 جاهزان', 'لوتس كورو 2 ولوتس مانزارا، مع وحدات متاحة'],
          ['2 جديدان', 'لوتس ياشام (2028) ودايموند مارين (2027)'],
        ],
        gallery: [
          {
            src: image('lotus-koru-2-aerial'),
            alt: 'مباني لوتس كورو 2 وحدائقه المنسّقة من الأعلى',
          },
          {
            src: image('lotus-manzara-beylikduzu-twin-villas'),
            alt: 'فلل توأم مع تراسات الحديقة في لوتس مانزارا بيليكدوزو',
          },
        ],
        cta: {
          title: 'تصفّح المشاريع',
          text: 'المخططات والوحدات المتاحة وطلبات المعاينة على موقع حضارة العقارية.',
          label: 'عرض المشاريع',
          href: projectsPage(true),
        },
      },
      tr: {
        title: 'Beylikdüzü’ndeki Lotus projeleri: Lotus Yaşam, Koru, Manzara ve İstanbul',
        seoTitle: 'Lotus Beylikdüzü projeleri: Yaşam, Koru, Manzara',
        description:
          'Lotus Yapı Proje’nin Beylikdüzü’ndeki projeleri yan yana: Lotus İstanbul, Koru 1 ve Koru 2, Lotus Manzara, Lotus Yaşam ve Diamond Marin; satılan, hazır ve yeni.',
        body: [
          'İstanbul’un batısındaki [Beylikdüzü](/blog/beylikduzu-district-guide), HADARA Real Estate’in sunduğu Lotus Yapı Proje projelerinin çoğuna ev sahipliği yapıyor. Buradaki projeleri karma kullanımlı bir yapıdan, bahçeler içinde iki büyük yerleşkeye, küçük bir villa yerleşkesine ve iki yeni projeye uzanıyor; birçoğu hâlâ hazır ya da projeden satın alınabiliyor. Bu projelerin pazarlama ortağı bir BYHADARA Group şirketi olan HADARA Real Estate. Bu rehber onları yan yana koyuyor.',
          '## Tamamlanan ve satışı biten projeler',
          'Lotus İstanbul, 11 katlı üç blokta 102 ofis, 62 daire ve 47 dükkândan oluşan karma kullanımlı bir proje. 6.800 m² arazi üzerinde, yaklaşık 35.200 m² inşaat alanıyla Şubat 2021 ile Aralık 2023 arasında inşa edildi; tamamlandı ve tümü satıldı.',
          '2022–2024 arasında inşa edilen Lotus Koru 1, beş katlı on blokta 144 daire ve 27 dükkân sundu; yaklaşık 33.000 m² inşaat alanı ve 13.500 m² yeşil alan ile parkı var. Onun da satışı tamamlandı.',
          '## Oturuma hazır, satılık konutu olanlar',
          'Lotus Koru 2’nin adı Koru 1’e benzese de yanındaki ayrı bir proje. 15.005 m² arsada 10.500 m² peyzajlı yeşil alan, hemen önünde 7.000 m² kamu parkı ve beş katlı 13 blokta 204 daire bulunuyor; toplam inşaat alanı yaklaşık 40.000 m². 2023–2025 arasında tamamlanan proje oturuma hazır ve satılık daireleri var.',
          'Lotus Manzara Beylikdüzü aralarında en küçüğü: 5.600 m² üzerinde yalnızca 16 villa. Sekiz müstakil A tipi villa 322,15 m² brüt alan ve 247 m² bahçe, sekiz ikiz B tipi villa ise 303,40 m² ve 178 m² bahçe sunuyor. Her biri deniz manzaralı terası ve iki araçlık kapalı garajı olan üç katlı bir 5+2. 2023’te tamamlandı ve satılık villaları var.',
          '## Yeni projeler',
          'Lotus Yaşam, 21.000 m² arazide 18 blokta 308 konut ve 82 cadde dükkânını; çocuk oyun alanı, spor sahası ve yürüyüş parkuru olan peyzajlı avlular çevresinde bir araya getiriyor. Konutlar yaklaşık 100–109 m² 2+1’den 134–167 m² 3+1’e ve 194–197 m² brüt 4+1’e uzanıyor. Beylikdüzü’nün özel okullar bölgesinde, Yaşam Vadisi’ne yakın; esnek taksit seçenekleri sunuyor ve program koşulları çerçevesinde [Türk vatandaşlığına](/citizenship) uygun olabilir. Geliştiricinin planladığı teslim Haziran 2028.',
          'Diamond Marin, inşaatta 40 yılı aşkın deneyime sahip Yıltaş ile Lotus Yapı’nın ortak projesi: iki blokta, tamamı 117,60–143,08 m² brüt 3+1 olan 58 konut; açık yüzme havuzu, fitness merkezi ve deniz manzarası. Teslim 2027 sonunda planlanıyor.',
          'Seçim zamanlamaya ve konut tipine bağlı: Lotus Koru 2’de hazır bir daire, Lotus Manzara’da kendi bahçesi olan bir villa ya da inşaat sürerken Lotus Yaşam veya Diamond Marin’de bir konut. Her projenin kat planları, satılık birimleri ve ziyaret talepleri HADARA Real Estate web sitesinde.',
        ],
        image: image('lotus-yasam-aerial'),
        imageAlt: 'Yukarıdan Beylikdüzü’nde Lotus Yaşam blokları ve avluları',
        imageCredit: credit.lotus.tr,
        facts: [
          ['6 proje', 'Lotus Yapı Proje’nin Beylikdüzü projeleri, biri Yıltaş ile'],
          ['2 hazır', 'Lotus Koru 2 ve Lotus Manzara, satılık konutlarla'],
          ['2 yeni', 'Lotus Yaşam (2028) ve Diamond Marin (2027)'],
        ],
        gallery: [
          {
            src: image('lotus-koru-2-aerial'),
            alt: 'Yukarıdan Lotus Koru 2 blokları ve peyzajlı alanları',
          },
          {
            src: image('lotus-manzara-beylikduzu-twin-villas'),
            alt: 'Lotus Manzara Beylikdüzü’nde bahçe teraslı ikiz villalar',
          },
        ],
        cta: {
          title: 'Projeleri inceleyin',
          text: 'Kat planları, satılık birimler ve ziyaret talepleri HADARA Real Estate web sitesinde.',
          label: 'Projeleri görüntüleyin',
          href: projectsPage(false),
        },
      },
    },
  },
];
