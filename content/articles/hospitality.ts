import type { Article } from '../articles';
import { companyUrl } from '../companies';
import type { Locale } from '../site';
const image = (file: string) => `/images/${file}.jpg`;
const photo = {
  en: 'Photo: Unsplash.',
  ar: 'الصورة: Unsplash.',
  tr: 'Fotoğraf: Unsplash.',
} as const;
const visitCopy = {
  en: {
    title: 'Explore HADARA Hospitality',
    text: 'The full collection, specifications and quotations are on the HADARA Hospitality website.',
    label: 'Visit HADARA Hospitality',
  },
  ar: {
    title: 'اكتشف حضارة للضيافة',
    text: 'المجموعة الكاملة والمواصفات وعروض الأسعار على موقع حضارة للضيافة.',
    label: 'زيارة موقع حضارة للضيافة',
  },
  tr: {
    title: 'HADARA Hospitality’yi keşfedin',
    text: 'Tüm koleksiyon, teknik özellikler ve teklifler HADARA Hospitality web sitesinde.',
    label: 'HADARA Hospitality’yi ziyaret edin',
  },
} as const;
/** Closing call to action leading to the HADARA Hospitality website. */
const visit = (locale: Locale) => ({
  ...visitCopy[locale],
  href: companyUrl('hospitality', locale),
});
const guideCopy = {
  en: {
    title: 'Read the fabric quality guide',
    text: 'HADARA Hospitality explains thread count, towel weight and fabric choices in detail.',
    label: 'Open the guide',
  },
  ar: {
    title: 'اقرأ دليل جودة الأقمشة',
    text: 'تشرح حضارة للضيافة عدد الخيوط ووزن المناشف وخيارات الأقمشة بالتفصيل.',
    label: 'افتح الدليل',
  },
  tr: {
    title: 'Kumaş kalitesi rehberini okuyun',
    text: 'HADARA Hospitality iplik sayısını, havlu ağırlığını ve kumaş seçeneklerini ayrıntılı olarak anlatıyor.',
    label: 'Rehberi açın',
  },
} as const;
/** Closing call to action leading to the fabric quality guide on the HADARA Hospitality website. */
const guide = (locale: Locale) => ({
  ...guideCopy[locale],
  href: companyUrl('hospitality', locale, '/fabric-quality-guide'),
});
/** Credit for the illustrative images taken from the HADARA Hospitality website. */
const illustration = {
  en: 'Illustrative image: HADARA Hospitality.',
  ar: 'صورة توضيحية: حضارة للضيافة.',
  tr: 'Temsili görsel: HADARA Hospitality.',
} as const;
type Cta = { title: string; text: string; label: string };
/** Closing call to action leading to a page of the HADARA Hospitality website. */
const page = (locale: Locale, path: string, copy: Record<Locale, Cta>) => ({
  ...copy[locale],
  href: companyUrl('hospitality', locale, path),
});
const bedLinen: Record<Locale, Cta> = {
  en: {
    title: 'Hotel bed linen at HADARA Hospitality',
    text: 'Sheets, duvet covers, pillowcases and bed linen sets for hotels, with specifications and quotations.',
    label: 'View bed linen',
  },
  ar: {
    title: 'بياضات الأسرّة لدى حضارة للضيافة',
    text: 'شراشف وأغطية لحف وأكياس وسائد وأطقم بياضات للفنادق، مع المواصفات وعروض الأسعار.',
    label: 'تصفّح بياضات الأسرّة',
  },
  tr: {
    title: 'HADARA Hospitality’de yatak tekstili',
    text: 'Oteller için çarşaf, nevresim, yastık kılıfı ve nevresim takımları; teknik özellikler ve tekliflerle.',
    label: 'Yatak tekstilini inceleyin',
  },
};
const pillows: Record<Locale, Cta> = {
  en: {
    title: 'Pillows and duvets at HADARA Hospitality',
    text: 'Hotel pillows and duvets are on the HADARA Hospitality website, with specifications and quotations.',
    label: 'View pillows and duvets',
  },
  ar: {
    title: 'الوسائد واللحف لدى حضارة للضيافة',
    text: 'وسائد ولحف للفنادق على موقع حضارة للضيافة، مع المواصفات وعروض الأسعار.',
    label: 'تصفّح الوسائد واللحف',
  },
  tr: {
    title: 'HADARA Hospitality’de yastık ve yorgan',
    text: 'Oteller için yastık ve yorganlar HADARA Hospitality web sitesinde; teknik özellikler ve tekliflerle.',
    label: 'Yastık ve yorganları inceleyin',
  },
};
const robes: Record<Locale, Cta> = {
  en: {
    title: 'Bathrobes at HADARA Hospitality',
    text: 'Hotel and spa bathrobes and slippers, with specifications and quotations.',
    label: 'View bathrobes',
  },
  ar: {
    title: 'أرواب الحمّام لدى حضارة للضيافة',
    text: 'أرواب حمّام وأخفاف للفنادق ومراكز السبا، مع المواصفات وعروض الأسعار.',
    label: 'تصفّح الأرواب',
  },
  tr: {
    title: 'HADARA Hospitality’de bornozlar',
    text: 'Otel ve spa bornozları ile terlikler; teknik özellikler ve tekliflerle.',
    label: 'Bornozları inceleyin',
  },
};
const amenities: Record<Locale, Cta> = {
  en: {
    title: 'Guest room amenities at HADARA Hospitality',
    text: 'Welcome, dental, sewing and shoe-shine kits, shower caps, hangers and more, with options and quotations.',
    label: 'View amenities',
  },
  ar: {
    title: 'مستلزمات النزلاء لدى حضارة للضيافة',
    text: 'أطقم ترحيب وعناية بالأسنان وخياطة وتلميع أحذية، وأغطية استحمام، وعلّاقات وغيرها، مع الخيارات وعروض الأسعار.',
    label: 'تصفّح المستلزمات',
  },
  tr: {
    title: 'HADARA Hospitality’de buklet ürünleri',
    text: 'Karşılama, diş bakım, dikiş ve ayakkabı boyama setleri, duş boneleri, askılar ve daha fazlası; seçenekler ve tekliflerle.',
    label: 'Buklet ürünlerini inceleyin',
  },
};
const curtains: Record<Locale, Cta> = {
  en: {
    title: 'Hotel curtains at HADARA Hospitality',
    text: 'Blackout curtains, decorative cushions and upholstery fabric for rooms and public areas, with quotations.',
    label: 'View curtains',
  },
  ar: {
    title: 'ستائر الفنادق لدى حضارة للضيافة',
    text: 'ستائر تعتيم ووسائد زينة وأقمشة تنجيد للغرف والمناطق العامة، مع عروض الأسعار.',
    label: 'تصفّح الستائر',
  },
  tr: {
    title: 'HADARA Hospitality’de otel perdeleri',
    text: 'Odalar ve ortak alanlar için karartma perdeleri, dekoratif yastıklar ve döşemelik kumaşlar; tekliflerle.',
    label: 'Perdeleri inceleyin',
  },
};
const gulf: Record<Locale, Cta> = {
  en: {
    title: 'Hotel textiles for the Gulf',
    text: 'HADARA Hospitality’s page for Gulf hotels: bed linen, towels and curtains, with quotations.',
    label: 'Open the Gulf page',
  },
  ar: {
    title: 'منسوجات فندقية للخليج',
    text: 'صفحة حضارة للضيافة لفنادق الخليج: مفروشات الأسرّة والمناشف والستائر، مع عروض الأسعار.',
    label: 'افتح صفحة الخليج',
  },
  tr: {
    title: 'Körfez için otel tekstili',
    text: 'HADARA Hospitality’nin Körfez otelleri sayfası: nevresim, havlu ve perdeler; tekliflerle.',
    label: 'Körfez sayfasını açın',
  },
};
const towels: Record<Locale, Cta> = {
  en: {
    title: 'Hotel towels at HADARA Hospitality',
    text: 'Bath, hand, pool and spa towels for hotels and resorts, with specifications and quotations.',
    label: 'View towels',
  },
  ar: {
    title: 'المناشف الفندقية لدى حضارة للضيافة',
    text: 'مناشف الحمّام واليد والمسابح والسبا للفنادق والمنتجعات، مع المواصفات وعروض الأسعار.',
    label: 'تصفّح المناشف',
  },
  tr: {
    title: 'HADARA Hospitality’de otel havluları',
    text: 'Oteller ve tatil köyleri için banyo, el, havuz ve spa havluları; teknik özellikler ve tekliflerle.',
    label: 'Havluları inceleyin',
  },
};
const protectors: Record<Locale, Cta> = {
  en: {
    title: 'Mattress and pillow protectors at HADARA Hospitality',
    text: 'Liquid-resistant and quilted protectors and comfort toppers for hotels, with specifications and quotations.',
    label: 'View protectors',
  },
  ar: {
    title: 'واقيات المراتب والوسائد لدى حضارة للضيافة',
    text: 'واقيات مقاومة للسوائل وأخرى مبطّنة وطبقات راحة للمراتب للفنادق، مع المواصفات وعروض الأسعار.',
    label: 'تصفّح الواقيات',
  },
  tr: {
    title: 'HADARA Hospitality’de yatak ve yastık koruyucuları',
    text: 'Oteller için sıvı geçirmez ve kapitoneli koruyucular ile konfor pedleri; teknik özellikler ve tekliflerle.',
    label: 'Koruyucuları inceleyin',
  },
};
const quote: Record<Locale, Cta> = {
  en: {
    title: 'Request a quotation',
    text: 'HADARA Hospitality’s quote form gathers the property, products, quantities and delivery details in one place.',
    label: 'Request a quote',
  },
  ar: {
    title: 'اطلب عرض سعر',
    text: 'يجمع نموذج طلب عرض السعر لدى حضارة للضيافة تفاصيل المنشأة والمنتجات والكميات والتسليم في مكان واحد.',
    label: 'طلب عرض سعر',
  },
  tr: {
    title: 'Teklif isteyin',
    text: 'HADARA Hospitality’nin teklif formu tesis, ürün, miktar ve teslimat bilgilerini tek yerde toplar.',
    label: 'Teklif isteyin',
  },
};
/**
 * Hospitality and hotel supply insights. Facts follow the HADARA Hospitality guides
 * (hadarahospitality repository, src/data/blog.ts), rewritten for the group site rather than copied.
 */
export const hospitality: Article[] = [
  {
    slug: 'textiles-hotel-guests-remember',
    category: 'hospitality',
    status: 'published',
    approved: true,
    publishedAt: '2026-09-26',
    company: 'hospitality',
    related: ['hotel-bath-towel', 'satin-stripe-bed-linen-set', 'luxury-hotel-slippers'],
    translations: {
      en: {
        title: 'The textiles guests remember: how bed and bath shape a hotel stay',
        seoTitle: 'The textiles hotel guests remember',
        description:
          'Bed linen, towels and bathrobes are what guests touch most in a hotel. How textiles shape comfort, reviews and running costs, and what to weigh when choosing them.',
        body: [
          'Guests rarely remember the brand of a hotel’s sheets, but they always remember how the bed felt. Bed linen, towels and bathrobes are the parts of a stay guests touch most, and they quietly shape how the whole property is judged.',
          'Textiles are also among the details guests mention in reviews when something is wrong: sheets that have greyed, towels that have lost their softness or a pillow that has lost its shape. Each tells a guest something about the standards of the property.',
          'For hotel operators, the same textiles are operational equipment. They are washed at high temperatures, dried industrially and handled every day, so a specification that looks perfect in a showroom must also survive dozens of commercial wash cycles.',
          'The best textile programmes therefore balance three things: the comfort guests feel, the durability housekeeping needs, and the cost per guest-night over the product’s working life rather than the unit price alone.',
          'Consistency matters as much as quality. A well-matched set in every room, from the bed to the bath, gives a property a recognisable standard and makes restocking simpler for housekeeping.',
          'HADARA Hospitality works with hotels in the Gulf and Europe on exactly this balance, matching bed and bath textiles to each property’s segment, laundry routine and guest expectations.',
        ],
        image: image('insights/hotel-bed-linen'),
        imageAlt: 'Close view of crisp white hotel bed linen',
        imageCredit: photo.en,
        cta: visit('en'),
      },
      ar: {
        title: 'المنسوجات التي يتذكرها النزلاء: كيف تصنع غرفة النوم والحمّام تجربة الإقامة',
        seoTitle: 'المنسوجات التي يتذكرها نزلاء الفنادق',
        description:
          'البياضات والمناشف وأرواب الحمام أكثر ما يلمسه النزيل في الفندق. كيف تؤثر المنسوجات في الراحة والتقييمات وتكاليف التشغيل، وما الذي يُراعى عند اختيارها.',
        body: [
          'نادراً ما يتذكر النزيل علامة ملاءات الفندق، لكنه يتذكر دائماً شعوره بالسرير. فالبياضات والمناشف وأرواب الحمام أكثر ما يلمسه النزيل خلال إقامته، وهي تشكّل بهدوء حكمه على الفندق كله.',
          'والمنسوجات أيضاً من التفاصيل التي يذكرها النزلاء في تقييماتهم حين يكون هناك خلل: ملاءات فقدت بياضها، أو مناشف فقدت نعومتها، أو وسادة فقدت شكلها. وكل ذلك يقول للنزيل شيئاً عن معايير المكان.',
          'أما بالنسبة لمشغلي الفنادق، فهذه المنسوجات معدات تشغيلية، تُغسل بدرجات حرارة عالية وتُجفف صناعياً وتُستخدم يومياً، لذا فالمواصفات التي تبدو مثالية في صالة العرض يجب أن تصمد أيضاً أمام عشرات دورات الغسيل التجاري.',
          'ولذلك توازن أفضل برامج المنسوجات بين ثلاثة أمور: الراحة التي يشعر بها النزيل، والمتانة التي يحتاجها قسم التدبير الفندقي، والتكلفة لكل ليلة إقامة طوال عمر المنتج، لا سعر القطعة وحده.',
          'والاتساق لا يقل أهمية عن الجودة، فطقم متناسق في كل الغرف، من السرير إلى الحمّام، يمنح الفندق معياراً واضحاً ويسهّل إعادة التزويد على فرق التدبير الفندقي.',
          'وعلى هذا التوازن تحديداً تعمل حضارة للضيافة مع الفنادق في الخليج وأوروبا، فتطابق منسوجات السرير والحمّام مع فئة كل فندق وروتين الغسيل فيه وتوقعات نزلائه.',
        ],
        image: image('insights/hotel-bed-linen'),
        imageAlt: 'لقطة قريبة لبياضات فندقية بيضاء',
        imageCredit: photo.ar,
        cta: visit('ar'),
      },
      tr: {
        title:
          'Misafirlerin hatırladığı tekstiller: yatak ve banyo konaklamayı nasıl şekillendirir?',
        seoTitle: 'Otel misafirlerinin hatırladığı tekstiller',
        description:
          'Nevresim, havlu ve bornoz, misafirlerin otelde en çok dokunduğu ürünlerdir. Tekstilin konfora, yorumlara ve işletme maliyetine etkisi ve seçerken dikkat edilecekler.',
        body: [
          'Misafirler otel çarşaflarının markasını nadiren hatırlar, ama yatağın nasıl hissettirdiğini her zaman hatırlar. Nevresim, havlu ve bornoz konaklama boyunca en çok dokunulan ürünlerdir ve otelin bütününe dair yargıyı sessizce şekillendirir.',
          'Tekstiller, bir sorun olduğunda misafir yorumlarında da yer alır: grileşmiş çarşaflar, yumuşaklığını yitirmiş havlular ya da şeklini kaybetmiş bir yastık. Her biri misafire otelin standartları hakkında bir şey söyler.',
          'Otel işletmecileri için aynı tekstiller birer işletme ekipmanıdır. Yüksek sıcaklıkta yıkanır, endüstriyel olarak kurutulur ve her gün kullanılır; bu yüzden showroomda kusursuz görünen bir ürünün düzinelerce endüstriyel yıkamaya da dayanması gerekir.',
          'Bu nedenle en iyi tekstil programları üç şeyi dengeler: misafirin hissettiği konfor, kat hizmetlerinin ihtiyaç duyduğu dayanıklılık ve yalnızca birim fiyat değil, ürünün kullanım ömrü boyunca konaklama gecesi başına maliyet.',
          'Tutarlılık da kalite kadar önemlidir. Yataktan banyoya her odada uyumlu bir set, otele tanınan bir standart kazandırır ve kat hizmetleri için ikmali kolaylaştırır.',
          'HADARA Hospitality, Körfez ve Avrupa’daki otellerle tam da bu denge üzerine çalışır; yatak ve banyo tekstillerini her otelin segmentine, çamaşırhane düzenine ve misafir beklentilerine göre eşleştirir.',
        ],
        image: image('insights/hotel-bed-linen'),
        imageAlt: 'Beyaz otel nevresimine yakından bakış',
        imageCredit: photo.tr,
        cta: visit('tr'),
      },
    },
  },
  {
    slug: 'hotel-bed-linen-beyond-thread-count',
    category: 'hospitality',
    status: 'published',
    approved: true,
    publishedAt: '2026-09-26',
    company: 'hospitality',
    related: ['satin-stripe-bed-linen-set', 'hotel-duvet-cover', 'hotel-fitted-sheet'],
    translations: {
      en: {
        title: 'Hotel bed linen: looking beyond thread count',
        description:
          'Thread count is only part of the story. Fibre, weave and laundry performance decide how hotel bed linen feels and lasts; the right choice depends on the property.',
        body: [
          'Thread count is usually the first number hotels compare when buying bed linen, yet it tells only part of the story. Two sheets with the same count can feel very different in the guest room, and different again after fifty commercial washes.',
          'Thread count measures the threads woven into one square inch of fabric. Some labels inflate it by counting multi-ply yarns several times, so an honestly counted 300 can outperform a sheet marketed at 800.',
          'Fibre quality and weave usually matter more. Long-staple cotton is stronger and softer, percale gives a crisp, cool finish, and sateen a smoother drape with a subtle sheen.',
          'The right specification also depends on the segment. A durable 180–200 thread count percale suits many 3-star hotels, a 250 thread count sateen or percale meets 4-star expectations, and 5-star properties are judged on the whole bed: sheets, duvet weight and decorative layers together.',
          'Whatever the tier, the most reliable test is a practical one: request a physical sample and put it through the property’s own laundry cycle before committing to a bulk order.',
        ],
        image: image('hospitality/fitted-sheet'),
        imageAlt: 'Fitted white sheet on a hotel mattress',
        imageCredit: photo.en,
        facts: [
          ['180–200 TC', 'Durable percale for 3★ hotels'],
          ['250 TC', 'Sateen or percale for 4★ hotels'],
          ['Whole bed', 'What 5★ guests judge'],
        ],
        cta: guide('en'),
      },
      ar: {
        title: 'بياضات الفنادق: ما وراء عدد الخيوط',
        description:
          'عدد الخيوط ليس سوى جزء من الصورة، فالألياف والنسيج والأداء في الغسيل هي ما يحدد ملمس بياضات الفنادق وعمرها، والاختيار الصحيح يختلف من فندق إلى آخر.',
        body: [
          'عدد الخيوط هو غالباً أول رقم تقارنه الفنادق عند شراء البياضات، لكنه لا يروي سوى جزء من القصة. فقد يختلف ملمس ملاءتين بالعدد نفسه في غرفة النزيل، ثم يختلف مجدداً بعد خمسين غسلة تجارية.',
          'يقيس هذا الرقم عدد الخيوط المنسوجة في بوصة مربعة واحدة من القماش، وتضخّمه بعض الملصقات باحتساب الخيوط المزدوجة أكثر من مرة، فقد تتفوق ملاءة بعدد حقيقي يبلغ 300 على أخرى تُسوَّق بـ 800.',
          'وغالباً ما تكون جودة الألياف ونوع النسيج أهم، فالقطن طويل التيلة أقوى وأنعم، ونسيج البيركال يمنح ملمساً منعشاً ومشدوداً، والساتان انسيابية أنعم ولمعة خفيفة.',
          'وتعتمد المواصفات المناسبة أيضاً على فئة الفندق، فبيركال متين بعدد خيوط بين 180 و200 يناسب كثيراً من فنادق الثلاث نجوم، وساتان أو بيركال بعدد 250 يلبي توقعات فنادق الأربع نجوم، أما فنادق الخمس نجوم فتُقيَّم على السرير كاملاً: الملاءات ووزن اللحاف والطبقات الزخرفية معاً.',
          'ومهما كانت الفئة، يبقى الاختبار العملي هو الأوثق: اطلب عينة فعلية وأخضعها لدورة الغسيل في فندقك قبل الالتزام بطلبية كبيرة.',
        ],
        image: image('hospitality/fitted-sheet'),
        imageAlt: 'ملاءة بيضاء مطاطية على فرشة فندقية',
        imageCredit: photo.ar,
        facts: [
          // The isolate keeps the range in reading order inside right-to-left text.
          ['⁦180–200⁩ خيط', 'بيركال متين لفنادق الثلاث نجوم'],
          ['250 خيطاً', 'ساتان أو بيركال لفنادق الأربع نجوم'],
          ['السرير كاملاً', 'ما يقيّمه نزلاء الخمس نجوم'],
        ],
        cta: guide('ar'),
      },
      tr: {
        title: 'Otel nevresimleri: iplik sayısının ötesine bakmak',
        seoTitle: 'Otel nevresimleri: iplik sayısının ötesi',
        description:
          'İplik sayısı hikâyenin yalnızca bir parçası. Otel nevresiminin hissini ve ömrünü lif, dokuma ve yıkama performansı belirler; doğru seçim otele göre değişir.',
        body: [
          'İplik sayısı, oteller nevresim alırken genellikle karşılaştırdıkları ilk rakamdır; ama hikâyenin yalnızca bir kısmını anlatır. Aynı iplik sayısına sahip iki çarşaf misafir odasında çok farklı hissettirebilir, elli endüstriyel yıkamadan sonra ise yine farklı.',
          'İplik sayısı, kumaşın bir inç karesine dokunan iplikleri ölçer. Bazı etiketler katlı iplikleri birkaç kez sayarak bu rakamı şişirir; dürüstçe sayılmış 300’lük bir çarşaf, 800 diye pazarlanan birinden daha iyi performans gösterebilir.',
          'Lif kalitesi ve dokuma çoğu zaman daha önemlidir. Uzun elyaflı pamuk daha güçlü ve yumuşaktır; perkal serin ve diri bir his, saten ise hafif parlak ve daha yumuşak bir döküm verir.',
          'Doğru özellik segmente de bağlıdır. Dayanıklı 180–200 iplik perkal birçok 3 yıldızlı otele uyar, 250 iplik saten veya perkal 4 yıldız beklentilerini karşılar; 5 yıldızlı oteller ise çarşaf, yorgan ağırlığı ve dekoratif katmanlarla yatağın bütünüyle değerlendirilir.',
          'Segment ne olursa olsun en güvenilir test pratiktir: toplu siparişten önce fiziksel bir numune isteyin ve onu otelinizin kendi yıkama döngüsünden geçirin.',
        ],
        image: image('hospitality/fitted-sheet'),
        imageAlt: 'Otel yatağında beyaz lastikli çarşaf',
        imageCredit: photo.tr,
        facts: [
          ['180–200 TC', '3★ oteller için dayanıklı perkal'],
          ['250 TC', '4★ oteller için saten veya perkal'],
          ['Yatağın bütünü', '5★ misafirlerin değerlendirdiği'],
        ],
        cta: guide('tr'),
      },
    },
  },
  {
    slug: 'hotel-towels-choosing-gsm',
    category: 'hospitality',
    status: 'published',
    approved: true,
    publishedAt: '2026-09-26',
    company: 'hospitality',
    related: ['hotel-bath-towel', 'hotel-bath-sheet', 'hotel-hand-towel'],
    translations: {
      en: {
        title: 'Hotel towels: matching weight to the property',
        seoTitle: 'Hotel towels: choosing the right GSM',
        description:
          'GSM shapes a towel’s absorbency, feel, drying time and laundry cost. How hotels can match towel weight to their segment and use instead of choosing the heaviest.',
        body: [
          'GSM, grams per square metre, is the standard measure of a towel’s density. It is tempting to treat a higher number as simply better, but in a working hotel that assumption quickly becomes expensive.',
          'Heavier towels are thicker, more absorbent and feel more luxurious. They also take longer to dry between guest turnovers, cost more to launder and add weight to every shipment, which can turn a busy bathroom into a housekeeping bottleneck.',
          'The better approach is to match weight to use: around 400–500 GSM for hand and face towels that change often, 500–600 GSM for everyday bath towels in 3 and 4-star hotels, 600–700 GSM for bath towels and mats in 4 and 5-star properties, and 700 GSM and above for spa, pool and signature towels.',
          'Construction matters as much as weight. The cotton and the hems decide how a towel looks after months of industrial washing, not only on the day it arrives.',
          'The right choice balances guest comfort with drying capacity, laundry cycle time and replacement budget, a trade-off worth modelling against the property’s own occupancy before placing an order.',
        ],
        image: image('hospitality/hotel-bath-sheet'),
        imageAlt: 'Folded white hotel bath towels on a rack',
        imageCredit: photo.en,
        facts: [
          ['400–500 GSM', 'Hand and face towels'],
          ['500–600 GSM', 'Bath towels, 3–4★ hotels'],
          ['600–700 GSM', 'Bath towels, 4–5★ hotels'],
        ],
        cta: guide('en'),
      },
      ar: {
        title: 'مناشف الفنادق: اختيار الوزن المناسب لكل فندق',
        seoTitle: 'مناشف الفنادق: اختيار الوزن المناسب',
        description:
          'يحدد وزن المنشفة امتصاصها وملمسها ووقت تجفيفها وتكلفة غسيلها. كيف تختار الفنادق وزن المناشف وفق فئتها واستخدامها بدلاً من اختيار الأثقل فحسب.',
        body: [
          'يُقاس وزن المنشفة بالغرام لكل متر مربع (GSM)، وهو المقياس المعتاد لكثافتها. ومن المغري اعتبار الرقم الأعلى أفضل دائماً، لكن هذا الافتراض يصبح مكلفاً بسرعة في فندق يعمل يومياً.',
          'فالمناشف الأثقل أسمك وأكثر امتصاصاً وأفخم ملمساً، لكنها تحتاج وقتاً أطول لتجف بين نزيل وآخر، وتكلف أكثر في الغسيل، وتزيد وزن كل شحنة، ما قد يجعل الحمّامات كثيرة الاستخدام عبئاً على فرق التدبير الفندقي.',
          'والأفضل مطابقة الوزن مع الاستخدام: من 400 إلى 500 غرام لمناشف اليد والوجه التي تُبدَّل كثيراً، ومن 500 إلى 600 لمناشف الاستحمام اليومية في فنادق الثلاث والأربع نجوم، ومن 600 إلى 700 لمناشف الاستحمام ودواسات الحمّام في فنادق الأربع والخمس نجوم، و700 غرام فما فوق لمناشف السبا والمسبح والمناشف المميزة.',
          'والصناعة لا تقل أهمية عن الوزن، فنوعية القطن والحواف هي التي تحدد شكل المنشفة بعد أشهر من الغسيل الصناعي، لا يوم وصولها فقط.',
          'ويوازن الاختيار الصحيح بين راحة النزيل وسعة التجفيف ومدة دورة الغسيل وميزانية الاستبدال، وهي معادلة تستحق دراستها وفق نسبة إشغال الفندق قبل تقديم الطلب.',
        ],
        image: image('hospitality/hotel-bath-sheet'),
        imageAlt: 'مناشف استحمام فندقية بيضاء مطوية على رف',
        imageCredit: photo.ar,
        facts: [
          ['⁦400–500⁩ غرام', 'مناشف اليد والوجه'],
          ['⁦500–600⁩ غرام', 'مناشف الاستحمام لفنادق الثلاث والأربع نجوم'],
          ['⁦600–700⁩ غرام', 'مناشف الاستحمام لفنادق الأربع والخمس نجوم'],
        ],
        cta: guide('ar'),
      },
      tr: {
        title: 'Otel havluları: ağırlığı otele göre seçmek',
        seoTitle: 'Otel havluları: doğru GSM nasıl seçilir?',
        description:
          'GSM, bir havlunun emiciliğini, hissini, kuruma süresini ve yıkama maliyetini belirler. Oteller havlu ağırlığını segmentlerine ve kullanım amacına göre nasıl seçmeli?',
        body: [
          'GSM, yani metrekare başına gram, bir havlunun yoğunluğunun standart ölçüsüdür. Daha yüksek rakamı doğrudan daha iyi saymak cazip gelir, ancak çalışan bir otelde bu varsayım kısa sürede pahalıya mal olur.',
          'Daha ağır havlular daha kalın, daha emici ve daha lüks hissettirir. Ancak misafir değişimleri arasında daha geç kurur, yıkaması daha pahalıdır ve her sevkiyata ağırlık ekler; yoğun kullanılan bir banyoyu kat hizmetleri için darboğaza çevirebilir.',
          'Daha iyi yaklaşım, ağırlığı kullanıma göre seçmektir: sık değişen el ve yüz havluları için yaklaşık 400–500 GSM, 3 ve 4 yıldızlı otellerde günlük banyo havluları için 500–600 GSM, 4 ve 5 yıldızlı otellerde banyo havluları ve paspaslar için 600–700 GSM, spa, havuz ve imza havluları için 700 GSM ve üzeri.',
          'İşçilik de ağırlık kadar önemlidir. Pamuğun kalitesi ve kenar dikişleri, bir havlunun yalnızca geldiği gün değil, aylarca endüstriyel yıkamadan sonra nasıl göründüğünü belirler.',
          'Doğru seçim, misafir konforunu kurutma kapasitesi, yıkama süresi ve yenileme bütçesiyle dengeler; sipariş öncesinde bu dengeyi otelin kendi doluluğuna göre modellemek değerlidir.',
        ],
        image: image('hospitality/hotel-bath-sheet'),
        imageAlt: 'Rafta katlanmış beyaz otel banyo havluları',
        imageCredit: photo.tr,
        facts: [
          ['400–500 GSM', 'El ve yüz havluları'],
          ['500–600 GSM', 'Banyo havluları, 3–4★ oteller'],
          ['600–700 GSM', 'Banyo havluları, 4–5★ oteller'],
        ],
        cta: guide('tr'),
      },
    },
  },
  {
    slug: 'turkiye-hub-for-hotel-textiles',
    category: 'trade',
    status: 'published',
    approved: true,
    publishedAt: '2026-09-26',
    company: 'hospitality',
    related: ['hotel-bath-towel', 'satin-stripe-bed-linen-set', 'hotel-blackout-curtains'],
    translations: {
      en: {
        title: 'Why Türkiye remains a hub for hotel textiles',
        description:
          'Decades of cotton, weaving and finishing expertise and short routes to Europe and the Gulf make Türkiye a natural source of hotel textiles. What buyers should check.',
        body: [
          'Türkiye has supplied hotel textiles to Europe and the Gulf for decades. Its position is built on cotton cultivation and on weaving and finishing infrastructure concentrated in a small number of industrial regions.',
          'Many manufacturers there are used to requirements specific to hospitality: colourfastness against commercial bleach, seams built for industrial tumble drying, and production runs sized for a property’s ongoing par stock rather than only large retail orders.',
          'Geography helps as well. Export routes to Europe, the Gulf and North Africa are shorter and more established than from many competing regions, which shows up in more predictable lead times.',
          'The capability only becomes an advantage when the supplier relationship is managed well. Buyers should ask which region and facility will produce their order, test a physical sample in their own laundry, confirm export documentation to their country, and agree specifications and terms in writing before production begins.',
          'That is why HADARA Hospitality is based in Istanbul: to work directly with manufacturing partners across Türkiye on behalf of hotels in the Gulf region and Europe.',
        ],
        image: image('insights/hotel-bed-blanket'),
        imageAlt: 'Woven blanket folded over the end of a hotel bed',
        imageCredit: photo.en,
        cta: visit('en'),
      },
      ar: {
        title: 'لماذا تبقى تركيا مركزاً لمنسوجات الفنادق',
        description:
          'عقود من الخبرة في القطن والنسيج والتشطيب، وطرق شحن قصيرة إلى أوروبا والخليج، تجعل تركيا مصدراً طبيعياً لمنسوجات الفنادق. وهذا ما ينبغي للمشتري التحقق منه.',
        body: [
          'تورّد تركيا منسوجات الفنادق إلى أوروبا والخليج منذ عقود، وتستند مكانتها إلى زراعة القطن وبنية تحتية للنسيج والتشطيب تتركز في عدد محدود من المناطق الصناعية.',
          'واعتاد كثير من المصنّعين هناك على متطلبات خاصة بقطاع الضيافة، مثل ثبات الألوان أمام مواد التبييض التجارية، ودرزات مصممة للتجفيف الصناعي، ودفعات إنتاج تناسب احتياجات الفندق المستمرة من المخزون، لا الطلبيات الكبيرة لقطاع التجزئة فقط.',
          'وتساعد الجغرافيا أيضاً، فطرق التصدير إلى أوروبا والخليج وشمال أفريقيا أقصر وأكثر رسوخاً من كثير من المناطق المنافسة، وهو ما ينعكس في مواعيد تسليم أكثر قابلية للتوقع.',
          'لكن هذه القدرة لا تصبح ميزة إلا حين تُدار العلاقة مع المورّد جيداً. فعلى المشتري أن يسأل عن المنطقة والمصنع الذي سينتج طلبيته، وأن يختبر عينة فعلية في مغسلة فندقه، وأن يتأكد من مستندات التصدير إلى بلده، وأن يتفق على المواصفات والشروط كتابياً قبل بدء الإنتاج.',
          'ولهذا تتخذ حضارة للضيافة من إسطنبول مقراً لها، لتعمل مباشرة مع شركاء التصنيع في أنحاء تركيا لصالح الفنادق في منطقة الخليج وأوروبا.',
        ],
        image: image('insights/hotel-bed-blanket'),
        imageAlt: 'بطانية منسوجة مطوية على طرف سرير فندقي',
        imageCredit: photo.ar,
        cta: visit('ar'),
      },
      tr: {
        title: 'Türkiye neden otel tekstilinin merkezi olmaya devam ediyor?',
        seoTitle: 'Türkiye neden otel tekstilinin merkezi?',
        description:
          'Pamuk, dokuma ve terbiyede onlarca yıllık birikim ve Avrupa ile Körfez’e kısa rotalar Türkiye’yi otel tekstilinde doğal bir kaynak yapıyor. Alıcılar neye bakmalı?',
        body: [
          'Türkiye, onlarca yıldır Avrupa ve Körfez’e otel tekstili tedarik ediyor. Bu konum; pamuk üretimine ve az sayıda sanayi bölgesinde yoğunlaşan dokuma ve terbiye altyapısına dayanıyor.',
          'Oradaki pek çok üretici konaklama sektörüne özgü gerekliliklere alışkındır: endüstriyel ağartıcılara karşı renk haslığı, endüstriyel kurutmaya dayanıklı dikişler ve yalnızca büyük perakende siparişlerine değil, bir otelin süregelen stok ihtiyacına göre boyutlanan üretim partileri.',
          'Coğrafya da yardımcı olur. Avrupa, Körfez ve Kuzey Afrika’ya ihracat rotaları birçok rakip bölgeye göre daha kısa ve daha yerleşiktir; bu da daha öngörülebilir teslim sürelerine yansır.',
          'Ancak bu kapasite, tedarikçi ilişkisi iyi yönetildiğinde avantaja dönüşür. Alıcılar siparişlerinin hangi bölgede ve tesiste üretileceğini sormalı, fiziksel bir numuneyi kendi çamaşırhanelerinde test etmeli, kendi ülkelerine ihracat belgelerini teyit etmeli ve üretim başlamadan önce özellikleri ve koşulları yazılı olarak kararlaştırmalıdır.',
          'HADARA Hospitality’nin İstanbul’da bulunmasının nedeni de budur: Körfez bölgesi ve Avrupa’daki oteller adına Türkiye genelindeki üretim ortaklarıyla doğrudan çalışmak.',
        ],
        image: image('insights/hotel-bed-blanket'),
        imageAlt: 'Otel yatağının ucuna katlanmış dokuma battaniye',
        imageCredit: photo.tr,
        cta: visit('tr'),
      },
    },
  },
  {
    slug: 'durable-hotel-textiles-sustainability',
    category: 'hospitality',
    status: 'published',
    approved: true,
    publishedAt: '2026-09-26',
    company: 'hospitality',
    related: ['hotel-bath-towel', 'hotel-fitted-sheet', 'waterproof-mattress-protector'],
    translations: {
      en: {
        title: 'Durability: the most practical form of sustainability in hotel textiles',
        seoTitle: 'Durable hotel textiles and sustainability',
        description:
          'A towel that lasts longer has a smaller footprint than one replaced three times. How durability, sourcing and smarter ordering make hotel textiles more sustainable.',
        body: [
          'Sustainability in hotel textiles has moved from a marketing line to a real purchasing criterion, driven as much by owners watching operating costs as by guests asking where products come from.',
          'The most practical lever is durability. A towel that survives 150 wash cycles has a smaller footprint than a cheaper one replaced three times over the same period, and it costs less per guest-night too.',
          'Durability should be specified, not assumed. Before ordering, ask how many industrial wash cycles a fabric was tested against, how much it shrinks after the first washes, whether the dye resists commercial bleach and hot water, and how seams and hems hold up under repeated tumble drying.',
          'Sourcing comes next: where the raw fibre is grown and processed, how the manufacturing partner manages water and dye discharge, and whether orders can be consolidated into fewer shipments instead of frequent small reorders.',
          'A credible programme does not have to change everything at once. Starting with the highest-volume categories, towels and bed linen, and asking suppliers for real answers on fibre origin and durability is a step both owners and guests can see.',
        ],
        image: image('insights/quilted-pillow-protector'),
        imageAlt: 'Quilted white pillow protector',
        imageCredit: photo.en,
        cta: visit('en'),
      },
      ar: {
        title: 'المتانة: الشكل الأكثر عملية للاستدامة في منسوجات الفنادق',
        seoTitle: 'منسوجات الفنادق المتينة والاستدامة',
        description:
          'المنشفة التي تدوم أطول أثرها البيئي أقل من منشفة أرخص تُستبدل ثلاث مرات. كيف تجعل المتانة والتوريد المدروس والطلب الذكي برامج منسوجات الفنادق أكثر استدامة.',
        body: [
          'انتقلت الاستدامة في منسوجات الفنادق من شعار تسويقي إلى معيار شراء حقيقي، يدفعه الملاك الذين يراقبون تكاليف التشغيل بقدر ما يدفعه النزلاء الذين يسألون عن مصدر المنتجات.',
          'وأكثر الأدوات عملية هي المتانة، فالمنشفة التي تصمد 150 دورة غسيل أثرها البيئي أقل من منشفة أرخص تُستبدل ثلاث مرات في الفترة نفسها، كما أن تكلفتها لكل ليلة إقامة أقل أيضاً.',
          'وينبغي أن تُحدَّد المتانة في المواصفات لا أن تُفترض. فقبل الطلب، اسأل: كم دورة غسيل صناعي اختُبر عليها القماش؟ وكم ينكمش بعد الغسلات الأولى؟ وهل تثبت ألوانه أمام مواد التبييض التجارية والماء الساخن؟ وكيف تصمد الدرزات والحواف أمام التجفيف المتكرر؟',
          'ثم يأتي التوريد: أين تُزرع الألياف الخام وتُعالج، وكيف يدير شريك التصنيع المياه وتصريف الأصباغ، وهل يمكن تجميع الطلبيات في شحنات أقل بدلاً من طلبات صغيرة متكررة.',
          'ولا يحتاج البرنامج الموثوق إلى تغيير كل شيء دفعة واحدة، فالبدء بالفئات الأعلى استهلاكاً، أي المناشف والبياضات، وطلب إجابات حقيقية من الموردين عن مصدر الألياف ومتانتها خطوة يراها الملاك والنزلاء معاً.',
        ],
        image: image('insights/quilted-pillow-protector'),
        imageAlt: 'واقي وسادة أبيض مبطّن',
        imageCredit: photo.ar,
        cta: visit('ar'),
      },
      tr: {
        title: 'Dayanıklılık: otel tekstilinde sürdürülebilirliğin en pratik biçimi',
        seoTitle: 'Dayanıklı otel tekstili ve sürdürülebilirlik',
        description:
          'Uzun ömürlü bir havlunun ayak izi, üç kez yenilenen ucuz bir havludan küçüktür. Dayanıklılık ve bilinçli tedarik otel tekstilini nasıl sürdürülebilir kılar?',
        body: [
          'Otel tekstilinde sürdürülebilirlik bir pazarlama cümlesinden gerçek bir satın alma kriterine dönüştü; bunu işletme maliyetlerini izleyen sahipler kadar ürünlerin nereden geldiğini soran misafirler de yönlendiriyor.',
          'En pratik araç dayanıklılıktır. 150 yıkamaya dayanan bir havlunun ayak izi, aynı sürede üç kez yenilenen daha ucuz bir havludan küçüktür; konaklama gecesi başına maliyeti de daha düşüktür.',
          'Dayanıklılık varsayılmamalı, şartnameye yazılmalıdır. Sipariş öncesinde kumaşın kaç endüstriyel yıkamaya karşı test edildiğini, ilk yıkamalardan sonra ne kadar çektiğini, boyanın endüstriyel ağartıcıya ve sıcak suya dayanıp dayanmadığını ve dikişlerin tekrarlanan kurutmada nasıl dayandığını sorun.',
          'Sonraki adım tedariktir: ham lifin nerede yetiştirilip işlendiği, üretim ortağının su ve boya atıklarını nasıl yönettiği ve siparişlerin sık küçük siparişler yerine daha az sevkiyatta birleştirilip birleştirilemeyeceği.',
          'Güvenilir bir program her şeyi bir anda değiştirmek zorunda değildir. En yüksek hacimli kategorilerle, havlu ve nevresimle başlamak ve tedarikçilerden lif kaynağı ile dayanıklılık konusunda gerçek yanıtlar istemek, sahiplerin ve misafirlerin görebileceği bir adımdır.',
        ],
        image: image('insights/quilted-pillow-protector'),
        imageAlt: 'Kapitone beyaz yastık alezi',
        imageCredit: photo.tr,
        cta: visit('tr'),
      },
    },
  },
  {
    slug: 'hotel-bed-linen-by-star-rating',
    category: 'hospitality',
    status: 'published',
    approved: true,
    publishedAt: '2026-10-08',
    company: 'hospitality',
    related: ['satin-stripe-bed-linen-set', 'hotel-duvet-cover', 'goose-down-hotel-duvet'],
    translations: {
      en: {
        title: 'Hotel bed linen for 3, 4 and 5-star hotels',
        seoTitle: 'What bed linen do 3, 4 and 5-star hotels use?',
        description:
          'What bed sheets do 3, 4 and 5-star hotels use? Thread count, percale or sateen and cotton quality for each star rating, and why a laundry-tested sample matters.',
        body: [
          'A 3-star city hotel and a 5-star resort should not buy the same bed linen. The right specification follows the guests’ expectations, the room rate and the laundry programme, not the highest thread count on a price list.',
          'At 3-star level, guests notice crisp, clean and well-pressed sheets rather than a number on a label. A durable percale of around 180–200 thread count in long-staple cotton, chosen for how it survives washing, usually serves better than a “premium” sheet that wears out sooner.',
          'At 4-star level, guests expect a softer hand and a fuller-looking bed. A sateen or percale of around 250 thread count with a mid-weight duvet usually meets that expectation without paying for gains guests will not feel.',
          'At 5-star and resort properties, guests judge the whole bed rather than the sheet alone: a sateen finish, a choice of duvet weights and a decorative layer all shape the made bed they remember and photograph.',
          'At every level, three things matter more than the label: the quality and staple length of the cotton, the weave (percale for a crisp finish, sateen for a softer drape) and whether the fabric holds up in the hotel’s own commercial laundry. That is why a specification is best checked on a sample, washed in that laundry, before a bulk order.',
        ],
        image: image('insights/hotel-linen-star-rating'),
        imageAlt: 'Hotel bed with white striped sateen linen and pillows',
        imageCredit: illustration.en,
        facts: [
          ['180–200 TC', 'Durable percale, 3★'],
          ['~250 TC', 'Sateen or percale, 4★'],
          ['The whole bed', 'Sateen and duvet options, 5★'],
        ],
        cta: page('en', '/collections/bed-linen', bedLinen),
      },
      ar: {
        title: 'بياضات الأسرّة لفنادق 3 و4 و5 نجوم',
        seoTitle: 'ما بياضات الأسرّة في فنادق 3 و4 و5 نجوم؟',
        description:
          'البياضات المناسبة ليست الأغلى، بل تلك التي تناسب فئة الفندق ونزلاءه ونظام الغسيل فيه. دليل لاختيار بياضات الأسرّة لفنادق الثلاث والأربع والخمس نجوم.',
        body: [
          'لا ينبغي لفندق مدينة من فئة ثلاث نجوم ومنتجع من فئة خمس نجوم أن يشتريا البياضات نفسها. فالمواصفات الصحيحة تتبع توقعات النزلاء وسعر الغرفة ونظام الغسيل، لا أعلى عدد خيوط في قائمة الأسعار.',
          'في فنادق الثلاث نجوم يلاحظ النزيل نظافة الشراشف وانتعاشها وكيّها الجيد أكثر من أي رقم على البطاقة. ولذلك يخدم قماش البيركال المتين من القطن طويل التيلة، بعدد خيوط بين 180 و200 تقريباً، أفضل من شرشف «فاخر» يبلى أسرع.',
          'وفي فنادق الأربع نجوم يتوقع النزيل ملمساً أنعم وسريراً يبدو أكثر امتلاءً، وغالباً ما يلبّي ذلك قماش ساتان أو بيركال بعدد خيوط يقارب 250 مع لحاف متوسط الوزن، دون دفع ثمن فروق لا يشعر بها النزيل.',
          'أما فنادق الخمس نجوم والمنتجعات فيحكم فيها النزيل على السرير كاملاً لا على الشرشف وحده: لمسة الساتان، وخيارات أوزان اللحاف، وطبقة زخرفية، كلها تصنع السرير الذي يتذكره النزيل ويصوّره.',
          'وفي كل الفئات تبقى ثلاثة أمور أهم من البطاقة: جودة القطن وطول تيلته، ونوع النسج (البيركال لملمس منتعش والساتان لانسدال أنعم)، وصمود القماش في مغسلة الفندق نفسه. لذلك يُستحسن اختبار المواصفات على عيّنة تُغسل في تلك المغسلة قبل الطلب الكبير.',
        ],
        image: image('insights/hotel-linen-star-rating'),
        imageAlt: 'سرير فندقي ببياضات ساتان بيضاء مخططة ووسائد',
        imageCredit: illustration.ar,
        facts: [
          ['⁦180–200⁩ خيط', 'بيركال متين، 3 نجوم'],
          ['نحو 250 خيطاً', 'ساتان أو بيركال، 4 نجوم'],
          ['السرير كاملاً', 'ساتان وخيارات لحاف، 5 نجوم'],
        ],
        cta: page('ar', '/collections/bed-linen', bedLinen),
      },
      tr: {
        title: '3, 4 ve 5 yıldızlı oteller için yatak tekstili',
        seoTitle: '5 yıldızlı otellerde hangi nevresim kullanılır?',
        description:
          'Doğru nevresim en pahalısı değil; otelin yıldız sınıfına, misafirlerine ve çamaşırhanesine uygun olandır. 3, 4 ve 5 yıldızlı oteller için yatak tekstili rehberi.',
        body: [
          '3 yıldızlı bir şehir oteliyle 5 yıldızlı bir tatil köyü aynı yatak tekstilini almamalı. Doğru şartname, fiyat listesindeki en yüksek iplik sayısını değil; misafir beklentisini, oda fiyatını ve yıkama programını izler.',
          '3 yıldızlı otellerde misafir, etiketteki rakamdan çok çarşafların temizliğini, canlılığını ve ütüsünü fark eder. Uzun elyaflı pamuktan, yaklaşık 180–200 iplik sayılı dayanıklı bir perkal, daha çabuk yıpranan “premium” bir çarşaftan genellikle daha iyi hizmet verir.',
          '4 yıldızlı otellerde misafir daha yumuşak bir dokunuş ve daha dolgun görünen bir yatak bekler. Yaklaşık 250 iplik sayılı saten ya da perkal ve orta ağırlıkta bir yorgan, misafirin hissetmeyeceği farklara para ödemeden bu beklentiyi çoğunlukla karşılar.',
          '5 yıldızlı otellerde ve tatil köylerinde misafir yalnızca çarşafı değil, yatağın bütününü değerlendirir: saten yüzey, farklı yorgan ağırlıkları ve dekoratif bir katman, misafirin hatırladığı ve fotoğrafladığı yatağı oluşturur.',
          'Her sınıfta üç şey etiketten daha önemlidir: pamuğun kalitesi ve elyaf uzunluğu, dokuma (canlı bir doku için perkal, daha yumuşak bir düşüş için saten) ve kumaşın otelin kendi endüstriyel çamaşırhanesinde dayanıp dayanmadığı. Bu yüzden şartnameyi toplu siparişten önce o çamaşırhanede yıkanan bir numuneyle denemek en doğrusudur.',
        ],
        image: image('insights/hotel-linen-star-rating'),
        imageAlt: 'Beyaz çizgili saten nevresimli ve yastıklı otel yatağı',
        imageCredit: illustration.tr,
        facts: [
          ['180–200 TC', 'Dayanıklı perkal, 3★'],
          ['~250 TC', 'Saten veya perkal, 4★'],
          ['Yatağın bütünü', 'Saten ve yorgan seçenekleri, 5★'],
        ],
        cta: page('tr', '/collections/bed-linen', bedLinen),
      },
    },
  },
  {
    slug: 'hotel-pillows-and-duvets',
    category: 'hospitality',
    status: 'published',
    approved: true,
    publishedAt: '2026-10-08',
    company: 'hospitality',
    related: ['goose-down-hotel-pillow', 'goose-down-hotel-duvet', 'waterproof-pillow-protector'],
    translations: {
      en: {
        title: 'Hotel pillows and duvets: firmness, fill and weight',
        seoTitle: 'How to choose hotel pillows and duvets',
        description:
          'Sheets get most of the attention, but the pillow and duvet shape a guest’s night. How hotels choose firmness, fill and duvet weight, and when to replace them.',
        body: [
          'Hotel bedding decisions tend to focus on sheets and thread count, yet it is the pillow under a guest’s head and the duvet over them that shape how the night feels, and how it is reviewed.',
          'There is no single right firmness. Rather than standardising on one pillow that suits some guests and disappoints others, many hotels offer a small, consistent range, typically soft and medium-firm.',
          'Microfibre fill has become the practical standard in hospitality: it keeps its shape through frequent commercial washing, resists clumping better than cheaper fills and avoids the allergy concerns some guests associate with down.',
          'Duvet weight should follow the climate and the season, not only the brand standard: light for warm climates and air-conditioned properties all year, medium as the safest default for most 3 to 5-star hotels, and heavier for mountain or resort properties with genuinely cold nights. One cover size and closure across the property keeps housekeeping simple.',
          'Pillows and duvet inserts lose loft and hygiene well before they look worn, so a planned replacement cycle protects comfort better than waiting until they look tired.',
        ],
        image: image('insights/hotel-pillows'),
        imageAlt: 'White hotel pillows on a made bed',
        imageCredit: illustration.en,
        facts: [
          ['Soft · medium-firm', 'A small pillow range'],
          ['Microfibre', 'The practical standard fill'],
          ['Light · medium · heavy', 'Duvet weight by climate'],
        ],
        cta: page('en', '/collections/pillows', pillows),
      },
      ar: {
        title: 'وسائد الفنادق ولحفها: كيف تختار الأنسب؟',
        description:
          'تنال الشراشف معظم الاهتمام، لكن الوسادة واللحاف هما ما يصنعان ليلة النزيل. كيف تختار الفنادق صلابة الوسائد وحشوها ووزن اللحاف، ومتى تستبدلها.',
        body: [
          'تتركز قرارات أسرّة الفنادق عادةً على الشراشف وعدد الخيوط، لكن الوسادة التي يضع النزيل رأسه عليها واللحاف الذي يتغطى به هما ما يصنعان إحساسه بالليلة، وتقييمه لها.',
          'لا توجد صلابة واحدة صحيحة للجميع. فبدلاً من اعتماد وسادة واحدة تناسب بعض النزلاء وتخيّب آخرين، تقدّم فنادق كثيرة تشكيلة صغيرة ثابتة، عادةً وسادة ناعمة وأخرى متوسطة الصلابة.',
          'وأصبح حشو الألياف الدقيقة (المايكروفايبر) المعيار العملي في الضيافة: يحافظ على شكله مع الغسيل التجاري المتكرر، ويقاوم التكتل أكثر من الحشوات الأرخص، ويتجنب مخاوف الحساسية التي يربطها بعض النزلاء بالريش.',
          'ويتبع وزن اللحاف المناخ والموسم لا معيار العلامة فقط: خفيف للمناطق الحارة والفنادق المكيفة طوال العام، ومتوسط كخيار آمن لمعظم فنادق الثلاث إلى الخمس نجوم، وأثقل للفنادق الجبلية والمنتجعات ذات الليالي الباردة فعلاً. كما أن توحيد مقاس غطاء اللحاف وطريقة إغلاقه في الفندق كله يسهّل عمل فرق التدبير الفندقي.',
          'وتفقد الوسائد وحشوات اللحف انتفاخها ومستوى نظافتها قبل أن يظهر عليها البلى بوقت طويل، لذا تحمي دورة استبدال مخططة راحة النزيل أكثر من الانتظار حتى يبدو عليها التعب.',
        ],
        image: image('insights/hotel-pillows'),
        imageAlt: 'وسائد فندقية بيضاء على سرير مرتب',
        imageCredit: illustration.ar,
        facts: [
          ['ناعمة ومتوسطة', 'تشكيلة وسائد صغيرة'],
          ['مايكروفايبر', 'الحشو العملي المعتاد'],
          ['خفيف · متوسط · ثقيل', 'وزن اللحاف حسب المناخ'],
        ],
        cta: page('ar', '/collections/pillows', pillows),
      },
      tr: {
        title: 'Otel yastıkları ve yorganları nasıl seçilir?',
        description:
          'Çarşaflar ilgiyi toplar, ancak misafirin gecesini yastık ve yorgan belirler. Oteller sertliği, dolguyu ve yorgan ağırlığını nasıl seçmeli, ne zaman yenilemeli?',
        body: [
          'Otel yatağıyla ilgili kararlar genellikle çarşaf ve iplik sayısına odaklanır; oysa gecenin nasıl geçtiğini ve nasıl yorumlandığını misafirin başını koyduğu yastık ve üzerine çektiği yorgan belirler.',
          'Herkese uyan tek bir sertlik yoktur. Bazı misafirleri memnun edip diğerlerini hayal kırıklığına uğratan tek bir yastık yerine birçok otel küçük ve tutarlı bir seçenek sunar; genellikle yumuşak ve orta sert.',
          'Mikrofiber dolgu konaklama sektöründe pratik standart haline geldi: sık endüstriyel yıkamada formunu korur, ucuz dolgulara göre daha az topaklanır ve bazı misafirlerin kaz tüyüyle ilişkilendirdiği alerji kaygısını taşımaz.',
          'Yorgan ağırlığı yalnızca marka standardına değil iklime ve mevsime göre seçilmelidir: sıcak iklimler ve yıl boyu klimalı oteller için hafif, 3–5 yıldızlı otellerin çoğu için en güvenli varsayılan olarak orta, gerçekten soğuk gecelerin yaşandığı dağ otelleri ve tatil köyleri için daha ağır. Tüm otelde tek bir nevresim ölçüsü ve kapama sistemi kat hizmetlerini kolaylaştırır.',
          'Yastıklar ve yorgan içleri, yıpranmış görünmeden çok önce kabarıklığını ve hijyenini kaybeder; bu yüzden planlı bir yenileme döngüsü misafir konforunu, eskidiği görülene kadar beklemekten daha iyi korur.',
        ],
        image: image('insights/hotel-pillows'),
        imageAlt: 'Hazırlanmış yatakta beyaz otel yastıkları',
        imageCredit: illustration.tr,
        facts: [
          ['Yumuşak · orta sert', 'Küçük bir yastık seçkisi'],
          ['Mikrofiber', 'Pratik standart dolgu'],
          ['Hafif · orta · ağır', 'İklime göre yorgan ağırlığı'],
        ],
        cta: page('tr', '/collections/pillows', pillows),
      },
    },
  },
  {
    slug: 'spa-bathrobes-and-towels',
    category: 'hospitality',
    status: 'published',
    approved: true,
    publishedAt: '2026-10-08',
    company: 'hospitality',
    related: ['hotel-spa-towel', 'luxury-hotel-slippers', 'hotel-bath-sheet'],
    translations: {
      en: {
        title: 'Spa bathrobes and towels that last',
        description:
          'Spa textiles must feel indulgent yet survive constant moisture and frequent washing. Terry or waffle, towel weight and what to specify for high-frequency use.',
        body: [
          'Spa and wellness textiles face a harder mix of demands than almost any other hotel category: they must feel indulgent at first touch, survive far more frequent laundering than a guest-room towel and keep their shape and softness through it.',
          'Terry and waffle do different jobs. Terry robes and towels offer the most absorbency and a familiar plush feel, the right choice for pool and bath-focused properties. Waffle weaves are lighter and dry faster, better suited to warm climates and treatment spas where guests move often between wet and dry areas.',
          'For high-frequency use, specifications usually include heavier towels of around 700–800 GSM that outlast frequent washing, reinforced seams on robes, and fabric that resists pilling after high-heat industrial drying.',
          'Consistency matters too: buying from the same supplier keeps replacement stock matching the texture and colour already in use, so a spa never looks like a mix of generations.',
        ],
        image: image('insights/spa-bathrobe'),
        imageAlt: 'White bathrobe and towel hanging in a spa bathroom',
        imageCredit: illustration.en,
        facts: [
          ['Terry', 'Absorbent and plush'],
          ['Waffle', 'Light and fast-drying'],
          ['700–800 GSM', 'Spa towels for frequent washing'],
        ],
        cta: page('en', '/collections/robes', robes),
      },
      ar: {
        title: 'أرواب ومناشف السبا التي تدوم',
        description:
          'يجب أن تمنح منسوجات السبا إحساساً بالرفاهية وأن تتحمل الرطوبة الدائمة والغسيل المتكرر. التيري أم الوافل، ووزن المناشف، وما يلزم للاستخدام الكثيف.',
        body: [
          'تواجه منسوجات السبا والعافية متطلبات أصعب من أي فئة فندقية أخرى تقريباً: يجب أن تمنح إحساساً بالرفاهية من اللمسة الأولى، وأن تتحمل غسيلاً أكثر تكراراً بكثير من مناشف الغرف، وأن تحافظ على شكلها ونعومتها رغم ذلك.',
          'ولكلٍّ من التيري والوافل دور مختلف. فأرواب التيري ومناشفه تمنح أعلى امتصاص وملمساً وثيراً مألوفاً، وهي الخيار المناسب للفنادق التي تركز على المسابح والحمّامات. أما نسيج الوافل فأخف وزناً وأسرع جفافاً، وأنسب للمناطق الحارة ومراكز العلاج التي يتنقل فيها النزيل كثيراً بين المناطق الرطبة والجافة.',
          'وللاستخدام الكثيف تتضمن المواصفات عادةً مناشف أثقل بين 700 و800 غرام للمتر المربع تصمد أمام الغسيل المتكرر، وخياطة مقوّاة في الأرواب، وقماشاً يقاوم التوبّر بعد التجفيف الصناعي بالحرارة العالية.',
          'والثبات مهم أيضاً: الشراء من المورّد نفسه يجعل مخزون الاستبدال مطابقاً للملمس واللون المستخدمين، فلا يبدو السبا خليطاً من أجيال مختلفة من المنسوجات.',
        ],
        image: image('insights/spa-bathrobe'),
        imageAlt: 'روب حمّام أبيض ومنشفة معلّقان في حمّام سبا',
        imageCredit: illustration.ar,
        facts: [
          ['تيري', 'امتصاص عالٍ وملمس وثير'],
          ['وافل', 'خفيف وسريع الجفاف'],
          ['⁦700–800⁩ غرام', 'مناشف السبا للغسيل المتكرر'],
        ],
        cta: page('ar', '/collections/robes', robes),
      },
      tr: {
        title: 'Uzun ömürlü spa bornozları ve havluları',
        description:
          'Spa tekstili lüks hissettirmeli, ancak sürekli neme ve sık yıkamaya da dayanmalı. Havlu kumaş mı waffle mı, havlu ağırlığı ve yoğun kullanım için doğru şartname.',
        body: [
          'Spa ve wellness tekstili, neredeyse tüm otel kategorilerinden daha zorlu bir talep karışımıyla karşı karşıyadır: ilk dokunuşta lüks hissettirmeli, oda havlusundan çok daha sık yıkanmaya dayanmalı ve bu süreçte formunu ve yumuşaklığını korumalıdır.',
          'Havlu kumaş (terry) ve waffle farklı işler görür. Terry bornoz ve havlular en yüksek emiciliği ve tanıdık, kabarık bir dokuyu sunar; havuz ve banyo odaklı oteller için doğru seçimdir. Waffle dokuma daha hafiftir ve daha hızlı kurur; sıcak iklimlere ve misafirin ıslak ve kuru alanlar arasında sık geçtiği bakım odaklı spalara daha uygundur.',
          'Yoğun kullanım için şartnameler genellikle sık yıkamaya dayanan, yaklaşık 700–800 GSM ağırlığında daha ağır havluları, bornozlarda güçlendirilmiş dikişleri ve yüksek ısıda endüstriyel kurutmadan sonra tüylenmeye direnen kumaşı içerir.',
          'Tutarlılık da önemlidir: aynı tedarikçiden almak, yenileme stokunun kullanımdaki doku ve renkle eşleşmesini sağlar; böylece spa farklı kuşaklardan tekstillerin karışımı gibi görünmez.',
        ],
        image: image('insights/spa-bathrobe'),
        imageAlt: 'Spa banyosunda asılı beyaz bornoz ve havlu',
        imageCredit: illustration.tr,
        facts: [
          ['Terry', 'Emici ve kabarık'],
          ['Waffle', 'Hafif ve hızlı kuruyan'],
          ['700–800 GSM', 'Sık yıkanan spa havluları'],
        ],
        cta: page('tr', '/collections/robes', robes),
      },
    },
  },
  {
    slug: 'ordering-hotel-textiles',
    category: 'trade',
    status: 'published',
    approved: true,
    publishedAt: '2026-10-08',
    company: 'hospitality',
    related: ['hotel-bath-towel', 'satin-stripe-bed-linen-set', 'goose-down-hotel-pillow'],
    translations: {
      en: {
        title: 'Ordering hotel textiles: from inquiry to delivery',
        seoTitle: 'How hotels order textiles, step by step',
        description:
          'A complete request gets an accurate, comparable quotation in days. The five stages of a well-run hotel textile order and where delays usually begin.',
        body: [
          'Ordering textiles for a hotel is rarely a single transaction. Specifications have to be confirmed, samples tested and production planned against a real opening or delivery date, often across a language and a border.',
          'A well-run order moves through five stages: an inquiry that shares the property type, room count and categories needed; samples reviewed against the hotel’s own quality and laundry standards; approval that fixes specifications, quantities and terms in writing; production with regular progress updates; and delivery, with export documents and logistics arranged to the destination.',
          'The first stage decides how fast and how accurate the quotation will be. A complete request names the property type and star rating, quantities per product rather than “please quote your range”, any existing specifications to match (size, colour, GSM or thread count), the delivery city and target date, whether a sample is needed and any branding requirements.',
          'Grouping products precisely pays off: bath towels, hand towels and bath mats quoted separately give a price that can be compared with another offer, where a single line for “bed linen and towels” only returns a range.',
          'Delays rarely start on the factory floor. They usually come from specifications approved verbally instead of in writing, or from samples never tested in real laundry conditions before the bulk order, which is why a clear sampling and approval step saves time rather than costing it.',
        ],
        image: image('insights/hotel-linen-samples'),
        imageAlt: 'Folded white striped hotel bed linen and pillowcases',
        imageCredit: illustration.en,
        facts: [
          ['5 stages', 'From inquiry to delivery'],
          ['In writing', 'Specifications and terms'],
          ['Sample first', 'Tested before the bulk order'],
        ],
        cta: page('en', '/get-a-quote', quote),
      },
      ar: {
        title: 'طلب منسوجات الفنادق من الاستفسار إلى التسليم',
        description:
          'الطلب المكتمل يحصل على عرض سعر دقيق وقابل للمقارنة خلال أيام. المراحل الخمس لطلب منسوجات الفنادق بشكل منظم، ومن أين تبدأ التأخيرات عادةً.',
        body: [
          'نادراً ما يكون طلب منسوجات فندق صفقة واحدة سريعة. فالمواصفات تحتاج إلى تأكيد، والعيّنات إلى اختبار، والإنتاج إلى تخطيط وفق موعد افتتاح أو تسليم حقيقي، وغالباً عبر لغة وحدود مختلفة.',
          'ويمر الطلب المنظم بخمس مراحل: استفسار يوضح نوع المنشأة وعدد الغرف والفئات المطلوبة، ثم عيّنات تُراجع وفق معايير الجودة والغسيل في الفندق نفسه، ثم موافقة تثبّت المواصفات والكميات والشروط كتابةً، ثم إنتاج مع تحديثات منتظمة عن سيره، وأخيراً تسليم مع وثائق التصدير والشحن حتى الوجهة.',
          'والمرحلة الأولى هي التي تحدد سرعة عرض السعر ودقته. فالطلب المكتمل يذكر نوع الفندق وفئته، والكميات لكل منتج بدلاً من «أرسلوا لنا أسعار تشكيلتكم»، وأي مواصفات حالية يجب مطابقتها (المقاس واللون والوزن أو عدد الخيوط)، ومدينة التسليم والموعد المستهدف، وهل تلزم عيّنة، وأي متطلبات لوضع العلامة التجارية.',
          'ويفيد التحديد الدقيق للمنتجات: فتسعير مناشف الاستحمام ومناشف اليد ودواسات الحمّام كلٌّ على حدة يعطي سعراً يمكن مقارنته بعرض آخر، بينما لا يُرجع بند واحد باسم «بياضات ومناشف» إلا نطاقاً تقريبياً.',
          'ونادراً ما تبدأ التأخيرات في المصنع، بل تأتي غالباً من مواصفات اعتُمدت شفهياً لا كتابةً، أو من عيّنات لم تُختبر في ظروف غسيل حقيقية قبل الطلب الكبير. لذلك فإن خطوة واضحة للعيّنات والموافقة توفر الوقت ولا تهدره.',
        ],
        image: image('insights/hotel-linen-samples'),
        imageAlt: 'بياضات فندقية بيضاء مخططة مطوية مع أكياس وسائد',
        imageCredit: illustration.ar,
        facts: [
          ['5 مراحل', 'من الاستفسار إلى التسليم'],
          ['كتابةً', 'المواصفات والشروط'],
          ['العيّنة أولاً', 'تُختبر قبل الطلب الكبير'],
        ],
        cta: page('ar', '/get-a-quote', quote),
      },
      tr: {
        title: 'Otel tekstili siparişi: talepten teslimata',
        description:
          'Eksiksiz bir talep, birkaç gün içinde doğru ve karşılaştırılabilir bir teklif getirir. Bir otel tekstili siparişinin beş aşaması ve gecikmelerin başladığı yer.',
        body: [
          'Bir otel için tekstil siparişi nadiren tek seferlik bir işlemdir. Şartnamelerin teyit edilmesi, numunelerin denenmesi ve üretimin gerçek bir açılış ya da teslim tarihine göre planlanması gerekir; çoğu zaman farklı bir dil ve sınır üzerinden.',
          'İyi yönetilen bir sipariş beş aşamadan geçer: tesis tipini, oda sayısını ve gereken kategorileri paylaşan bir talep; otelin kendi kalite ve yıkama standartlarına göre incelenen numuneler; şartname, miktar ve koşulları yazılı olarak sabitleyen onay; düzenli ilerleme bilgisiyle üretim; ve ihracat belgeleri ile lojistiği varış noktasına kadar düzenlenen teslimat.',
          'Teklifin ne kadar hızlı ve doğru geleceğini ilk aşama belirler. Eksiksiz bir talep; tesis tipini ve yıldız sınıfını, “ürün yelpazenizin fiyatını gönderin” yerine ürün başına miktarları, eşleştirilecek mevcut şartnameleri (ölçü, renk, GSM veya iplik sayısı), teslim şehrini ve hedef tarihi, numune gerekip gerekmediğini ve markalama ihtiyaçlarını içerir.',
          'Ürünleri net gruplamak kazandırır: banyo havlusu, el havlusu ve banyo paspası ayrı ayrı fiyatlandığında başka bir teklifle karşılaştırılabilir bir fiyat elde edilir; “nevresim ve havlu” diye tek bir kalem ise yalnızca bir aralık döndürür.',
          'Gecikmeler nadiren üretim hattında başlar. Çoğunlukla yazılı yerine sözlü onaylanan şartnamelerden ya da toplu siparişten önce gerçek yıkama koşullarında denenmemiş numunelerden kaynaklanır; bu yüzden net bir numune ve onay adımı zaman kaybettirmez, kazandırır.',
        ],
        image: image('insights/hotel-linen-samples'),
        imageAlt: 'Katlanmış beyaz çizgili otel nevresimi ve yastık kılıfları',
        imageCredit: illustration.tr,
        facts: [
          ['5 aşama', 'Talepten teslimata'],
          ['Yazılı', 'Şartname ve koşullar'],
          ['Önce numune', 'Toplu siparişten önce denenir'],
        ],
        cta: page('tr', '/get-a-quote', quote),
      },
    },
  },
  {
    slug: 'hotel-guest-room-amenities',
    category: 'hospitality',
    status: 'published',
    approved: true,
    publishedAt: '2026-11-24',
    company: 'hospitality',
    related: ['guest-dental-kit', 'guest-sewing-kit', 'guest-shower-cap'],
    translations: {
      en: {
        title: 'Hotel guest room amenities: the details guests remember',
        seoTitle: 'Hotel guest room amenities: what to stock',
        description:
          'Guest room amenities are a touchpoint a hotel fully controls. Which items matter, why consistency beats novelty, and how to brief an amenity programme.',
        body: [
          'Guest room amenities are among the few parts of a stay that a hotel controls completely. Guests rarely comment on the items that work exactly as expected, yet they remember, and mention in reviews, the ones that do not. A missing sewing kit or a shower cap that tears on first use costs far more in guest perception than it ever saved in unit price.',
          '## Practical before decorative',
          'The amenities that move satisfaction scores tend to be practical rather than decorative: a dental kit that is genuinely useful, a laundry bag that is easy to find and use, a hook or hanger that keeps the robe and the bathroom tidy between uses. Guests read these small operational details as a sign of the property’s overall standards.',
          'A complete programme covers the bathroom, the wardrobe and the small moments when something goes wrong. HADARA Hospitality’s amenity collection reflects that range: welcome, dental, sewing and shoe-shine kits, shower caps, laundry bags, hangers and ironing board covers.',
          'Each item carries its own decisions. A dental kit usually pairs a toothbrush with a small tube of toothpaste in a printed box, with a longer brush as an option. A standard sewing kit holds thread in six colours, a needle, a button and a safety pin, while an extended version adds more needles and buttons in a small plastic box. Shoe care ranges from a polish sponge to a round polish case or a cleaning cloth, with matching shoehorns, and wooden hangers with an anti-theft ring hook keep the wardrobe in order. Even the ironing board cover belongs on the list: it is sized for standard hotel boards with a working surface of about 110 by 33 cm, and other sizes are available on request.',
          '## Consistency over novelty',
          'A consistent, clearly labelled amenity set in every room does more for a brand than a rotating selection of novelty items. It also simplifies restocking for housekeeping and lowers the risk of an empty amenity tray reaching a guest room.',
          'Packaging is part of that consistency. A shower cap, for example, can come in a printed box, an envelope, a foil or PE sachet, or a kraft pack, and most packs can carry the hotel’s logo, while the cap’s film type and thickness are confirmed in the quotation. Sewing, dental and shoe-shine kits offer the same choice of printed boxes, envelopes and sachets. Choosing one style and applying it across the range gives every room the same calm, ordered impression.',
          '## Briefing an amenity programme',
          'A useful brief answers four questions: which items each room category needs, the packaging style and logo, the contents of each kit, and the quantity per product with a target delivery date. HADARA Hospitality sources guest amenities through its network of supply partners in Türkiye; contents, packaging and branding are agreed for each project and confirmed in the quotation, with a minimum order of 100 pieces per product.',
          'The complete amenity collection, with the options for each item and a quotation request, is on the HADARA Hospitality website.',
        ],
        image: image('insights/hotel-amenity-tray'),
        imageAlt: 'Bathroom amenity bottles arranged on a round tray in a hotel room',
        imageCredit: illustration.en,
        facts: [
          ['100 pieces', 'Minimum order per product'],
          ['4 kits', 'Welcome, dental, sewing and shoe-shine'],
          ['6 colours', 'Of thread in a standard sewing kit'],
        ],
        gallery: [
          {
            src: image('insights/hotel-shoe-shine-kit'),
            alt: 'Shoe-shine kit with polish sponge, case and cleaning cloth',
          },
          {
            src: image('insights/hotel-robe-hooks'),
            alt: 'Bathrobe on a wall hook beside a towel bar in a hotel bathroom',
          },
        ],
        cta: page('en', '/collections/amenities', amenities),
      },
      ar: {
        title: 'مستلزمات غرف النزلاء في الفنادق: تفاصيل يتذكرها الضيف',
        seoTitle: 'مستلزمات غرف الفنادق: ماذا تختار ولماذا',
        description:
          'مستلزمات غرف النزلاء من التفاصيل القليلة التي يتحكم بها الفندق بالكامل. أي المستلزمات أهم، ولماذا يتفوق الثبات على التجديد، وكيف تُعدّ طلب التوريد.',
        body: [
          'مستلزمات غرف النزلاء من الجوانب القليلة في الإقامة التي يتحكم بها الفندق تحكماً كاملاً. ونادراً ما يعلّق الضيوف على المستلزمات التي أدّت دورها كما يُتوقع، لكنهم يتذكرون تلك التي لم تفعل، ويذكرونها في تقييماتهم. فطقم خياطة مفقود أو غطاء استحمام يتمزق عند أول استخدام يكلّف في انطباع الضيف أكثر بكثير مما وفّره في سعر الوحدة.',
          '## العملي قبل الزخرفي',
          'المستلزمات التي ترفع مؤشرات رضا الضيوف عملية في الغالب لا زخرفية: طقم أسنان مفيد فعلاً، وكيس غسيل سهل الإيجاد والاستخدام، وعلّاقة أو خطّاف يحفظ الروب والحمّام مرتّبين بين استخدام وآخر. ويقرأ الضيوف هذه التفاصيل التشغيلية الصغيرة دليلاً على مستوى المنشأة ككل.',
          'ويغطي البرنامج المتكامل الحمّام وخزانة الملابس واللحظات الصغيرة التي يطرأ فيها ما لم يكن في الحسبان. وتعكس مجموعة مستلزمات النزلاء لدى حضارة للضيافة هذا النطاق: أطقم ترحيب وعناية بالأسنان وخياطة وتلميع أحذية، وأغطية استحمام، وأكياس غسيل، وعلّاقات، وأغطية طاولات كيّ.',
          'ولكل منتج قراراته الخاصة. فطقم الأسنان يجمع عادةً فرشاة أسنان وأنبوباً صغيراً من معجون الأسنان في علبة مطبوعة، مع فرشاة أطول كخيار إضافي. ويضم طقم الخياطة القياسي خيوطاً بستة ألوان وإبرة وزراً ودبوس أمان، فيما تضيف النسخة الموسّعة مزيداً من الإبر والأزرار في علبة بلاستيكية صغيرة. وتتنوع العناية بالأحذية بين إسفنجة تلميع وعلبة تلميع دائرية وقطعة قماش للتنظيف، مع لباسات أحذية مطابقة، فيما تحفظ العلّاقات الخشبية ذات الحلقة المانعة للسرقة ترتيب الخزانة. وحتى غطاء طاولة الكيّ له مكانه في القائمة: فهو مصمَّم لطاولات الكيّ الفندقية القياسية التي يبلغ سطح عملها نحو 110 في 33 سم، مع مقاسات أخرى عند الطلب.',
          '## الثبات قبل التجديد',
          'إن طقم مستلزمات ثابتاً وواضح التعريف في كل غرفة يخدم العلامة التجارية أكثر من تشكيلة متغيرة من المنتجات الجديدة. كما يسهّل على فريق التدبير الفندقي إعادة التزويد، ويقلل احتمال وصول صينية مستلزمات فارغة إلى غرفة ضيف.',
          'والتغليف جزء من هذا الثبات. فغطاء الاستحمام مثلاً قد يأتي في علبة مطبوعة أو مغلف أو كيس من الرقائق المعدنية أو البولي إيثيلين أو عبوة كرافت، ويمكن أن تحمل معظم العبوات شعار الفندق، فيما يُؤكَّد نوع الغشاء وسماكته ضمن عرض السعر. وتتيح أطقم الخياطة والأسنان وتلميع الأحذية الخيارات نفسها من العلب المطبوعة والمغلفات والأكياس. واختيار نمط واحد وتطبيقه على المجموعة كلها يمنح كل غرفة الانطباع الهادئ والمنظّم نفسه.',
          '## إعداد طلب توريد المستلزمات',
          'يجيب الطلب الجيد عن أربعة أسئلة: ما المستلزمات التي تحتاجها كل فئة من الغرف، ونمط التغليف والشعار، ومحتويات كل طقم، والكمية لكل منتج مع موعد التسليم المطلوب. وتورّد حضارة للضيافة مستلزمات النزلاء عبر شبكة شركائها من الموردين في تركيا، ويُتفق على المحتويات والتغليف والعلامة التجارية لكل مشروع وتُؤكَّد ضمن عرض السعر، والحد الأدنى للطلب 100 قطعة من كل منتج.',
          'تجدون مجموعة مستلزمات النزلاء كاملة، مع خيارات كل منتج وطلب عرض السعر، على موقع حضارة للضيافة.',
        ],
        image: image('insights/hotel-amenity-tray'),
        imageAlt: 'عبوات مستلزمات الحمّام مرتبة على صينية دائرية في غرفة فندقية',
        imageCredit: illustration.ar,
        facts: [
          ['100 قطعة', 'الحد الأدنى للطلب من كل منتج'],
          ['4 أطقم', 'ترحيب وأسنان وخياطة وتلميع أحذية'],
          ['6 ألوان', 'من الخيوط في طقم الخياطة القياسي'],
        ],
        gallery: [
          {
            src: image('insights/hotel-shoe-shine-kit'),
            alt: 'طقم تلميع أحذية بإسفنجة وعلبة وقطعة قماش للتنظيف',
          },
          {
            src: image('insights/hotel-robe-hooks'),
            alt: 'روب حمّام على خطّاف بجانب حامل مناشف في حمّام فندقي',
          },
        ],
        cta: page('ar', '/collections/amenities', amenities),
      },
      tr: {
        title: 'Otel buklet ürünleri: misafirin hatırladığı ayrıntılar',
        seoTitle: 'Otel buklet ürünleri: ne seçmeli, neden',
        description:
          'Buklet ürünleri, otelin tamamen kontrol ettiği nadir temas noktalarından biridir. Hangi ürünler önemli, tutarlılık neden önde ve buklet talebi nasıl hazırlanır.',
        body: [
          'Oda buklet ürünleri, konaklamanın otelin tamamen kontrol ettiği az sayıdaki parçasından biridir. Misafirler beklendiği gibi işleyen ürünlerden pek söz etmez; ama işlemeyenleri hatırlar ve yorumlarında anar. Eksik bir dikiş seti ya da ilk kullanımda yırtılan bir duş bonesi, birim fiyatta sağladığı tasarruftan çok daha fazlasını misafir algısında kaybettirir.',
          '## Önce işlevsellik',
          'Misafir memnuniyetini yükselten ürünler genellikle süsleyici değil işlevseldir: gerçekten kullanışlı bir diş bakım seti, kolay bulunan ve kullanılan bir çamaşır torbası, bornozu ve banyoyu kullanımlar arasında düzenli tutan bir askı ya da kanca. Misafirler bu küçük operasyonel ayrıntıları tesisin genel standardının bir işareti olarak okur.',
          'Eksiksiz bir program banyoyu, gardırobu ve bir şeylerin ters gittiği küçük anları kapsar. HADARA Hospitality’nin buklet koleksiyonu bu yelpazeyi yansıtır: karşılama, diş bakım, dikiş ve ayakkabı boyama setleri, duş boneleri, çamaşır torbaları, askılar ve ütü masası kılıfları.',
          'Her ürünün kendi kararları vardır. Diş bakım seti genellikle basılı bir kutuda diş fırçası ve küçük bir tüp diş macunundan oluşur; daha uzun fırçalı bir seçenek de bulunur. Standart dikiş setinde altı renk iplik, bir iğne, bir düğme ve bir çengelli iğne yer alır; genişletilmiş versiyon küçük plastik bir kutuda daha fazla iğne ve düğme ekler. Ayakkabı bakımı, boyama süngerinden yuvarlak cila kutusuna ve temizlik bezine uzanır, uyumlu kerata seçenekleriyle birlikte; hırsızlığa karşı halkalı kancalı ahşap askılar ise gardırobu düzenli tutar. Ütü masası kılıfı da listede yer alır: yaklaşık 110 x 33 cm çalışma yüzeyli standart otel ütü masalarına göre ölçülendirilir, talep üzerine başka ölçüler de mümkündür.',
          '## Yenilikten önce tutarlılık',
          'Her odada tutarlı ve açıkça etiketlenmiş bir buklet seti, sürekli değişen yenilik ürünlerinden çok daha fazlasını markaya kazandırır. Ayrıca kat hizmetleri için ikmali kolaylaştırır ve boş bir buklet tepsisinin misafir odasına ulaşma riskini azaltır.',
          'Ambalaj da bu tutarlılığın parçasıdır. Örneğin bir duş bonesi basılı kutu, zarf, folyo ya da PE poşet veya kraft ambalajla gelebilir ve ambalajların çoğu otelin logosunu taşıyabilir; film tipi ve kalınlığı teklifte teyit edilir. Dikiş, diş bakım ve ayakkabı boyama setleri de aynı basılı kutu, zarf ve poşet seçeneklerini sunar. Tek bir stil seçip tüm ürünlere uygulamak, her odaya aynı sakin ve düzenli izlenimi verir.',
          '## Buklet talebini hazırlamak',
          'İyi bir talep dört soruyu yanıtlar: her oda kategorisinin hangi ürünlere ihtiyaç duyduğu, ambalaj stili ve logo, her setin içeriği ve hedef teslim tarihiyle birlikte ürün başına miktar. HADARA Hospitality buklet ürünlerini Türkiye’deki tedarik ortakları ağı üzerinden sağlar; içerik, ambalaj ve markalama her proje için belirlenir ve teklifte teyit edilir; minimum sipariş ürün başına 100 adettir.',
          'Her ürünün seçenekleri ve teklif talebiyle birlikte buklet koleksiyonunun tamamı HADARA Hospitality web sitesinde.',
        ],
        image: image('insights/hotel-amenity-tray'),
        imageAlt: 'Otel odasında yuvarlak bir tepside dizili banyo buklet şişeleri',
        imageCredit: illustration.tr,
        facts: [
          ['100 adet', 'Ürün başına minimum sipariş'],
          ['4 set', 'Karşılama, diş bakım, dikiş ve ayakkabı boyama'],
          ['6 renk', 'Standart dikiş setinde iplik'],
        ],
        gallery: [
          {
            src: image('insights/hotel-shoe-shine-kit'),
            alt: 'Boyama süngeri, kutu ve temizlik bezinden oluşan ayakkabı boyama seti',
          },
          {
            src: image('insights/hotel-robe-hooks'),
            alt: 'Otel banyosunda havluluğun yanında kancaya asılı bornoz',
          },
        ],
        cta: page('tr', '/collections/amenities', amenities),
      },
    },
  },
  {
    slug: 'hotel-curtains-buying-guide',
    category: 'hospitality',
    status: 'published',
    approved: true,
    publishedAt: '2026-11-26',
    company: 'hospitality',
    related: ['hotel-blackout-curtains', 'decorative-cushion', 'hotel-upholstery-fabric'],
    translations: {
      en: {
        title: 'Hotel curtains: a guide to blackout, sizing and fire safety',
        seoTitle: 'Hotel curtains: blackout, sizing, fire safety',
        description:
          'How to specify hotel curtains: blackout, dim-out or sheer, closing light gaps, measuring and fullness, fire standards, cleaning and approving fabric samples.',
        body: [
          'Curtains are often among the last items ordered for a hotel, yet guests judge them every night. They decide how dark the room becomes, how private it feels and how the window looks from the bed, and in most countries they also fall under fire-safety rules. Settling a few questions early makes the request for a quotation precise and the result predictable.',
          '## Darkness, privacy and the edges of the window',
          'There are three broad options. A blackout curtain blocks almost all light, either through a coated or multi-layer blackout fabric or through a decorative fabric with a blackout lining sewn behind it. A dim-out fabric softens the light without stopping it. Many hotel rooms combine the two needs on a double track: a sheer for daytime privacy and a blackout curtain for sleep.',
          'Each choice has consequences. A single blackout fabric means fewer pieces to wash and hang. A decorative fabric with a lining allows more freedom in colour and texture, provided the way the lining is attached and cleaned is checked before approval.',
          'Even a perfect fabric leaves a bright room if light passes around it. Panels wide enough to overlap at the centre, a track that extends beyond the window frame, returns that bring the curtain back to the wall at each side, and a ceiling-mounted track or a pelmet at the top all close the gaps.',
          '## Measuring and fullness',
          'Width is measured from the track, not from the window. Fullness, the ratio of fabric width to track length, is commonly around twice the track length for pleated and wave headings. As starting points, many designers mount the track 10 to 15 cm above the frame, extend it 15 to 25 cm beyond each side and finish the drop 1 to 2 cm above the floor, then confirm each window type. A useful window list gives each type’s width and height, its distance from the frame to the ceiling and to the floor, the number of windows of each type rather than the number of rooms, and whether tracks, hooks and installation are included.',
          '## Fire safety, cleaning and approval',
          'Fire performance comes first, and the standard depends on where the hotel is: examples include the M1 classification in France, BS\u00a05867 in the United Kingdom, NFPA\u00a0701 in the United States and EN\u00a013773 in several European countries. The local authority, insurer or fire consultant decides which one applies. Ask for a test report from an accredited laboratory for the exact fabric quoted, ask whether the fabric is inherently flame-retardant or treated after weaving, since a treatment can weaken with washing, and keep the report on file for inspections.',
          'Curtains are cleaned far less often than bed linen, but they must survive it. Coated blackout fabrics often limit washing temperature and dry cleaning, so the care instructions and expected shrinkage belong in the approval, with an allowance in the drop and a small reserve of each fabric for repairs, since a later dye lot may not match. Colour on a screen rarely matches the room: view the swatches in the room’s own morning and evening light, and keep the approved swatch as the reference for the order and any repeat.',
          'HADARA Hospitality sources curtains and soft furnishings for hotel projects through a selected network of manufacturing partners in Türkiye, with a minimum order of 100 pieces per product, or 100 metres per upholstery fabric. Fabric, blackout level, sizes and finishing are confirmed in the quotation; the curtains collection and the quotation form are on its website.',
        ],
        image: image('hospitality/blackout-curtains'),
        imageAlt: 'Hotel room window with full-length curtains over a sheer layer',
        imageCredit: photo.en,
        facts: [
          ['2 layers', 'Sheer by day, blackout at night'],
          ['About 2×', 'Common fullness for pleated and wave headings'],
          ['100 pieces', 'Minimum order per product'],
        ],
        gallery: [
          {
            src: image('insights/curtain-fabric-texture'),
            alt: 'Close-up of a woven curtain fabric',
          },
          {
            src: image('insights/hotel-guest-room'),
            alt: 'Hotel guest room with curtains framing the window',
          },
        ],
        cta: page('en', '/collections/curtains', curtains),
      },
      ar: {
        title: 'ستائر الفنادق: دليل التعتيم والمقاسات والسلامة من الحريق',
        seoTitle: 'ستائر الفنادق: التعتيم والمقاسات والسلامة',
        description:
          'كيف تحدد مواصفات ستائر الفنادق: التعتيم الكامل أو الجزئي أو الشفاف، وسدّ منافذ الضوء، والقياس والكثافة، ومعايير الحريق، والتنظيف واعتماد عينات القماش.',
        body: [
          'كثيراً ما تكون الستائر من آخر ما يُطلب في مشروع فندقي، ومع ذلك يحكم عليها الضيف كل ليلة. فهي تحدد مدى عتمة الغرفة، ودرجة الخصوصية فيها، وكيف تبدو النافذة من السرير، وتخضع في معظم البلدان لقواعد السلامة من الحريق. وحسم بعض المسائل مبكراً يجعل طلب عرض السعر دقيقاً والنتيجة متوقعة.',
          '## العتمة والخصوصية وأطراف النافذة',
          'ثمة ثلاثة خيارات رئيسية. فستارة التعتيم تحجب الضوء كله تقريباً، إما بقماش تعتيم مطلي أو متعدد الطبقات، وإما بقماش زخرفي تُخاط خلفه بطانة تعتيم مستقلة. أما قماش التعتيم الجزئي فيخفف الضوء دون أن يمنعه. وتجمع غرف فندقية كثيرة بين الحاجتين على سكة مزدوجة: ستارة شفافة للخصوصية نهاراً وستارة تعتيم للنوم.',
          'ولكل خيار تبعاته. فقماش التعتيم الواحد يعني قطعاً أقل للغسيل والتعليق. أما القماش الزخرفي ذو البطانة فيتيح حرية أكبر في اللون والملمس، بشرط التحقق قبل الاعتماد من طريقة تثبيت البطانة وتنظيفها.',
          'وحتى أفضل قماش يترك الغرفة مضيئة إذا تسلل الضوء من حوله. فالألواح العريضة بما يكفي لتتداخل في الوسط، والسكة التي تمتد إلى ما بعد إطار النافذة، والأطراف المرتدّة التي تعيد الستارة إلى الجدار من الجانبين، والسكة المثبتة في السقف أو الكورنيش من الأعلى، كلها تسدّ هذه المنافذ.',
          '## القياس والكثافة',
          'يُقاس العرض من السكة لا من النافذة. والكثافة هي نسبة عرض القماش إلى طول السكة، وتبلغ عادةً نحو ضعف طول السكة في رؤوس الستائر ذات الطيّات والموجية. وكنقطة انطلاق، يثبّت كثير من المصممين السكة على ارتفاع يتراوح بين 10 و15 سم فوق الإطار، ويمدّونها بين 15 و25 سم بعد كل جانب، وينهون طول الستارة على ارتفاع سنتيمتر أو اثنين فوق الأرض، ثم يؤكدون ذلك لكل نوع من النوافذ. وقائمة النوافذ المفيدة تذكر عرض كل نوع وارتفاعه، والمسافة من الإطار إلى السقف وإلى الأرض، وعدد النوافذ من كل نوع لا عدد الغرف، وما إذا كانت السكك والخطافات والتركيب مشمولة.',
          '## السلامة من الحريق والتنظيف والاعتماد',
          'تأتي مقاومة الحريق أولاً، ويتوقف المعيار المطلوب على موقع الفندق: ومن أمثلته تصنيف M1 في فرنسا، وBS\u00a05867 في المملكة المتحدة، وNFPA\u00a0701 في الولايات المتحدة، وEN\u00a013773 في عدد من البلدان الأوروبية. والسلطة المحلية أو شركة التأمين أو استشاري الحريق هو من يحدد المعيار المطبّق. اطلبوا تقرير اختبار صادراً عن مختبر معتمد للقماش المعروض نفسه، واسألوا إن كان القماش مقاوماً للهب بطبيعته أم معالجاً بعد النسج، لأن المعالجة قد تضعف مع الغسيل، واحتفظوا بالتقرير لعمليات التفتيش.',
          'تُنظَّف الستائر أقل بكثير من مفروشات الأسرّة، لكن عليها أن تتحمل ذلك. فأقمشة التعتيم المطلية كثيراً ما تقيّد درجة حرارة الغسيل والتنظيف الجاف، لذا تدخل تعليمات العناية والانكماش المتوقع في الاعتماد، مع هامش في طول الستارة واحتياطي صغير من كل قماش للإصلاح، لأن دفعة صباغة لاحقة قد لا تطابق تماماً. واللون على الشاشة نادراً ما يطابق الغرفة: انظروا إلى العينات في ضوء الغرفة نفسها صباحاً ومساءً، واحتفظوا بالعينة المعتمدة مرجعاً للطلب ولأي طلب متكرر.',
          'تورّد حضارة للضيافة الستائر والمفروشات لمشاريع الفنادق عبر شبكة مختارة من شركائها المصنّعين في تركيا، والحد الأدنى للطلب 100 قطعة من كل منتج، أو 100 متر من كل قماش تنجيد. ويُؤكَّد القماش ودرجة التعتيم والمقاسات والتشطيب ضمن عرض السعر، وتجدون مجموعة الستائر ونموذج طلب عرض السعر على موقعها.',
        ],
        image: image('hospitality/blackout-curtains'),
        imageAlt: 'نافذة غرفة فندقية بستائر طويلة فوق طبقة شفافة',
        imageCredit: photo.ar,
        facts: [
          ['طبقتان', 'شفافة نهاراً وتعتيم ليلاً'],
          ['نحو الضعف', 'الكثافة الشائعة لرؤوس الطيّات والموجية'],
          ['100 قطعة', 'الحد الأدنى للطلب من كل منتج'],
        ],
        gallery: [
          {
            src: image('insights/curtain-fabric-texture'),
            alt: 'لقطة قريبة لقماش ستائر منسوج',
          },
          {
            src: image('insights/hotel-guest-room'),
            alt: 'غرفة فندقية بستائر تؤطّر النافذة',
          },
        ],
        cta: page('ar', '/collections/curtains', curtains),
      },
      tr: {
        title: 'Otel perdeleri: karartma, ölçü ve yangın güvenliği rehberi',
        seoTitle: 'Otel perdeleri: karartma, ölçü, yangın güvenliği',
        description:
          'Otel perdesi nasıl belirlenir: karartma, yarı karartma ya da tül, ışık sızıntılarını önlemek, ölçü ve pile oranı, yangın standartları, temizlik ve numune onayı.',
        body: [
          'Perdeler çoğu zaman bir otel projesinde en son sipariş edilen kalemler arasındadır; oysa misafir onları her gece değerlendirir. Odanın ne kadar karanlık olacağını, ne kadar mahrem hissettireceğini ve pencerenin yataktan nasıl göründüğünü belirlerler; çoğu ülkede yangın güvenliği kurallarına da tabidirler. Birkaç soruyu erkenden netleştirmek, teklif talebini kesin, sonucu öngörülebilir kılar.',
          '## Karanlık, mahremiyet ve pencerenin kenarları',
          'Üç temel seçenek vardır. Karartma perdesi ışığın neredeyse tamamını keser; bunu ya kaplamalı veya çok katmanlı bir karartma kumaşıyla ya da arkasına ayrı bir karartma astarı dikilmiş dekoratif bir kumaşla yapar. Yarı karartma (dim-out) kumaşı ışığı durdurmadan yumuşatır. Pek çok otel odası iki ihtiyacı çift raylı bir sistemde birleştirir: gündüz mahremiyeti için tül, uyku için karartma perdesi.',
          'Her seçimin bir sonucu vardır. Tek bir karartma kumaşı, yıkanacak ve asılacak daha az parça demektir. Astarlı dekoratif kumaş renk ve dokuda daha fazla özgürlük tanır; ancak astarın nasıl tutturulduğu ve temizlendiği onaydan önce kontrol edilmelidir.',
          'Kusursuz bir kumaş bile, ışık etrafından sızıyorsa odayı aydınlık bırakır. Ortada üst üste binecek genişlikte paneller, pencere çerçevesinin ötesine uzanan bir ray, perdeyi iki yanda duvara döndüren dönüşler ve üstte tavana monte ray ya da korniş bu boşlukları kapatır.',
          '## Ölçü ve pile oranı',
          'Genişlik pencereden değil, raydan ölçülür. Pile oranı, kumaş genişliğinin ray uzunluğuna oranıdır ve pileli ile dalgalı (wave) başlıklarda genellikle ray uzunluğunun yaklaşık iki katıdır. Başlangıç noktası olarak birçok tasarımcı rayı çerçevenin 10 ila 15 cm üstüne monte eder, her iki yanda 15 ila 25 cm uzatır ve perde boyunu yerden 1 ila 2 cm yukarıda bitirir; ardından her pencere tipi için teyit eder. İyi bir pencere listesi her tipin genişliğini ve yüksekliğini, çerçeveden tavana ve yere olan mesafeyi, oda sayısını değil her tipten pencere sayısını ve ray, kanca ile montajın dahil olup olmadığını belirtir.',
          '## Yangın güvenliği, temizlik ve onay',
          'Yangın performansı önce gelir ve geçerli standart otelin bulunduğu yere bağlıdır: örnekler arasında Fransa’da M1 sınıfı, Birleşik Krallık’ta BS\u00a05867, ABD’de NFPA\u00a0701 ve birçok Avrupa ülkesinde EN\u00a013773 sayılabilir. Hangisinin geçerli olduğuna yerel makam, sigortacı ya da yangın danışmanı karar verir. Teklif edilen kumaşın kendisi için akredite bir laboratuvardan test raporu isteyin; kumaşın doğal olarak mı alev geciktirici olduğunu yoksa dokumadan sonra mı işlendiğini sorun, çünkü işlem yıkamayla zayıflayabilir; raporu denetimler için saklayın.',
          'Perdeler nevresimlerden çok daha seyrek temizlenir, ama buna dayanmaları gerekir. Kaplamalı karartma kumaşları çoğu zaman yıkama sıcaklığını ve kuru temizlemeyi sınırlar; bu nedenle bakım talimatı ve beklenen çekme oranı onaya dahil edilmeli, boyda pay bırakılmalı ve onarım için her kumaştan küçük bir yedek ayrılmalıdır, çünkü sonraki bir boya partisi tam eşleşmeyebilir. Ekrandaki renk odadakiyle nadiren aynıdır: numuneleri odanın kendi sabah ve akşam ışığında inceleyin ve onaylanan numuneyi sipariş ve tekrar siparişler için referans olarak saklayın.',
          'HADARA Hospitality, otel projeleri için perde ve döşeme ürünlerini Türkiye’deki seçkin üretim ortakları ağı üzerinden tedarik eder; minimum sipariş ürün başına 100 adet, döşemelik kumaşta 100 metredir. Kumaş, karartma seviyesi, ölçüler ve son işlemler teklifte teyit edilir; perde koleksiyonu ve teklif formu web sitesindedir.',
        ],
        image: image('hospitality/blackout-curtains'),
        imageAlt: 'Tül katmanının üzerinde boydan perdeleri olan otel odası penceresi',
        imageCredit: photo.tr,
        facts: [
          ['2 katman', 'Gündüz tül, gece karartma'],
          ['Yaklaşık 2 kat', 'Pileli ve dalgalı başlıklarda yaygın oran'],
          ['100 adet', 'Ürün başına minimum sipariş'],
        ],
        gallery: [
          {
            src: image('insights/curtain-fabric-texture'),
            alt: 'Dokuma perde kumaşına yakın plan',
          },
          {
            src: image('insights/hotel-guest-room'),
            alt: 'Pencereyi perdelerle çerçeveleyen otel odası',
          },
        ],
        cta: page('tr', '/collections/curtains', curtains),
      },
    },
  },
  {
    slug: 'hotel-textile-procurement-gulf',
    category: 'gcc',
    status: 'published',
    approved: true,
    publishedAt: '2026-12-01',
    company: 'hospitality',
    related: ['hotel-fitted-sheet', 'hotel-bath-towel', 'hotel-blackout-curtains'],
    translations: {
      en: {
        title: 'Hotel textile procurement in the Gulf: a buyer’s guide',
        seoTitle: 'Hotel textile procurement in the Gulf',
        description:
          'Gulf hotels run bright, busy, high-laundry operations. How to specify curtains, bed linen and towels for the region, align properties and plan imports and timing.',
        body: [
          'Hotels in the Gulf ask more of their textiles than most. Strong sunlight, constant air conditioning, high occupancy in peak periods and heavy laundry cycles all shape how curtains, bed linen and towels perform. A specification that works in another climate or at another tempo may not hold up here, so a sound purchase starts from how the property actually operates.',
          '## Light, laundry and consistency',
          'In bright daylight, room darkening is a practical requirement rather than a comfort feature. Curtains and linings should be specified for the level of light control each room needs, in fabric that does not fade quickly in strong sun. Before approving a full order, ask to see a sample hung in a bright window.',
          'Busy properties, and the large laundries that serve them, wash textiles often. Bed linen and towels are best chosen by how they perform over many commercial cycles rather than by the figure on the label. Put a sample through your own laundry programme and check shrinkage, colour and the condition of seams and borders. Confirm that the fabric and weave suit your wash temperature and chemicals, check that white linen stays white after repeated washing, and ask for the size and weight per piece so quotations can be compared like for like.',
          'Groups with several hotels need the same product to look and feel the same in every property. The reliable method is one specification for each tier, confirmed with a sample, with the approved sample kept as the reference for every later order.',
          '## Imports, timing and the request',
          'The Gulf states share a customs framework, yet duties, documents and labelling requirements can still differ by country and by product. Confirm them for your own country with your customs broker, including whether labels or documents must be in Arabic, and agree before ordering who handles clearance and who pays which charges. Many Gulf properties have clear peak periods, and openings come with fixed dates. Work back from the date stock must be in place, leaving time to approve a sample before the full order goes into production.',
          'A complete request names the property type, the number of rooms and the country and city of delivery; the products and quantities per product; any specification or branding to match; and the target date, with a note on whether a sample is needed first. For bed linen, that means bed sizes and mattress depth, fabric and construction; for towels, the types and sizes per room category and the weight or feel to match; for curtains, window sizes and the darkening level.',
          '## Working with HADARA Hospitality',
          'HADARA Hospitality is based in Istanbul and is developing its partnership network in Gulf hospitality markets. It sources bed linen, towels and curtains through its network of manufacturing partners in Türkiye, with a minimum order of 100 pieces per product; fabric, sizes, colour and finishing are confirmed in the quotation.',
          'Its page for Gulf hotels, with the collections and the quotation form, is on the HADARA Hospitality website.',
        ],
        image: image('insights/hotel-white-bed-linen'),
        imageAlt: 'Hotel bed made with white linen and four pillows',
        imageCredit: illustration.en,
        facts: [
          ['1 sample', 'Approved and kept as the reference for every order'],
          ['Per tier', 'One specification across a group’s properties'],
          ['100 pieces', 'Minimum order per product'],
        ],
        gallery: [
          {
            src: image('insights/hotel-towels-vanity'),
            alt: 'Folded towels on a marble bathroom vanity',
          },
          {
            src: image('insights/white-cotton-sheets'),
            alt: 'Close-up of white cotton bed sheets',
          },
        ],
        cta: page('en', '/hotel-textiles-for-the-gulf', gulf),
      },
      ar: {
        title: 'توريد المنسوجات الفندقية في الخليج: دليل للمشترين',
        seoTitle: 'توريد المنسوجات الفندقية في الخليج',
        description:
          'تعمل فنادق الخليج في ضوء ساطع وإشغال مرتفع وغسيل كثيف. كيف تحدد مواصفات الستائر ومفروشات الأسرّة والمناشف، وتوحّدها بين الفنادق، وتخطط للاستيراد والمواعيد.',
        body: [
          'تطلب فنادق الخليج من منسوجاتها أكثر مما تطلبه معظم الفنادق. فأشعة الشمس القوية، والتكييف المستمر، والإشغال المرتفع في مواسم الذروة، ودورات الغسيل الكثيفة، كلها تحدد أداء الستائر ومفروشات الأسرّة والمناشف. وما ينجح في مناخ آخر أو بإيقاع عمل مختلف قد لا يصمد هنا، لذا يبدأ الشراء السليم من طريقة عمل المنشأة فعلاً.',
          '## الضوء والغسيل والتوحيد',
          'في ضوء النهار الساطع يصبح تعتيم الغرفة متطلباً عملياً لا مجرد ميزة للراحة. لذا تُحدَّد مواصفات الستائر وبطاناتها وفق درجة التحكم بالضوء التي تحتاجها كل غرفة، وبقماش لا يبهت سريعاً تحت الشمس القوية. وقبل اعتماد الطلب الكامل، اطلبوا رؤية عينة معلّقة في نافذة مضيئة.',
          'المنشآت المزدحمة، والمغاسل الكبيرة التي تخدمها، تغسل المنسوجات كثيراً. لذا يُفضَّل اختيار مفروشات الأسرّة والمناشف بحسب أدائها عبر دورات غسيل تجارية كثيرة لا بحسب الرقم المكتوب على الملصق. جرّبوا العينة في برنامج الغسيل لديكم، وافحصوا الانكماش واللون وحالة الخياطات والحواف. وتأكدوا من ملاءمة القماش والنسيج لدرجة حرارة الغسيل والمواد الكيميائية لديكم، ومن بقاء البياضات البيضاء بيضاء بعد الغسيل المتكرر، واطلبوا مقاس كل قطعة ووزنها لتقارنوا عروض الأسعار على أساس واحد.',
          'وتحتاج المجموعات التي تملك عدة فنادق إلى أن يبدو المنتج نفسه ويُلمَس بالطريقة نفسها في كل منشأة. والطريقة الموثوقة هي مواصفة واحدة لكل فئة، تُعتمَد بعينة، وتُحفَظ العينة المعتمدة مرجعاً لكل طلب لاحق.',
          '## الاستيراد والمواعيد والطلب',
          'تتشارك دول الخليج إطاراً جمركياً واحداً، لكن الرسوم والوثائق ومتطلبات الملصقات قد تختلف بحسب البلد والمنتج. لذا تأكدوا منها لبلدكم مع مخلّصكم الجمركي، بما في ذلك ما إذا كان يجب أن تكون الملصقات أو الوثائق باللغة العربية، واتفقوا قبل الطلب على من يتولى التخليص ومن يدفع أي رسوم. ولكثير من منشآت الخليج مواسم ذروة واضحة، وللافتتاحات مواعيد ثابتة. لذا ابدأوا من الموعد الذي يجب أن يكون المخزون فيه جاهزاً واحسبوا إلى الوراء، مع ترك وقت لاعتماد العينة قبل دخول الطلب الكامل في الإنتاج.',
          'ويذكر الطلب المتكامل نوع المنشأة وعدد الغرف وبلد التسليم ومدينته، والمنتجات والكمية لكل منتج، وأي مواصفة أو علامة تجارية يجب مطابقتها، والموعد المستهدف مع بيان الحاجة إلى عينة أولاً. ففي مفروشات الأسرّة يعني ذلك مقاسات الأسرّة وعمق المراتب والقماش والنسيج، وفي المناشف أنواعها ومقاساتها لكل فئة غرف والوزن أو الملمس المطلوب، وفي الستائر مقاسات النوافذ ودرجة التعتيم.',
          '## العمل مع حضارة للضيافة',
          'حضارة للضيافة شركة مقرها إسطنبول، وتعمل على تطوير شبكة شراكاتها في أسواق الضيافة الخليجية. وتورّد مفروشات الأسرّة والمناشف والستائر عبر شبكة شركائها من المصنّعين في تركيا، والحد الأدنى للطلب 100 قطعة من كل منتج، ويُؤكَّد القماش والمقاسات واللون والتشطيب ضمن عرض السعر.',
          'تجدون صفحتها المخصّصة لفنادق الخليج، مع المجموعات ونموذج طلب عرض السعر، على موقع حضارة للضيافة.',
        ],
        image: image('insights/hotel-white-bed-linen'),
        imageAlt: 'سرير فندقي مرتّب ببياضات بيضاء وأربع وسائد',
        imageCredit: illustration.ar,
        facts: [
          ['عينة واحدة', 'تُعتمَد وتبقى مرجعاً لكل طلب'],
          ['لكل فئة', 'مواصفة واحدة في جميع فنادق المجموعة'],
          ['100 قطعة', 'الحد الأدنى للطلب من كل منتج'],
        ],
        gallery: [
          {
            src: image('insights/hotel-towels-vanity'),
            alt: 'مناشف مطوية على مغسلة رخامية في حمّام',
          },
          {
            src: image('insights/white-cotton-sheets'),
            alt: 'لقطة قريبة لشراشف قطنية بيضاء',
          },
        ],
        cta: page('ar', '/hotel-textiles-for-the-gulf', gulf),
      },
      tr: {
        title: 'Körfez’de otel tekstili tedariki: alıcı rehberi',
        seoTitle: 'Körfez’de otel tekstili tedariki',
        description:
          'Körfez otelleri parlak ışıkta, yoğun dolulukla ve sık yıkamayla çalışır. Perde, nevresim ve havlu nasıl belirlenir, ithalat ve takvim nasıl planlanır?',
        body: [
          'Körfez’deki oteller tekstillerinden çoğu otelden daha fazlasını bekler. Güçlü güneş ışığı, sürekli klima, yoğun sezonlarda yüksek doluluk ve ağır yıkama döngüleri; perdelerin, nevresimlerin ve havluların performansını belirler. Başka bir iklimde ya da başka bir tempoda işe yarayan bir şartname burada dayanmayabilir; bu yüzden doğru satın alma, tesisin gerçekte nasıl çalıştığından başlar.',
          '## Işık, yıkama ve tutarlılık',
          'Parlak gün ışığında oda karartma bir konfor unsuru değil, pratik bir gerekliliktir. Perdeler ve astarları her odanın ihtiyaç duyduğu ışık kontrolü düzeyine göre ve güçlü güneşte çabuk solmayan kumaşla belirlenmelidir. Tam siparişi onaylamadan önce aydınlık bir pencereye asılmış bir numune görmek isteyin.',
          'Yoğun tesisler ve onlara hizmet veren büyük çamaşırhaneler tekstili sık yıkar. Nevresim ve havlular, etiketteki rakama göre değil, çok sayıda endüstriyel yıkama döngüsündeki performansına göre seçilmelidir. Numuneyi kendi yıkama programınızdan geçirin; çekme, renk ve dikişlerle kenarların durumunu kontrol edin. Kumaşın ve dokumanın yıkama sıcaklığınıza ve kimyasallarınıza uygun olduğunu teyit edin, beyaz nevresimin tekrarlanan yıkamalardan sonra beyaz kaldığını kontrol edin ve teklifleri aynı temelde karşılaştırabilmek için parça başına ölçü ve ağırlık isteyin.',
          'Birden fazla oteli olan gruplar, aynı ürünün her tesiste aynı görünmesine ve aynı hissettirmesine ihtiyaç duyar. Güvenilir yöntem; her segment için tek bir şartname belirlemek, bunu bir numuneyle teyit etmek ve onaylanan numuneyi sonraki her sipariş için referans olarak saklamaktır.',
          '## İthalat, takvim ve talep',
          'Körfez ülkeleri ortak bir gümrük çerçevesini paylaşır; ancak vergiler, belgeler ve etiketleme gereklilikleri ülkeye ve ürüne göre farklılık gösterebilir. Etiketlerin ya da belgelerin Arapça olması gerekip gerekmediği de dahil, bunları kendi ülkeniz için gümrük müşavirinizle teyit edin ve sipariş öncesinde gümrük işlemlerini kimin yürüteceğini ve hangi masrafı kimin ödeyeceğini kararlaştırın. Pek çok Körfez tesisinin belirgin yoğun dönemleri vardır ve açılışların tarihleri sabittir. Stokun hazır olması gereken tarihten geriye doğru planlayın ve tam sipariş üretime girmeden önce numune onayı için zaman bırakın.',
          'Eksiksiz bir talep; tesis türünü, oda sayısını, teslimat ülkesini ve şehrini, ürünleri ve ürün başına miktarı, uyulması gereken şartname ya da markalamayı ve hedef tarihi, önce numune gerekip gerekmediğiyle birlikte belirtir. Nevresimde bu, yatak ölçüleri ve şilte yüksekliği, kumaş ve yapı; havluda her oda kategorisi için tür ve ölçüler ile istenen ağırlık ya da doku; perdede pencere ölçüleri ve karartma seviyesi demektir.',
          '## HADARA Hospitality ile çalışmak',
          'HADARA Hospitality İstanbul merkezlidir ve Körfez konaklama pazarlarındaki ortaklık ağını geliştirmektedir. Nevresim, havlu ve perdeleri Türkiye’deki üretim ortakları ağı üzerinden tedarik eder; minimum sipariş ürün başına 100 adettir; kumaş, ölçüler, renk ve son işlemler teklifte teyit edilir.',
          'Körfez otelleri için hazırlanan sayfası, koleksiyonlar ve teklif formuyla birlikte HADARA Hospitality web sitesinde.',
        ],
        image: image('insights/hotel-white-bed-linen'),
        imageAlt: 'Beyaz nevresim ve dört yastıkla hazırlanmış otel yatağı',
        imageCredit: illustration.tr,
        facts: [
          ['1 numune', 'Onaylanır ve her sipariş için referans kalır'],
          ['Segment başına', 'Grubun tüm tesislerinde tek şartname'],
          ['100 adet', 'Ürün başına minimum sipariş'],
        ],
        gallery: [
          {
            src: image('insights/hotel-towels-vanity'),
            alt: 'Mermer banyo tezgâhında katlanmış havlular',
          },
          {
            src: image('insights/white-cotton-sheets'),
            alt: 'Beyaz pamuklu çarşaflara yakın plan',
          },
        ],
        cta: page('tr', '/hotel-textiles-for-the-gulf', gulf),
      },
    },
  },
  {
    slug: 'hotel-bathrobes-and-slippers',
    category: 'hospitality',
    status: 'published',
    approved: true,
    publishedAt: '2026-12-03',
    company: 'hospitality',
    related: ['pique-hotel-bathrobe', 'luxury-hotel-slippers', 'hotel-bath-towel'],
    translations: {
      en: {
        title: 'Hotel bathrobes and slippers: one standard in every room',
        seoTitle: 'Hotel bathrobes and slippers: a buyer’s guide',
        description:
          'How to choose hotel bathrobes and slippers: terry, waffle or piqué, sizes and belts, slipper soles and styles, and how to keep one standard across every room.',
        body: [
          'A bathrobe and a pair of slippers are things a guest wears, not just looks at. They shape how a stay feels, and they are easy to get wrong: a robe in the wrong size, slippers that are uncomfortable, or quality that changes from one room to the next. For these two items, consistency matters as much as the choice itself.',
          '## The robe: fabric and fit',
          'Hotel robes are commonly made in terry, waffle or piqué, and each behaves differently. Terry is soft and absorbent, but heavier to wash and slower to dry; a typical terry robe in size XL weighs around a kilogram. Waffle is lighter and usually dries faster, and piqué is a lighter textured fabric, made in cotton or polycotton. Robes come with a shawl or kimono collar, some with a hood, terry can have a velour outer face, and a waffle robe’s colour can be set at the dyeing stage. The right choice follows the guest profile, the climate and the capacity of the laundry.',
          'Fit deserves the same attention. Decide whether to offer one size or several, and how a guest asks for a different one. Hotel robes usually come in sizes S to 3XL, with a back length of about 115 to 140 cm, sleeves of 56 to 61 cm and a belt of 175 to 200 cm, so a well-chosen range fits a wide variety of guests. Plan for belts in particular: they are the part most often lost between washes.',
          '## Slippers: comfort before decoration',
          'Slippers vary by upper, sole, toe style and size. Common open-toe constructions range from light nonwoven slippers on a thin EVA sole to foam-padded, honeycomb towel or velvet uppers on a thicker double sole, with eco versions in jute and spa slippers with a strap. Decide whether they are single-use or reusable, how they are packed and how many sizes you need.',
          'For guests, a sole that is comfortable and does not slip matters more than any decoration. Non-slip soles are offered in most constructions, and slippers can carry a logo that matches the robe and the packaging.',
          '## One standard in every room',
          'Consistency rests on a few simple rules: one specification for each room category, with the approved sample kept as the reference; colours and branding matched across robes, slippers and towels; a defined number of robes and pairs of slippers per room, with stock planned around the laundry’s turnaround; and worn robes replaced before guests notice them.',
          'A useful request names the property type, the number of rooms and the room categories; the robe type and sizes, the slipper style and the quantity per product; the colour and any logo or embroidery; and the target date, with a note on whether a sample is needed first. HADARA Hospitality sources robes and slippers through its network of manufacturing partners in Türkiye, with a minimum order of 100 pieces per product; fabric, weight, sizes, colour and embroidery are confirmed in the quotation.',
          'The full collection of hotel bathrobes and slippers, with the options for each product, is on the HADARA Hospitality website.',
        ],
        image: image('insights/hotel-waffle-robe-detail'),
        imageAlt: 'Close-up of a white waffle-weave hotel bathrobe with a front pocket',
        imageCredit: illustration.en,
        facts: [
          ['3 fabrics', 'Terry, waffle and piqué'],
          ['S to 3XL', 'Usual size range for hotel robes'],
          ['100 pieces', 'Minimum order per product'],
        ],
        gallery: [
          {
            src: image('insights/hotel-robe-towel-set'),
            alt: 'Folded white bathrobe between towels and a bath mat',
          },
          {
            src: image('insights/hotel-robe-hook'),
            alt: 'Bathrobe hanging on a brass hook in a hotel bathroom',
          },
        ],
        cta: page('en', '/collections/robes', robes),
      },
      ar: {
        title: 'أرواب الحمّام والشباشب الفندقية: معيار واحد في كل غرفة',
        seoTitle: 'أرواب وشباشب الفنادق: دليل الاختيار',
        description:
          'كيف تختار أرواب الحمّام والشباشب للفندق: التيري أو الوافل أو البيكيه، والمقاسات والأحزمة، ونعال الشباشب وأنواعها، وكيف تحافظ على معيار واحد في كل الغرف.',
        body: [
          'روب الحمّام وزوج الشباشب يرتديهما الضيف ولا يكتفي بالنظر إليهما. إنهما يحددان إحساس الإقامة، ومن السهل أن يخطئ الفندق في اختيارهما: روب بمقاس غير مناسب، أو شباشب غير مريحة، أو جودة تتغير من غرفة إلى أخرى. وفي هذين المنتجين تحديداً، يعادل الثبات أهمية الاختيار نفسه.',
          '## الروب: القماش والمقاس',
          'تُصنع أرواب الفنادق عادةً من التيري أو الوافل أو البيكيه، ولكلٍّ منها سلوك مختلف. فالتيري ناعم وماص، لكنه أثقل في الغسيل وأبطأ في الجفاف، ويزن روب التيري النموذجي بمقاس XL نحو كيلوغرام. أما الوافل فأخف وأسرع جفافاً في الغالب، والبيكيه قماش أخف ذو ملمس محبّب، يُصنع من القطن أو من مزيج القطن والبوليستر. وتأتي الأرواب بياقة شال أو كيمونو، وبعضها بقلنسوة، ويمكن أن يكون لروب التيري وجه خارجي من القطيفة، فيما يُحدَّد لون روب الوافل في مرحلة الصباغة. والاختيار الصحيح يتبع طبيعة الضيوف والمناخ وقدرة المغسلة.',
          'ويستحق المقاس الاهتمام نفسه. قرّروا هل تقدّمون مقاساً واحداً أم عدة مقاسات، وكيف يطلب الضيف مقاساً آخر. وتتوفر أرواب الفنادق عادةً بالمقاسات من S إلى 3XL، بطول من الخلف بين 115 و140 سم تقريباً، وكمّ بين 56 و61 سم، وحزام بين 175 و200 سم، فتناسب المجموعة المختارة جيداً شريحة واسعة من الضيوف. وخطّطوا للأحزمة خصوصاً، فهي القطعة التي تضيع أكثر من غيرها بين غسلة وأخرى.',
          '## الشباشب: الراحة قبل الزينة',
          'تختلف الشباشب في الوجه والنعل وشكل المقدمة والمقاس. وتتدرج الأنواع الشائعة ذات المقدمة المفتوحة من شباشب خفيفة من القماش غير المنسوج على نعل EVA رقيق، إلى وجه مبطّن بالإسفنج أو من منشفة الوافل أو المخمل على نعل مزدوج أسمك، مع نسخ صديقة للبيئة من الجوت، وشباشب للسبا بحزام. قرّروا هل هي للاستخدام مرة واحدة أم قابلة لإعادة الاستخدام، وكيف تُغلَّف، وكم مقاساً تحتاجون.',
          'وبالنسبة إلى الضيف، فإن نعلاً مريحاً لا ينزلق أهم من أي زينة. وتتوفر النعال المانعة للانزلاق في معظم الأنواع، ويمكن أن تحمل الشباشب شعاراً يتناسق مع الروب والتغليف.',
          '## معيار واحد في كل غرفة',
          'يقوم الثبات على قواعد بسيطة: مواصفة واحدة لكل فئة من الغرف مع الاحتفاظ بالعينة المعتمدة مرجعاً، وتنسيق الألوان والعلامة التجارية بين الأرواب والشباشب والمناشف، وعدد محدد من الأرواب وأزواج الشباشب في كل غرفة مع تخطيط المخزون وفق دورة المغسلة، واستبدال الأرواب المستهلكة قبل أن يلاحظها الضيوف.',
          'ويذكر الطلب الجيد نوع المنشأة وعدد الغرف وفئاتها، ونوع الروب ومقاساته، وطراز الشباشب والكمية لكل منتج، واللون وأي شعار أو تطريز، والموعد المستهدف مع بيان الحاجة إلى عينة أولاً. وتورّد حضارة للضيافة الأرواب والشباشب عبر شبكة شركائها من المصنّعين في تركيا، والحد الأدنى للطلب 100 قطعة من كل منتج، ويُؤكَّد القماش والوزن والمقاسات واللون والتطريز ضمن عرض السعر.',
          'تجدون مجموعة أرواب الحمّام والشباشب الفندقية كاملة، مع خيارات كل منتج، على موقع حضارة للضيافة.',
        ],
        image: image('insights/hotel-waffle-robe-detail'),
        imageAlt: 'لقطة قريبة لروب حمّام فندقي أبيض من نسيج الوافل بجيب أمامي',
        imageCredit: illustration.ar,
        facts: [
          ['3 أقمشة', 'التيري والوافل والبيكيه'],
          ['من S إلى 3XL', 'المقاسات المعتادة لأرواب الفنادق'],
          ['100 قطعة', 'الحد الأدنى للطلب من كل منتج'],
        ],
        gallery: [
          {
            src: image('insights/hotel-robe-towel-set'),
            alt: 'روب حمّام أبيض مطوي بين المناشف ودوّاسة الحمّام',
          },
          {
            src: image('insights/hotel-robe-hook'),
            alt: 'روب حمّام معلّق على خطّاف نحاسي في حمّام فندقي',
          },
        ],
        cta: page('ar', '/collections/robes', robes),
      },
      tr: {
        title: 'Otel bornozları ve terlikleri: her odada aynı standart',
        seoTitle: 'Otel bornozu ve terliği seçme rehberi',
        description:
          'Otel bornozu ve terliği nasıl seçilir: havlu, waffle ya da pike kumaş, bedenler ve kemerler, terlik tabanları ve modelleri, tüm odalarda tek standart nasıl korunur.',
        body: [
          'Bornoz ve bir çift terlik, misafirin yalnızca baktığı değil, giydiği ürünlerdir. Konaklamanın nasıl hissettirdiğini belirlerler ve yanlış seçmek kolaydır: yanlış bedende bir bornoz, rahatsız terlikler ya da odadan odaya değişen kalite. Bu iki üründe tutarlılık, seçimin kendisi kadar önemlidir.',
          '## Bornoz: kumaş ve beden',
          'Otel bornozları genellikle havlu (terry), waffle ya da pike kumaştan yapılır ve her biri farklı davranır. Havlu yumuşak ve emicidir; ancak yıkaması daha ağır, kuruması daha yavaştır; XL bedende tipik bir havlu bornoz yaklaşık bir kilogram gelir. Waffle daha hafiftir ve genellikle daha hızlı kurur; pike ise pamuk ya da polikotondan yapılan, daha hafif ve dokulu bir kumaştır. Bornozlar şal ya da kimono yakalı, bazıları kapüşonlu olur; havlu bornozun dış yüzü kadife olabilir, waffle bornozun rengi ise boyama aşamasında belirlenebilir. Doğru seçim misafir profiline, iklime ve çamaşırhanenin kapasitesine göre yapılır.',
          'Beden de aynı özeni hak eder. Tek beden mi yoksa birkaç beden mi sunacağınıza ve misafirin farklı bir bedeni nasıl isteyeceğine karar verin. Otel bornozları genellikle S’den 3XL’e kadar; yaklaşık 115–140 cm sırt boyu, 56–61 cm kol ve 175–200 cm kemerle üretilir; iyi seçilmiş bir aralık çok çeşitli misafirlere uyar. Özellikle kemerleri planlayın: yıkamalar arasında en sık kaybolan parça onlardır.',
          '## Terlik: süsten önce konfor',
          'Terlikler yüzeye, tabana, burun şekline ve bedene göre değişir. Yaygın burnu açık modeller, ince EVA taban üzerinde hafif nonwoven terliklerden, daha kalın çift taban üzerinde sünger dolgulu, petek dokulu havlu ya da kadife yüzeylere kadar uzanır; jütten çevreci modeller ve bantlı spa terlikleri de vardır. Tek kullanımlık mı yoksa tekrar kullanılabilir mi olacaklarına, nasıl paketleneceklerine ve kaç bedene ihtiyaç duyduğunuza karar verin.',
          'Misafir için rahat ve kaymayan bir taban, her türlü süslemeden daha önemlidir. Kaymaz taban çoğu modelde sunulur; terlikler bornoz ve ambalajla uyumlu bir logo taşıyabilir.',
          '## Her odada aynı standart',
          'Tutarlılık birkaç basit kurala dayanır: her oda kategorisi için tek şartname ve referans olarak saklanan onaylı numune; bornoz, terlik ve havlularda uyumlu renk ve markalama; çamaşırhanenin dönüş süresine göre planlanan stokla, oda başına belirli sayıda bornoz ve terlik; ve misafir fark etmeden önce eskiyen bornozların yenilenmesi.',
          'İyi bir talep; tesis türünü, oda sayısını ve oda kategorilerini; bornoz tipini ve bedenlerini, terlik modelini ve ürün başına miktarı; rengi ve varsa logo ya da nakışı; hedef tarihi ve önce numune gerekip gerekmediğini belirtir. HADARA Hospitality bornoz ve terlikleri Türkiye’deki üretim ortakları ağı üzerinden tedarik eder; minimum sipariş ürün başına 100 adettir; kumaş, ağırlık, bedenler, renk ve nakış teklifte teyit edilir.',
          'Her ürünün seçenekleriyle birlikte otel bornozu ve terliği koleksiyonunun tamamı HADARA Hospitality web sitesinde.',
        ],
        image: image('insights/hotel-waffle-robe-detail'),
        imageAlt: 'Ön cepli beyaz waffle dokulu otel bornozuna yakın plan',
        imageCredit: illustration.tr,
        facts: [
          ['3 kumaş', 'Havlu, waffle ve pike'],
          ['S’den 3XL’e', 'Otel bornozlarında olağan beden aralığı'],
          ['100 adet', 'Ürün başına minimum sipariş'],
        ],
        gallery: [
          {
            src: image('insights/hotel-robe-towel-set'),
            alt: 'Havlular ve paspas arasında katlanmış beyaz bornoz',
          },
          {
            src: image('insights/hotel-robe-hook'),
            alt: 'Otel banyosunda pirinç askıya asılmış bornoz',
          },
        ],
        cta: page('tr', '/collections/robes', robes),
      },
    },
  },
  {
    slug: 'hotel-pool-and-beach-towels',
    category: 'hospitality',
    status: 'published',
    approved: true,
    publishedAt: '2026-12-08',
    company: 'hospitality',
    related: ['hotel-pool-towel', 'hotel-bath-sheet', 'hotel-spa-towel'],
    translations: {
      en: {
        title: 'Pool and beach towels for hotels and resorts: a buyer’s guide',
        seoTitle: 'Pool and beach towels for hotels: a guide',
        description:
          'How hotels and resorts choose pool and beach towels: size and weight, drying time, colour that survives sun and chlorine, quantities and laundry testing.',
        body: [
          'A pool or beach towel is not a bath towel used outdoors. It is bigger, it spends hours in sun and water, it is carried away from the room, and it goes through the laundry in large volumes every day. Defining it as its own product, rather than reusing the bath towel specification, gives better results and fewer surprises for the hotel and its guests.',
          'Start from the setting. A rooftop pool in a city hotel, a beach resort, a spa terrace and a water park each ask something different of a towel. The real questions follow from that use: what size it should be, how quickly it must dry, how it copes with sunscreen and chlorine, and how it looks in strong sun.',
          '## Size, weight and drying time',
          'Pool and beach towels are usually larger than bath towels, so they use more fabric and weigh more per piece. A heavier towel absorbs more, but it dries more slowly and costs more to wash and transport. That is why the size and the weight per piece say more than the GSM alone, and why both should be weighed against the capacity of the laundry.',
          'The options listed by HADARA Hospitality show the range. Its standard pool towel measures 90×150 cm and weighs about 600 g, in colours with a woven dobby border. Other sizes are 70×180 cm at about 750 g, 90×180 cm at about 800 g and 100×150 cm at 675 to 800 g per piece, all in 100% cotton, plain-dyed or yarn-dyed. Size, weight, colour and construction are confirmed for each project.',
          '## Design, colour and quantity',
          'Stripes and bold colours are easy to spot, and they keep pool towels apart from room towels. Colour and print must hold up to sun and chlorine, so ask how the colour is applied and test a sample. A woven or embroidered logo helps identify the hotel’s towels, as long as its placement does not weaken the border. Decide, too, whether one design serves the whole property or each area has its own.',
          'Quantities depend on the number of loungers, the guest mix, the season and how often towels are collected and washed. Pool towels also leave the property more often than other textiles, so a replacement allowance belongs in the plan. A par level worked out for the hotel’s own operation is more reliable than a generic figure.',
          '## Laundry and the request',
          'Sunscreen, oils and chlorine make pool towels harder to wash than room towels. Before approving an order, put a sample through the hotel’s own laundry programme several times, and check the colour, shrinkage, stain release and condition of the border.',
          'A useful request names the property type, the setting and the number of loungers or guests; the towel size and quantity; the colour, stripe or print and any logo; and the target date, with a note on whether a sample is needed first. HADARA Hospitality sources hotel towels in Türkiye, with a minimum order of 100 pieces per product, and its full towel collection is on its website.',
        ],
        image: image('insights/hotel-pool-towels-striped'),
        imageAlt: 'Blue and white striped towels on loungers beside a hotel pool',
        imageCredit: illustration.en,
        facts: [
          ['90×150 cm', 'Standard pool towel, about 600 g'],
          ['100% cotton', 'Plain-dyed or yarn-dyed colours'],
          ['100 pieces', 'Minimum order per product'],
        ],
        gallery: [
          {
            src: image('insights/hotel-pool-towels-rolled'),
            alt: 'Rolled patterned towels on loungers beside a resort pool',
          },
          {
            src: image('insights/hotel-pool-towel-lounger'),
            alt: 'Rolled sand-coloured towel on a cushioned pool lounger',
          },
        ],
        cta: page('en', '/collections/towels', towels),
      },
      ar: {
        title: 'مناشف المسابح والشواطئ للفنادق والمنتجعات: دليل الاختيار',
        seoTitle: 'مناشف المسابح والشواطئ للفنادق',
        description:
          'كيف تختار الفنادق والمنتجعات مناشف المسابح والشواطئ: المقاس والوزن، وسرعة الجفاف، وألوان تصمد أمام الشمس والكلور، والكميات، واختبار الغسيل.',
        body: [
          'منشفة المسبح أو الشاطئ ليست منشفة حمّام تُستعمل في الخارج. فهي أكبر حجماً، وتقضي ساعات تحت الشمس وفي الماء، ويحملها الضيف بعيداً عن غرفته، وتمر يومياً بالمغسلة بكميات كبيرة. ولذلك فإن تحديدها منتجاً قائماً بذاته، بدلاً من إعادة استخدام مواصفة منشفة الحمّام، يعطي نتائج أفضل ومفاجآت أقل للفندق وضيوفه.',
          'ابدؤوا من المكان. فمسبح على سطح فندق في المدينة، ومنتجع على الشاطئ، وتراس سبا، وحديقة مائية، يطلب كلٌّ منها شيئاً مختلفاً من المنشفة. ومن طبيعة الاستخدام تنبع الأسئلة الحقيقية: ما المقاس المناسب، وما السرعة المطلوبة للجفاف، وكيف تتحمّل واقي الشمس والكلور، وكيف يبدو مظهرها تحت الشمس القوية.',
          '## المقاس والوزن وسرعة الجفاف',
          'تكون مناشف المسابح والشواطئ عادةً أكبر من مناشف الحمّام، فتستهلك قماشاً أكثر وتزن أكثر للقطعة الواحدة. والمنشفة الأثقل تمتص أكثر، لكنها تجف أبطأ وتكلّف أكثر في الغسيل والنقل. ولهذا يقول المقاس ووزن القطعة أكثر مما يقوله وزن المتر المربع (GSM) وحده، ويجب الموازنة بينهما وبين قدرة المغسلة.',
          'وتوضّح الخيارات المدرجة لدى حضارة للضيافة هذا المدى. فمنشفة المسبح القياسية مقاسها ⁦90×150⁩ سم ووزنها نحو 600 غ، بألوان مع حافة منسوجة (دوبي). ومن المقاسات الأخرى ⁦70×180⁩ سم بنحو 750 غ، و⁦90×180⁩ سم بنحو 800 غ، و⁦100×150⁩ سم بوزن بين 675 و800 غ للقطعة، وكلها من القطن ⁦100%⁩، بألوان مصبوغة بعد النسج أو بخيوط مصبوغة. ويُؤكَّد المقاس والوزن واللون والبنية لكل مشروع.',
          '## التصميم واللون والكمية',
          'الخطوط والألوان الجريئة سهلة التمييز، وتفصل مناشف المسبح عن مناشف الغرف. ويجب أن يصمد اللون والطباعة أمام الشمس والكلور، فاسألوا عن طريقة تطبيق اللون واختبروا عينة. ويساعد الشعار المنسوج أو المطرّز على تمييز مناشف الفندق، بشرط ألا يُضعف موضعه الحافة. وقرّروا كذلك هل يكفي تصميم واحد للمنشأة كلها أم يكون لكل منطقة تصميمها.',
          'وتعتمد الكميات على عدد كراسي الاستلقاء، وطبيعة الضيوف، والموسم، وعدد مرات جمع المناشف وغسلها. كما تغادر مناشف المسبح المنشأة أكثر من غيرها من المنسوجات، فينبغي أن تتضمن الخطة نسبة للاستبدال. ومستوى المخزون المحسوب وفق تشغيل الفندق نفسه أدقّ من أي رقم عام.',
          '## الغسيل والطلب',
          'واقي الشمس والزيوت والكلور تجعل غسل مناشف المسبح أصعب من مناشف الغرف. وقبل اعتماد الطلب، مرّروا عينة في برنامج الغسيل الخاص بالفندق عدة مرات، وافحصوا اللون والانكماش وزوال البقع وحالة الحافة.',
          'ويذكر الطلب الجيد نوع المنشأة والمكان وعدد كراسي الاستلقاء أو الضيوف، ومقاس المنشفة والكمية، واللون أو الخطوط أو الطباعة وأي شعار، والموعد المستهدف مع بيان الحاجة إلى عينة أولاً. وتورّد حضارة للضيافة المناشف الفندقية من تركيا، والحد الأدنى للطلب 100 قطعة من كل منتج، ومجموعة المناشف الكاملة على موقعها.',
        ],
        image: image('insights/hotel-pool-towels-striped'),
        imageAlt: 'مناشف مخططة بالأزرق والأبيض على كراسي الاستلقاء بجانب مسبح فندق',
        imageCredit: illustration.ar,
        facts: [
          ['⁦90×150⁩ سم', 'منشفة المسبح القياسية، نحو 600 غ'],
          ['قطن ⁦100%⁩', 'ألوان مصبوغة بعد النسج أو بخيوط مصبوغة'],
          ['100 قطعة', 'الحد الأدنى للطلب من كل منتج'],
        ],
        gallery: [
          {
            src: image('insights/hotel-pool-towels-rolled'),
            alt: 'مناشف مزخرفة ملفوفة على كراسي الاستلقاء بجانب مسبح منتجع',
          },
          {
            src: image('insights/hotel-pool-towel-lounger'),
            alt: 'منشفة رملية اللون ملفوفة على كرسي استلقاء مبطّن بجانب المسبح',
          },
        ],
        cta: page('ar', '/collections/towels', towels),
      },
      tr: {
        title: 'Oteller ve tatil köyleri için havuz ve plaj havluları: seçim rehberi',
        seoTitle: 'Oteller için havuz ve plaj havlusu rehberi',
        description:
          'Oteller ve tatil köyleri havuz ve plaj havlusunu nasıl seçer: ebat ve ağırlık, kuruma süresi, güneşe ve klora dayanan renk, miktar planı ve yıkama testi.',
        body: [
          'Havuz ya da plaj havlusu, dışarıda kullanılan bir banyo havlusu değildir. Daha büyüktür, saatlerce güneşte ve suda kalır, odadan uzağa taşınır ve her gün büyük miktarlarda çamaşırhaneden geçer. Banyo havlusu şartnamesini yeniden kullanmak yerine onu ayrı bir ürün olarak tanımlamak, otel ve misafirleri için daha iyi sonuç ve daha az sürpriz demektir.',
          'İşe ortamdan başlayın. Şehir otelinin çatı havuzu, bir sahil tatil köyü, bir spa terası ve bir su parkı havludan farklı şeyler bekler. Asıl sorular bu kullanımdan doğar: ebat ne olmalı, ne kadar hızlı kurumalı, güneş kremine ve klora nasıl dayanmalı ve güçlü güneşte nasıl görünmeli.',
          '## Ebat, ağırlık ve kuruma süresi',
          'Havuz ve plaj havluları genellikle banyo havlularından büyüktür; bu yüzden daha fazla kumaş kullanır ve parça başına daha ağırdır. Daha ağır bir havlu daha çok emer, ancak daha yavaş kurur ve yıkaması ile taşıması daha pahalıdır. Bu nedenle ebat ve parça ağırlığı tek başına GSM’den daha fazlasını anlatır; ikisi de çamaşırhanenin kapasitesiyle birlikte değerlendirilmelidir.',
          'HADARA Hospitality’nin listelediği seçenekler bu aralığı gösteriyor. Standart havuz havlusu 90×150 cm ve yaklaşık 600 g; dokuma (dobby) bordürlü, renkli. Diğer ebatlar yaklaşık 750 g ile 70×180 cm, yaklaşık 800 g ile 90×180 cm ve parça başına 675–800 g ile 100×150 cm; hepsi %100 pamuk, parça boyalı ya da iplik boyalı. Ebat, ağırlık, renk ve yapı her proje için ayrıca teyit edilir.',
          '## Tasarım, renk ve miktar',
          'Çizgiler ve canlı renkler kolay fark edilir ve havuz havlularını oda havlularından ayırır. Renk ve baskı güneşe ve klora dayanmalıdır; rengin nasıl uygulandığını sorun ve bir numune test edin. Dokuma ya da nakışlı bir logo otelin havlularını tanımayı kolaylaştırır; yeter ki yeri bordürü zayıflatmasın. Tüm tesis için tek bir tasarım mı, her alan için ayrı tasarım mı kullanılacağına da karar verin.',
          'Miktarlar şezlong sayısına, misafir profiline, sezona ve havluların ne sıklıkla toplanıp yıkandığına bağlıdır. Havuz havluları diğer tekstillere göre tesisten daha sık ayrılır; bu yüzden planda bir yenileme payı bulunmalıdır. Otelin kendi işleyişine göre hesaplanan bir stok seviyesi, genel bir rakamdan daha güvenilirdir.',
          '## Yıkama ve talep',
          'Güneş kremi, yağlar ve klor, havuz havlularını oda havlularına göre daha zor yıkanır hale getirir. Siparişi onaylamadan önce bir numuneyi otelin kendi yıkama programından birkaç kez geçirin; rengi, çekmeyi, lekenin çıkıp çıkmadığını ve bordürün durumunu kontrol edin.',
          'İyi bir talep; tesis tipini, ortamı ve şezlong ya da misafir sayısını, havlu ebadını ve miktarını, rengi, çizgiyi ya da baskıyı ve varsa logoyu, hedef tarihi ve önce numune gerekip gerekmediğini belirtir. HADARA Hospitality otel havlularını Türkiye’den tedarik eder; ürün başına minimum sipariş 100 adettir ve havlu koleksiyonunun tamamı web sitesindedir.',
        ],
        image: image('insights/hotel-pool-towels-striped'),
        imageAlt: 'Otel havuzunun yanında şezlonglarda mavi-beyaz çizgili havlular',
        imageCredit: illustration.tr,
        facts: [
          ['90×150 cm', 'Standart havuz havlusu, yaklaşık 600 g'],
          ['%100 pamuk', 'Parça boyalı ya da iplik boyalı renkler'],
          ['100 adet', 'Ürün başına minimum sipariş'],
        ],
        gallery: [
          {
            src: image('insights/hotel-pool-towels-rolled'),
            alt: 'Tatil köyü havuzu kenarında şezlonglarda rulo desenli havlular',
          },
          {
            src: image('insights/hotel-pool-towel-lounger'),
            alt: 'Minderli havuz şezlongunda rulo yapılmış kum rengi havlu',
          },
        ],
        cta: page('tr', '/collections/towels', towels),
      },
    },
  },
  {
    slug: 'private-label-hotel-textiles',
    category: 'hospitality',
    status: 'published',
    approved: true,
    publishedAt: '2026-12-10',
    company: 'hospitality',
    related: ['luxury-hotel-slippers', 'hotel-bath-towel', 'guest-shower-cap'],
    translations: {
      en: {
        title: 'Private label hotel textiles: the hotel’s name on towels, robes and amenities',
        seoTitle: 'Private label hotel textiles and branding',
        description:
          'How hotels brand towels, robes, slippers and amenities: what can carry a logo, why branding belongs in the sample stage, minimum orders and getting details right.',
        body: [
          'An embroidered logo on a robe, a woven monogram on a towel border, a labelled amenity bottle: custom branding is one of the lowest-cost ways to make a standard product feel as if it belongs to one property. It is a small production detail with an outsized effect on how a hotel is remembered.',
          'Private label simply means that the product is made to the hotel’s specification and carries the hotel’s name. HADARA Hospitality sources hotel textiles and amenities through its network of manufacturing partners in Türkiye, and its branding options are confirmed product by product in the quotation rather than offered as a fixed menu.',
          '## What can carry the hotel’s name',
          'Textiles are the most visible place. Robes, towels and bedding can take an embroidered or woven logo, and colour and trim can be customised within a manufacturer’s standard range. For bath and hand towels, the size, GSM, yarn and branding are set together for each project; for terry and piqué robes, the cut, sizing and branding are confirmed per project. Restaurant napkins can be embroidered too.',
          'Guest items follow. Slippers can carry a custom logo and come in custom packaging. Wooden hangers with an anti-theft ring hook can be printed with a logo, with the finish confirmed in the quotation. Amenity bottles and guest room consumables can be labelled, small kits such as shower caps and sewing kits come in printed boxes, envelopes or sachets, and welcome or gift sets can have property-specific packaging.',
          '## Plan branding into the timeline',
          'Branding adds a production step, so it belongs in the sampling and approval stage, not after a standard order has been confirmed. Building it in early keeps lead times predictable and avoids a rushed, lower-quality result. Once the branded sample is approved, keep it as the reference for every reorder, so the logo, colour and position stay the same from one batch to the next.',
          'Minimum orders matter as well. For most products HADARA Hospitality’s minimum order is 100 pieces per product. Logo-printed packaging for guest amenity kits is different: two suppliers confirmed a factory minimum of 5,000 pieces per product, while standard packaging keeps the minimum of 100. It is worth deciding early which items are worth printing and which can stay in neutral packaging.',
          '## Getting the details right',
          'Position matters as much as the logo. On a pool or bath towel, a logo should not weaken the woven border, and colours and print need to survive the laundry, so test a branded sample through the hotel’s own wash programme several times. Across a room, match colours and branding on robes, slippers and towels, and use one specification for each room category, so every guest sees the same standard.',
          'A useful request lists the products and quantities per product, the logo and where it should appear, the colours, the target date and whether a sample is needed first. HADARA Hospitality prepares quotations, with the branding options for each product, through the request form on its website.',
        ],
        image: image('insights/hotel-towels-vanity'),
        imageAlt: 'Folded hotel towels with a woven border on a marble vanity',
        imageCredit: illustration.en,
        facts: [
          ['100 pieces', 'Usual minimum order per product'],
          ['5,000 pieces', 'Minimum for logo-printed amenity packaging'],
          ['Sample first', 'Branding is approved before production'],
        ],
        gallery: [
          {
            src: image('insights/hotel-amenity-tray'),
            alt: 'Amenity bottles with blank labels on a tray in a guest room',
          },
          {
            src: image('insights/hotel-robe-hooks'),
            alt: 'Wooden hangers and robe hooks in a hotel wardrobe',
          },
        ],
        cta: page('en', '/get-a-quote', quote),
      },
      ar: {
        title: 'منسوجات فندقية بعلامة الفندق: اسم الفندق على المناشف والأرواب ومستلزمات الضيافة',
        seoTitle: 'منسوجات فندقية بعلامة الفندق الخاصة',
        description:
          'كيف تضع الفنادق علامتها على المناشف والأرواب والشباشب ومستلزمات الضيافة: ما الذي يحمل الشعار، ولماذا تُعتمد العلامة مع العينة، والحد الأدنى للطلب، ودقة التفاصيل.',
        body: [
          'شعار مطرّز على روب، أو حرف منسوج على حافة منشفة، أو ملصق على عبوة من مستلزمات الضيافة: العلامة الخاصة من أقل الطرق كلفة لتجعل منتجاً قياسياً يبدو كأنه ينتمي إلى منشأة بعينها. إنها تفصيلة إنتاج صغيرة، لكن أثرها كبير في الطريقة التي يتذكّر بها الضيف الفندق.',
          'والعلامة الخاصة (Private Label) تعني ببساطة أن المنتج يُصنع وفق مواصفة الفندق ويحمل اسمه. وتورّد حضارة للضيافة المنسوجات الفندقية ومستلزمات الضيافة عبر شبكة شركائها من المصنّعين في تركيا، وتُؤكَّد خيارات العلامة لكل منتج على حدة ضمن عرض السعر، لا كقائمة ثابتة.',
          '## ما الذي يمكن أن يحمل اسم الفندق',
          'المنسوجات هي الموضع الأوضح. فالأرواب والمناشف وبياضات الأسرّة يمكن أن تحمل شعاراً مطرّزاً أو منسوجاً، ويمكن تخصيص اللون والحواف ضمن النطاق القياسي لدى المصنّع. وفي مناشف الحمّام واليد يُحدَّد المقاس ووزن المتر المربع (GSM) ونوع الخيط والعلامة معاً لكل مشروع، وفي أرواب التيري والبيكيه يُؤكَّد القَصّ والمقاسات والعلامة لكل مشروع. ويمكن تطريز مناديل المطاعم أيضاً.',
          'ثم تأتي مستلزمات الضيف. فالشباشب يمكن أن تحمل شعاراً خاصاً وتأتي بتغليف خاص. والشماعات الخشبية ذات الخطّاف الحلقي المانع للسرقة يمكن طباعة الشعار عليها، مع تأكيد التشطيب ضمن عرض السعر. ويمكن وضع ملصقات على عبوات مستلزمات الضيافة ومستهلكات الغرف، وتأتي الأطقم الصغيرة مثل أغطية الشعر وأطقم الخياطة في علب أو أظرف أو أكياس مطبوعة، ويمكن أن تحمل أطقم الترحيب والهدايا تغليفاً خاصاً بالمنشأة.',
          '## العلامة جزء من الجدول الزمني',
          'تضيف العلامة خطوة إلى الإنتاج، ولذلك مكانها مرحلة العينة والاعتماد، لا بعد تأكيد طلب قياسي. وإدخالها مبكراً يُبقي مدد التوريد متوقعة ويتجنّب نتيجة مستعجلة وأقل جودة. وبعد اعتماد العينة التي تحمل العلامة، احتفظوا بها مرجعاً لكل طلب لاحق، كي يبقى الشعار واللون والموضع ثابتاً من دفعة إلى أخرى.',
          'وللحد الأدنى للطلب أهميته أيضاً. ففي معظم المنتجات يبلغ الحد الأدنى لدى حضارة للضيافة 100 قطعة من كل منتج. أما التغليف المطبوع بالشعار لأطقم مستلزمات الضيافة فمختلف: إذ أكّد مورّدان حداً أدنى للمصنع قدره 5,000 قطعة من كل منتج، فيما يبقى الحد الأدنى للتغليف القياسي 100 قطعة. ومن المفيد أن تقرّروا مبكراً أي المنتجات تستحق الطباعة وأيها يبقى بتغليف محايد.',
          '## دقة التفاصيل',
          'موضع الشعار لا يقل أهمية عن الشعار نفسه. ففي منشفة المسبح أو الحمّام يجب ألا يُضعف الشعار الحافة المنسوجة، ويجب أن تصمد الألوان والطباعة في الغسيل، فمرّروا عينة تحمل العلامة في برنامج الغسيل الخاص بالفندق عدة مرات. وفي الغرفة الواحدة، نسّقوا الألوان والعلامة بين الأرواب والشباشب والمناشف، واعتمدوا مواصفة واحدة لكل فئة من الغرف، ليرى كل ضيف المعيار نفسه.',
          'ويذكر الطلب الجيد المنتجات والكمية لكل منتج، والشعار وموضعه، والألوان، والموعد المستهدف، وهل تلزم عينة أولاً. وتُعِدّ حضارة للضيافة عروض الأسعار، مع خيارات العلامة لكل منتج، عبر نموذج الطلب على موقعها.',
        ],
        image: image('insights/hotel-towels-vanity'),
        imageAlt: 'مناشف فندقية مطوية بحافة منسوجة على سطح رخامي',
        imageCredit: illustration.ar,
        facts: [
          ['100 قطعة', 'الحد الأدنى المعتاد للطلب من كل منتج'],
          ['5,000 قطعة', 'الحد الأدنى للتغليف المطبوع بالشعار'],
          ['العينة أولاً', 'تُعتمد العلامة قبل الإنتاج'],
        ],
        gallery: [
          {
            src: image('insights/hotel-amenity-tray'),
            alt: 'عبوات مستلزمات ضيافة بملصقات فارغة على صينية في غرفة ضيوف',
          },
          {
            src: image('insights/hotel-robe-hooks'),
            alt: 'شماعات خشبية وخطّافات للأرواب في خزانة فندقية',
          },
        ],
        cta: page('ar', '/get-a-quote', quote),
      },
      tr: {
        title: 'Özel etiketli otel tekstili: havlu, bornoz ve buklet ürünlerinde otelin adı',
        seoTitle: 'Özel etiketli otel tekstili ve logo',
        description:
          'Oteller havlu, bornoz, terlik ve buklet ürünlerini nasıl markalar: logo taşıyabilen ürünler, numune aşamasında markalama, minimum sipariş ve doğru detaylar.',
        body: [
          'Bornozda nakışlı bir logo, havlu bordüründe dokuma bir monogram, buklet şişesinde bir etiket: özel markalama, standart bir ürünü tek bir tesise aitmiş gibi hissettirmenin en düşük maliyetli yollarından biridir. Küçük bir üretim detayıdır, ancak otelin nasıl hatırlandığı üzerinde büyük bir etkisi vardır.',
          'Özel etiket (private label), ürünün otelin şartnamesine göre üretilmesi ve otelin adını taşıması demektir. HADARA Hospitality otel tekstili ve buklet ürünlerini Türkiye’deki üretici ortakları ağı üzerinden tedarik eder; markalama seçenekleri sabit bir liste olarak değil, teklifte ürün ürün teyit edilir.',
          '## Otelin adını neler taşıyabilir',
          'En görünür yer tekstildir. Bornozlar, havlular ve yatak tekstili nakışlı ya da dokuma logo taşıyabilir; renk ve kenar detayları üreticinin standart aralığında özelleştirilebilir. Banyo ve el havlularında ebat, GSM, iplik ve markalama her proje için birlikte belirlenir; havlu ve pike bornozlarda kesim, bedenler ve markalama proje bazında teyit edilir. Restoran peçeteleri de nakışlanabilir.',
          'Ardından misafir ürünleri gelir. Terlikler özel logo taşıyabilir ve özel ambalajla gelebilir. Hırsızlığa karşı halka kancalı ahşap askılara logo basılabilir; yüzey işlemi teklifte teyit edilir. Buklet şişeleri ve oda sarf malzemeleri etiketlenebilir; duş bonesi ve dikiş seti gibi küçük setler baskılı kutu, zarf ya da poşetlerde gelir; hoş geldin ve hediye setleri tesise özel ambalaj alabilir.',
          '## Markalamayı takvime dahil edin',
          'Markalama üretime bir adım ekler; bu yüzden yeri, standart bir sipariş onaylandıktan sonrası değil, numune ve onay aşamasıdır. Erken planlamak teslim sürelerini öngörülebilir tutar ve aceleye gelmiş, daha düşük kaliteli bir sonucu önler. Markalı numune onaylandıktan sonra onu her tekrar sipariş için referans olarak saklayın; böylece logo, renk ve konum partiden partiye aynı kalır.',
          'Minimum sipariş de önemlidir. HADARA Hospitality’de çoğu üründe minimum sipariş ürün başına 100 adettir. Buklet setlerinde logolu baskılı ambalaj ise farklıdır: iki tedarikçi ürün başına 5.000 adetlik bir fabrika minimumu teyit etti; standart ambalajda minimum 100 adet olarak kalıyor. Hangi ürünlerin baskıya değer olduğuna ve hangilerinin nötr ambalajda kalabileceğine erken karar vermek faydalıdır.',
          '## Detayları doğru kurmak',
          'Konum en az logo kadar önemlidir. Havuz ya da banyo havlusunda logo dokuma bordürü zayıflatmamalı, renkler ve baskı yıkamaya dayanmalıdır; bu yüzden markalı bir numuneyi otelin kendi yıkama programından birkaç kez geçirin. Odada bornoz, terlik ve havlularda renkleri ve markalamayı uyumlu tutun ve her oda kategorisi için tek bir şartname kullanın; böylece her misafir aynı standardı görür.',
          'İyi bir talep ürünleri ve ürün başına miktarları, logoyu ve nerede yer alacağını, renkleri, hedef tarihi ve önce numune gerekip gerekmediğini belirtir. HADARA Hospitality, her ürünün markalama seçenekleriyle birlikte teklifleri web sitesindeki talep formu üzerinden hazırlar.',
        ],
        image: image('insights/hotel-towels-vanity'),
        imageAlt: 'Mermer lavabo tezgâhında dokuma bordürlü katlanmış otel havluları',
        imageCredit: illustration.tr,
        facts: [
          ['100 adet', 'Ürün başına olağan minimum sipariş'],
          ['5.000 adet', 'Logolu baskılı buklet ambalajı minimumu'],
          ['Önce numune', 'Markalama üretimden önce onaylanır'],
        ],
        gallery: [
          {
            src: image('insights/hotel-amenity-tray'),
            alt: 'Misafir odasında tepsi üzerinde boş etiketli buklet şişeleri',
          },
          {
            src: image('insights/hotel-robe-hooks'),
            alt: 'Otel gardırobunda ahşap askılar ve bornoz kancaları',
          },
        ],
        cta: page('tr', '/get-a-quote', quote),
      },
    },
  },
  {
    slug: 'hotel-mattress-protectors',
    category: 'hospitality',
    status: 'published',
    approved: true,
    publishedAt: '2026-12-15',
    company: 'hospitality',
    related: [
      'waterproof-mattress-protector',
      'quilted-mattress-protector',
      'waterproof-pillow-protector',
    ],
    translations: {
      en: {
        title: 'Hotel mattress protectors: getting fit, care and performance right',
        seoTitle: 'Hotel mattress protectors: a buyer’s guide',
        description:
          'How hotels choose mattress protectors: liquid-resistant or quilted, corner elastics or a fitted skirt, sizes and depth, pillows, and care that keeps them working.',
        body: [
          'A hotel mattress is one of the most expensive items in a guest room, and it is not easy to clean. A good protector keeps it clean and dry between guests and extends its working life. Whether a protector works or frustrates housekeeping usually comes down to three things: fit, fabric and care.',
          '## What a protector needs to do',
          'It should resist liquids, so spills and accidents never reach the mattress. It should stay in place, without sliding or bunching under the sheet. It should stay quiet and comfortable, with no crackling or plastic feel. And it has to survive frequent commercial washing without losing its protective layer.',
          'Not every product on a mattress does all of this. HADARA Hospitality keeps three apart. Its Hotel Mattress Protector is the liquid-resistant one. Its Quilted Mattress Protector adds softness, with a thick brushed top, diamond quilting and fillings from 120 to 500 g/m² in grey or white, but makes no waterproof claim. Its 3D Comfort Mattress Topper is a filled comfort pad in down-proof 40S cotton, at 600 or 700 g/m², held by elastics on four sides, again without a waterproof claim.',
          '## Fit and fabric',
          'Fit is the most common problem. Measure the length and width of each mattress, and also its depth, including any topper. A protector stays in place only if it is deep enough. HADARA Hospitality’s liquid-resistant protector comes in eight sizes, from 80×190 to 200×200 cm, with other sizes on request, and in two fittings: elastic at the four corners, or a full 35 cm fitted skirt. The maximum mattress height is confirmed in the quotation, so confirm each bed type rather than assuming the standard sizes match.',
          'A protector usually combines a top fabric with a liquid-resistant layer beneath. The top fabric affects comfort and noise; the layer beneath affects protection and breathability. The corner-elastic version has a cotton or polyester top, including a terry surface. The fitted-skirt version has a terry top of 80% cotton and 20% polyester, about 160 g/m², over a breathable membrane. Test a sample on a real mattress to judge how it feels and sounds.',
          '## Care, pillows and the request',
          'Follow the care instructions of the specific protector, since heat and some chemicals can damage the protective layer. Check protectors whenever beds are stripped, replace those with damaged edges or a worn layer, and keep spares so a bed is never made without one.',
          'Pillows can be protected in the same way. Pillow protectors come in 50×70 and 60×80 cm, with a flap or a zip, in terry or cotton with a membrane, cotton and polyester, or jacquard; a quilted cotton version adds comfort but is not waterproof.',
          'When comparing quotations, look at size and depth, top fabric, protective layer and care instructions, not only the price, and put a sample through your own laundry several times. HADARA Hospitality sources protectors in Türkiye, with a minimum order of 100 pieces per product; the full range is on its website.',
        ],
        image: image('insights/hotel-mattress-topper'),
        imageAlt: 'Hotel bed with a quilted comfort topper held by elastic straps',
        imageCredit: illustration.en,
        facts: [
          ['8 sizes', 'From 80×190 to 200×200 cm, others on request'],
          ['35 cm', 'Fitted skirt, or elastic at the four corners'],
          ['100 pieces', 'Minimum order per product'],
        ],
        gallery: [
          {
            src: image('insights/hotel-quilted-protector'),
            alt: 'Close-up of a white diamond-quilted mattress protector',
          },
          {
            src: image('hospitality/pillow-protector'),
            alt: 'White pillow protector on a hotel pillow',
          },
        ],
        cta: page('en', '/collections/protectors', protectors),
      },
      ar: {
        title: 'واقيات المراتب الفندقية: المقاس الصحيح والعناية والأداء',
        seoTitle: 'واقيات المراتب للفنادق: دليل الاختيار',
        description:
          'كيف تختار الفنادق واقيات المراتب: مقاومة للسوائل أم مبطّنة، أربطة زوايا أم حافة مثبّتة، المقاسات والارتفاع، الوسائد، والعناية التي تُبقيها فعّالة.',
        body: [
          'المرتبة الفندقية من أغلى ما في غرفة الضيف، وليس تنظيفها سهلاً. والواقي الجيد يُبقيها نظيفة وجافة بين ضيف وآخر ويطيل عمرها. والفرق بين واقٍ يؤدي عمله وآخر يرهق فريق التدبير المنزلي يعود عادةً إلى ثلاثة أمور: المقاس والقماش والعناية.',
          '## ما المطلوب من الواقي',
          'يجب أن يقاوم السوائل، فلا يصل أي انسكاب إلى المرتبة. وأن يبقى في مكانه دون أن ينزلق أو يتجمّع تحت الشرشف. وأن يبقى هادئاً ومريحاً، بلا صوت خشخشة ولا ملمس بلاستيكي. وأن يتحمّل الغسيل التجاري المتكرر دون أن يفقد طبقته الواقية.',
          'ولا يؤدي كل منتج يوضع على المرتبة هذه المهام كلها. وتميّز حضارة للضيافة بين ثلاثة منتجات. فواقي المرتبة الفندقي هو المقاوم للسوائل. أما واقي المرتبة المبطّن فيضيف النعومة، بسطح سميك مُمشَّط وتبطين بنقش معيّنات وحشوات بين 120 و500 غ/م² باللون الرمادي أو الأبيض، لكنه لا يُدّعى أنه مقاوم للماء. وطبقة الراحة ثلاثية الأبعاد للمرتبة وسادة راحة محشوّة بغلاف من قطن 40S مانع لتسرّب الحشوة، بوزن 600 أو 700 غ/م²، تثبّتها أربطة مطاطية على أربعة جوانب، وهي أيضاً بلا ادعاء مقاومة الماء.',
          '## المقاس والقماش',
          'المقاس هو المشكلة الأكثر شيوعاً. قيسوا طول كل مرتبة وعرضها، وارتفاعها أيضاً بما في ذلك أي طبقة إضافية. فالواقي لا يبقى في مكانه إلا إذا كان عميقاً بما يكفي. ويأتي واقي حضارة للضيافة المقاوم للسوائل بثمانية مقاسات، من ⁦80×190⁩ إلى ⁦200×200⁩ سم، ومقاسات أخرى عند الطلب، وبطريقتي تثبيت: رباط مطاطي في الزوايا الأربع، أو حافة مثبّتة كاملة بعمق 35 سم. ويُؤكَّد أقصى ارتفاع للمرتبة ضمن عرض السعر، فتأكدوا من كل نوع سرير بدلاً من افتراض أن المقاسات القياسية تناسبه.',
          'ويجمع الواقي عادةً بين قماش علوي وطبقة مقاومة للسوائل تحته. فالقماش العلوي يحدد الراحة والصوت، والطبقة السفلية تحدد الحماية والتهوية. ونسخة الأربطة في الزوايا بسطح علوي من القطن أو البوليستر، ومنه سطح تيري. أما نسخة الحافة المثبّتة فبسطح تيري من ⁦80%⁩ قطن و⁦20%⁩ بوليستر، نحو 160 غ/م²، فوق غشاء يسمح بمرور الهواء. واختبروا عينة على مرتبة حقيقية للحكم على ملمسها وصوتها.',
          '## العناية والوسائد والطلب',
          'اتبعوا تعليمات العناية الخاصة بكل واقٍ، لأن الحرارة وبعض المواد الكيميائية قد تتلف الطبقة الواقية. وافحصوا الواقيات كلما جُرّدت الأسرّة، واستبدلوا ما تلفت حوافه أو بليت طبقته، واحتفظوا بقطع احتياطية كي لا يُرتَّب سرير من دون واقٍ.',
          'ويمكن حماية الوسائد بالطريقة نفسها. فواقيات الوسائد تأتي بمقاسَي ⁦50×70⁩ و⁦60×80⁩ سم، بطيّة أو سحّاب، من التيري أو القطن مع غشاء، أو من القطن والبوليستر، أو الجاكار؛ أما النسخة القطنية المبطّنة فتضيف الراحة لكنها ليست مقاومة للماء.',
          'وعند مقارنة عروض الأسعار، انظروا إلى المقاس والارتفاع والقماش العلوي والطبقة الواقية وتعليمات العناية، لا إلى السعر وحده، ومرّروا عينة في مغسلتكم عدة مرات. وتورّد حضارة للضيافة الواقيات من تركيا، والحد الأدنى للطلب 100 قطعة من كل منتج، والمجموعة الكاملة على موقعها.',
        ],
        image: image('insights/hotel-mattress-topper'),
        imageAlt: 'سرير فندقي عليه طبقة راحة مبطّنة مثبّتة بأربطة مطاطية',
        imageCredit: illustration.ar,
        facts: [
          ['8 مقاسات', 'من ⁦80×190⁩ إلى ⁦200×200⁩ سم، وغيرها عند الطلب'],
          ['35 سم', 'حافة مثبّتة، أو رباط مطاطي في الزوايا الأربع'],
          ['100 قطعة', 'الحد الأدنى للطلب من كل منتج'],
        ],
        gallery: [
          {
            src: image('insights/hotel-quilted-protector'),
            alt: 'لقطة قريبة لواقي مرتبة أبيض مبطّن بنقش معيّنات',
          },
          {
            src: image('hospitality/pillow-protector'),
            alt: 'واقي وسادة أبيض على وسادة فندقية',
          },
        ],
        cta: page('ar', '/collections/protectors', protectors),
      },
      tr: {
        title: 'Otel yatak koruyucuları: doğru ölçü, bakım ve performans',
        seoTitle: 'Otel yatak koruyucusu seçme rehberi',
        description:
          'Oteller yatak koruyucusunu nasıl seçer: sıvı geçirmez mi kapitoneli mi, köşe lastiği mi etekli mi, ölçü ve yükseklik, yastıklar ve koruyucuyu işler tutan bakım.',
        body: [
          'Otel yatağı, misafir odasındaki en pahalı ürünlerden biridir ve temizlemesi kolay değildir. İyi bir koruyucu yatağı misafirler arasında temiz ve kuru tutar, kullanım ömrünü uzatır. Bir koruyucunun işe yaraması ya da kat hizmetlerini yorması genellikle üç şeye bağlıdır: ölçü, kumaş ve bakım.',
          '## Koruyucudan beklenenler',
          'Sıvılara karşı koymalı ki dökülen hiçbir şey yatağa ulaşmasın. Yerinde kalmalı, çarşafın altında kaymamalı ya da toplanmamalı. Sessiz ve rahat olmalı; hışırtı ya da plastik hissi vermemeli. Ve koruyucu katmanını kaybetmeden sık endüstriyel yıkamaya dayanmalı.',
          'Yatağın üzerine konan her ürün bunların hepsini yapmaz. HADARA Hospitality üç ürünü birbirinden ayırır. Otel Yatak Koruyucusu sıvı geçirmez olandır. Kapitoneli Yatak Koruyucusu kalın şardonlu yüzeyi, baklava dikişi ve gri ya da beyaz renkte 120 ile 500 g/m² arası dolgu seçenekleriyle yumuşaklık katar, ancak su geçirmezlik iddiası taşımaz. 3D Konfor Yatak Pedi ise kuş tüyü geçirmez 40S pamuk kılıflı, 600 ya da 700 g/m² dolgulu, dört kenardan lastiklerle sabitlenen bir konfor pedidir; o da su geçirmezlik iddiası taşımaz.',
          '## Ölçü ve kumaş',
          'En yaygın sorun ölçüdür. Her yatağın enini ve boyunu, varsa ped dahil yüksekliğini de ölçün. Koruyucu ancak yeterince derinse yerinde kalır. HADARA Hospitality’nin sıvı geçirmez koruyucusu 80×190’dan 200×200 cm’ye sekiz ölçüde, istek üzerine başka ölçülerde ve iki sabitleme şekliyle gelir: dört köşede lastik ya da 35 cm’lik tam etek. Maksimum yatak yüksekliği teklifte teyit edilir; bu yüzden standart ölçülerin uyduğunu varsaymak yerine her yatak tipini doğrulayın.',
          'Bir koruyucu genellikle üst kumaşı, altındaki sıvı geçirmez katmanla birleştirir. Üst kumaş konforu ve sesi, alt katman ise korumayı ve nefes alabilirliği belirler. Köşe lastikli versiyonun üstü pamuk ya da polyesterdir, havlu yüzey de dahil. Etekli versiyonun üstü ise nefes alan bir membran üzerinde %80 pamuk ve %20 polyester, yaklaşık 160 g/m² havludur. Hissini ve sesini anlamak için numuneyi gerçek bir yatakta deneyin.',
          '## Bakım, yastıklar ve talep',
          'Her koruyucunun kendi bakım talimatına uyun; ısı ve bazı kimyasallar koruyucu katmana zarar verebilir. Yataklar her toplandığında koruyucuları kontrol edin, kenarı hasarlı ya da katmanı aşınmış olanları değiştirin ve hiçbir yatağın koruyucusuz yapılmaması için yedek bulundurun.',
          'Yastıklar da aynı şekilde korunabilir. Yastık koruyucuları 50×70 ve 60×80 cm ölçülerinde, kapaklı ya da fermuarlı; membranlı havlu ya da pamuk, pamuk-polyester ya da jakar olarak gelir; kapitoneli pamuk versiyonu konfor katar ama su geçirmez değildir.',
          'Teklifleri karşılaştırırken yalnızca fiyata değil; ölçüye ve yüksekliğe, üst kumaşa, koruyucu katmana ve bakım talimatına bakın, numuneyi kendi çamaşırhanenizden birkaç kez geçirin. HADARA Hospitality koruyucuları Türkiye’den tedarik eder; ürün başına minimum sipariş 100 adettir ve tüm ürün yelpazesi web sitesindedir.',
        ],
        image: image('insights/hotel-mattress-topper'),
        imageAlt: 'Lastik bantlarla sabitlenmiş kapitoneli konfor pedi olan otel yatağı',
        imageCredit: illustration.tr,
        facts: [
          ['8 ölçü', '80×190’dan 200×200 cm’ye, istek üzerine diğerleri'],
          ['35 cm', 'Etekli ya da dört köşede lastikli'],
          ['100 adet', 'Ürün başına minimum sipariş'],
        ],
        gallery: [
          {
            src: image('insights/hotel-quilted-protector'),
            alt: 'Beyaz baklava dikişli kapitoneli yatak koruyucusuna yakından bakış',
          },
          {
            src: image('hospitality/pillow-protector'),
            alt: 'Otel yastığında beyaz yastık koruyucu',
          },
        ],
        cta: page('tr', '/collections/protectors', protectors),
      },
    },
  },
  {
    slug: 'hotel-textiles-ramadan-eid-hajj',
    category: 'gcc',
    status: 'published',
    approved: true,
    publishedAt: '2026-12-17',
    company: 'hospitality',
    related: ['hotel-table-napkin', 'hotel-bath-towel', 'hotel-duvet-cover'],
    translations: {
      en: {
        title: 'Planning hotel textiles before Ramadan, Eid and the Hajj season',
        seoTitle: 'Hotel textiles before Ramadan, Eid and Hajj',
        description:
          'How Gulf hotels prepare linen, towels and table linen for Ramadan, Eid, Hajj and Umrah: audit the stock, work back from the date, top up to the same spec.',
        body: [
          'In the Gulf, some of the busiest weeks of the year are tied to Ramadan, Eid and the Hajj and Umrah seasons. Occupancy rises, banquets and events fill the calendar, and linen and towels go through the laundry more often than usual. A hotel that waits until the rush to discover its stock is thin has very little room to fix it.',
          '## Start from this year’s calendar',
          'Ramadan and Hajj follow the Islamic lunar calendar, so they arrive roughly ten to eleven days earlier in the Gregorian calendar each year. A plan copied from last year will be off. Confirm the dates for the coming season, add the hotel’s own booking pace and event schedule, and fix the date by which stock must be on the shelves, washed and ready.',
          'Before ordering anything, count stock by category: sets in use on beds, sets in the laundry cycle and sets in storage. Then check condition, not only quantity. Towels that have gone thin, rough or grey and sheets with worn seams or pilling are the first to replace, followed by mattress and pillow protectors with failing waterproofing or elastic.',
          '## Match the stock to the season',
          'Peak weeks load different items differently. Higher occupancy means more bed changes and more bath towels every day. Robes, slippers and amenity items are needed in larger numbers. Properties that host pilgrims and visitors may run at high occupancy for long stretches, with little time for the laundry to catch up, so think about which items run out first and hold a reserve for those.',
          'Ramadan also moves the busiest service to the evening. Iftar, suhoor and event banquets raise the use of tablecloths and napkins, which are washed after every service. HADARA Hospitality’s tablecloths come in fabrics such as 100% cotton satin of 220 g/m², polycotton gabardine of 210 g/m², linen, polyester and jacquard, made to size; its napkins come with bound, picot or hemstitched edges, and with embroidery or print on request.',
          '## Work backwards from the date',
          'Write the plan from the end. Start with the date the stock must be in place, then subtract each step: first wash and sorting, receiving and checking, transport and customs clearance, production, and approval of a sample. Ask the supplier for production and shipping times in writing and add a margin for the unexpected, so that a step taking longer than assumed shows up while there is still time to react. If the textiles are imported, confirm duties, documents and labelling with a customs broker early: a delay at the border costs as much as a delay in production.',
          'Peak-season top-ups are where mismatches creep in: a slightly different white, a different weight, a towel that looks right on the shelf but washes differently. Re-order against the approved sample rather than from memory, check size, weight per piece and colour against the existing stock, and test a sample through the hotel’s own wash cycle before approving the order.',
          'A useful request names the property type, the number of rooms and the city of delivery; the products and quantities per product; the date the stock must be in place; and any specification to match. HADARA Hospitality is based in Istanbul and is developing its partnership network in Gulf hospitality markets, with a minimum order of 100 pieces per product.',
        ],
        image: image('insights/hotel-table-napkin'),
        imageAlt: 'White hemmed napkin folded on a plate at a banquet table',
        imageCredit: illustration.en,
        facts: [
          ['10–11 days', 'Earlier each Gregorian year for Ramadan and Hajj'],
          ['After every service', 'Banquet tablecloths and napkins go to the laundry'],
          ['100 pieces', 'Minimum order per product'],
        ],
        gallery: [
          {
            src: image('related/hotel-bath-towel'),
            alt: 'Rolled white hotel towels on a bathroom shelf',
          },
          {
            src: image('insights/hotel-white-bed-linen'),
            alt: 'White hotel bed linen on a made bed',
          },
        ],
        cta: page('en', '/hotel-textiles-for-the-gulf', gulf),
      },
      ar: {
        title: 'تجهيز منسوجات الفنادق قبل رمضان والعيد وموسم الحج',
        seoTitle: 'منسوجات الفنادق قبل رمضان والعيد والحج',
        description:
          'كيف تستعد فنادق الخليج بالبياضات والمناشف ومفارش الطاولات لرمضان والعيد وموسمَي الحج والعمرة: جرد المخزون، والتخطيط من الموعد، والتعزيز بالمواصفة نفسها.',
        body: [
          'في الخليج، ترتبط بعض أكثر أسابيع السنة ازدحاماً برمضان والعيد وموسمَي الحج والعمرة. ترتفع نسب الإشغال، وتمتلئ الروزنامة بالولائم والمناسبات، وتمر البياضات والمناشف بالمغسلة أكثر من المعتاد. والفندق الذي ينتظر الذروة ليكتشف أن مخزونه شحيح لا يبقى أمامه متسع لإصلاح ذلك.',
          '## ابدؤوا من روزنامة هذا العام',
          'يتبع رمضان والحج التقويم الهجري القمري، فيحلّان في التقويم الميلادي أبكر بنحو عشرة إلى أحد عشر يوماً كل عام. والخطة المنسوخة من العام الماضي ستكون خاطئة. أكّدوا مواعيد الموسم المقبل، وأضيفوا وتيرة الحجوزات وجدول المناسبات في الفندق، وحدّدوا الموعد الذي يجب أن يكون فيه المخزون على الرفوف، مغسولاً وجاهزاً.',
          'وقبل أي طلب، اجردوا المخزون بحسب الفئة: الأطقم المستخدمة على الأسرّة، والأطقم في دورة الغسيل، والأطقم في المخزن. ثم افحصوا الحالة لا الكمية وحدها. فالمناشف التي رقّت أو خشنت أو بهت لونها، والشراشف ذات الدرزات البالية أو الوبر المتكتل، أول ما يُستبدل، تليها واقيات المراتب والوسائد التي ضعفت مقاومتها للماء أو أربطتها المطاطية.',
          '## مطابقة المخزون للموسم',
          'تضغط أسابيع الذروة على المنتجات بدرجات مختلفة. فارتفاع الإشغال يعني تغيير الأسرّة ومناشف الحمّام أكثر كل يوم، وتلزم الأرواب والشباشب ومستلزمات الضيافة بكميات أكبر. والمنشآت التي تستقبل الحجاج والزوار قد تعمل بإشغال مرتفع لفترات طويلة، فلا يجد الغسيل وقتاً ليلحق بها؛ ففكّروا في المنتجات التي تنفد أولاً واحتفظوا باحتياطي منها.',
          'ويُحوّل رمضان أيضاً ذروة الخدمة إلى المساء. فولائم الإفطار والسحور والمناسبات ترفع استخدام مفارش الطاولات والمناديل، التي تُغسل بعد كل خدمة. وتأتي مفارش الطاولات لدى حضارة للضيافة بأقمشة مثل الساتان القطني ⁦100%⁩ بوزن 220 غ/م²، والغبردين من القطن والبوليستر بوزن 210 غ/م²، والكتان والبوليستر والجاكار، بالمقاس المطلوب؛ وتأتي مناديلها بحواف مُغلَّفة أو مخرّمة أو بدرزة مزخرفة، مع تطريز أو طباعة عند الطلب.',
          '## خطّطوا من الموعد إلى الوراء',
          'اكتبوا الخطة من نهايتها. ابدؤوا بالموعد الذي يجب أن يكون فيه المخزون جاهزاً، ثم اطرحوا كل خطوة: الغسلة الأولى والفرز، والاستلام والفحص، والنقل والتخليص الجمركي، والإنتاج، واعتماد العينة. واطلبوا من المورّد مدة الإنتاج والشحن كتابياً، وأضيفوا هامشاً للطوارئ، كي تظهر أي خطوة أطول من المتوقع بينما لا يزال هناك وقت للتصرف. وإذا كانت المنسوجات مستوردة، فأكّدوا الرسوم والمستندات ومتطلبات الملصقات مع وكيل التخليص مبكراً: فالتأخير على الحدود يكلّف بقدر التأخير في الإنتاج.',
          'وطلبات التعزيز في الذروة هي حيث تتسلل الفروقات: أبيض مختلف قليلاً، ووزن مختلف، ومنشفة تبدو صحيحة على الرف لكنها تتصرف في الغسيل بشكل آخر. فاطلبوا وفق العينة المعتمدة لا من الذاكرة، وقارنوا المقاس ووزن القطعة واللون بالمخزون الحالي، واختبروا عينة في دورة غسيل الفندق قبل اعتماد الطلب.',
          'ويذكر الطلب الجيد نوع المنشأة وعدد الغرف ومدينة التسليم، والمنتجات والكمية لكل منتج، والموعد الذي يجب أن يكون فيه المخزون جاهزاً، وأي مواصفة يجب مطابقتها. ومقر حضارة للضيافة في إسطنبول، وهي تطوّر شبكة شراكاتها في أسواق الضيافة الخليجية، والحد الأدنى للطلب 100 قطعة من كل منتج.',
        ],
        image: image('insights/hotel-table-napkin'),
        imageAlt: 'منديل أبيض بحواف مدروزة مطوي على طبق في طاولة ولائم',
        imageCredit: illustration.ar,
        facts: [
          ['10 إلى 11 يوماً', 'أبكر كل عام ميلادي لرمضان والحج'],
          ['بعد كل خدمة', 'تُغسل مفارش ومناديل الولائم'],
          ['100 قطعة', 'الحد الأدنى للطلب من كل منتج'],
        ],
        gallery: [
          {
            src: image('related/hotel-bath-towel'),
            alt: 'مناشف فندقية بيضاء ملفوفة على رف في الحمّام',
          },
          {
            src: image('insights/hotel-white-bed-linen'),
            alt: 'بياضات أسرّة بيضاء على سرير فندقي مرتّب',
          },
        ],
        cta: page('ar', '/hotel-textiles-for-the-gulf', gulf),
      },
      tr: {
        title: 'Ramazan, bayram ve hac sezonundan önce otel tekstili planlaması',
        seoTitle: 'Ramazan, bayram ve hac öncesi otel tekstili',
        description:
          'Körfez otelleri Ramazan, bayram, hac ve umre için nevresim, havlu ve masa örtüsüne nasıl hazırlanır: stok sayımı, tarihten geriye plan, aynı şartnameyle takviye.',
        body: [
          'Körfez’de yılın en yoğun haftalarından bazıları Ramazan, bayram ve hac ve umre sezonlarına bağlıdır. Doluluk artar, ziyafetler ve etkinlikler takvimi doldurur; nevresim ve havlular çamaşırhaneden her zamankinden sık geçer. Stokunun azaldığını yoğunluk başladığında fark eden bir otelin bunu düzeltmek için çok az payı kalır.',
          '## Bu yılın takviminden başlayın',
          'Ramazan ve hac hicri ay takvimini izler; bu yüzden miladi takvimde her yıl yaklaşık on ila on bir gün önce gelir. Geçen yıldan kopyalanan bir plan şaşar. Gelecek sezonun tarihlerini teyit edin, otelin kendi rezervasyon temposunu ve etkinlik takvimini ekleyin ve stokun yıkanmış, hazır halde raflarda olması gereken tarihi belirleyin.',
          'Herhangi bir sipariş vermeden önce stoku kategoriye göre sayın: yataklarda kullanılan takımlar, yıkama döngüsündeki takımlar ve depodaki takımlar. Ardından yalnızca miktarı değil, durumu da kontrol edin. İncelmiş, sertleşmiş ya da grileşmiş havlular ile dikişleri yıpranmış ya da tüylenmiş çarşaflar ilk değiştirilecekler; onları su geçirmezliği ya da lastiği zayıflamış yatak ve yastık koruyucuları izler.',
          '## Stoku sezona göre ayarlayın',
          'Yoğun haftalar her ürünü farklı zorlar. Daha yüksek doluluk her gün daha fazla yatak değişimi ve banyo havlusu demektir; bornoz, terlik ve buklet ürünleri daha fazla gerekir. Hacı ve ziyaretçi ağırlayan tesisler uzun süre yüksek dolulukla çalışabilir ve çamaşırhanenin yetişmesine pek zaman kalmaz; hangi ürünlerin önce tükeneceğini düşünün ve onlar için yedek tutun.',
          'Ramazan, en yoğun servisi de akşama taşır. İftar, sahur ve etkinlik ziyafetleri her servisten sonra yıkanan masa örtüsü ve peçete kullanımını artırır. HADARA Hospitality’nin masa örtüleri 220 g/m² %100 pamuk saten, 210 g/m² pamuk-polyester gabardin, keten, polyester ve jakar gibi kumaşlarda ve ölçüye göre gelir; peçeteleri biyeli, pikolu ya da ajurlu kenarlarla, istek üzerine nakış ya da baskıyla sunulur.',
          '## Tarihten geriye doğru planlayın',
          'Planı sondan yazın. Stokun hazır olması gereken tarihle başlayın, ardından her adımı çıkarın: ilk yıkama ve ayıklama, teslim alma ve kontrol, nakliye ve gümrük, üretim ve numune onayı. Tedarikçiden üretim ve sevkiyat süresini yazılı isteyin ve beklenmedik durumlar için pay ekleyin; böylece beklenenden uzun süren bir adım, tepki vermek için hâlâ zaman varken görünür. Tekstil ithal ediliyorsa vergileri, belgeleri ve etiket gereklerini gümrük müşaviriyle erkenden teyit edin: sınırda bir gecikme, üretimdeki bir gecikme kadar pahalıdır.',
          'Sezon takviyeleri, uyumsuzlukların sızdığı yerdir: biraz farklı bir beyaz, farklı bir ağırlık, rafta doğru görünen ama farklı yıkanan bir havlu. Ezberden değil onaylı numuneye göre sipariş verin; ölçüyü, parça ağırlığını ve rengi mevcut stokla karşılaştırın ve siparişi onaylamadan önce numuneyi otelin kendi yıkama döngüsünden geçirin.',
          'İyi bir talep tesis tipini, oda sayısını ve teslim şehrini, ürünleri ve ürün başına miktarları, stokun hazır olması gereken tarihi ve uyulacak şartnameyi belirtir. HADARA Hospitality İstanbul merkezlidir ve Körfez konaklama pazarlarında ortaklık ağını geliştirmektedir; ürün başına minimum sipariş 100 adettir.',
        ],
        image: image('insights/hotel-table-napkin'),
        imageAlt: 'Ziyafet masasında tabağa katlanmış beyaz, kenarı dikişli peçete',
        imageCredit: illustration.tr,
        facts: [
          ['10–11 gün', 'Ramazan ve hac her miladi yıl daha erken'],
          ['Her servisten sonra', 'Ziyafet örtüleri ve peçeteler yıkanır'],
          ['100 adet', 'Ürün başına minimum sipariş'],
        ],
        gallery: [
          {
            src: image('related/hotel-bath-towel'),
            alt: 'Banyo rafında rulo yapılmış beyaz otel havluları',
          },
          {
            src: image('insights/hotel-white-bed-linen'),
            alt: 'Yapılmış otel yatağında beyaz nevresim',
          },
        ],
        cta: page('tr', '/hotel-textiles-for-the-gulf', gulf),
      },
    },
  },
  {
    slug: 'hotel-linen-replacement-planning',
    category: 'hospitality',
    status: 'published',
    approved: true,
    publishedAt: '2026-12-22',
    company: 'hospitality',
    related: ['hotel-bath-towel', 'hotel-duvet-cover', 'satin-stripe-bed-linen-set'],
    translations: {
      en: {
        title: 'Hotel linen replacement planning: quality, durability and operating cost',
        seoTitle: 'Hotel linen replacement planning',
        description:
          'How hotels plan towel and linen replacement: count wash cycles rather than months, compare cost per guest night, spot wear early and reorder to the same spec.',
        body: [
          'Most hotel operating costs move with occupancy and the season. Textile replacement is different: it is almost entirely predictable. A towel or a sheet has a working life that can be estimated under a given laundry programme, which makes reactive, last-minute replacement one of the more avoidable inefficiencies in a housekeeping budget.',
          '## Count wash cycles, not months',
          'Two identical towels on two identical shelves can have very different lives left if one has been through twice as many commercial wash cycles. Tracking approximate cycles for each category, even roughly through the rotation of par stock, gives a far more accurate replacement signal than a fixed rule such as replacing everything every 12 months. The same logic applies to table linen in restaurants and banquet halls.',
          'The signals to look for are the ones guests notice first. Towels that have gone thin, rough or grey, sheets with worn seams or pilling, and mattress and pillow protectors whose waterproof layer or elastic is failing are the first to replace. Checking condition by category whenever stock is counted turns these signals into a list rather than a surprise.',
          '## The real cost is not the unit price',
          'Comparing one unit price with another misses most of the picture. A unit price says nothing about how many wash cycles a textile survives before it has to be replaced, and a textile replaced twice as often costs more per guest night, even at a lower price on the invoice.',
          'There are two further costs. Wear that guests can see, such as thinning, greying and fraying, damages the perceived standard of a property well before a textile is unusable. And the time housekeeping spends sorting and pulling worn stock is a real operating cost, even if it never appears as a line of its own.',
          '## A replacement plan, not a reorder trigger',
          'A written replacement plan, set by category and tied to an estimated wash-cycle life rather than a guess, turns textile spending from a recurring surprise into a predictable line in the budget. It also gives the hotel the leverage to agree a standing supply arrangement instead of repeating the sourcing process every time stock runs low.',
          'Replacement works only if the new stock matches the old. Re-order against the approved sample rather than from memory, check size, weight per piece and colour against the stock already in use, and put a sample through the hotel’s own wash cycle before approving the order, so that a slightly different white or weight does not appear in the middle of a season.',
          'HADARA Hospitality supports exactly this case. For renovation and replacement it matches existing specifications and samples and plans replacement cycles by category, and for operating hotels it offers ongoing supply with specifications matched to what the property already uses and one contact for reorders. Hotel groups can manage several properties and categories through one relationship, with delivery planned property by property. Quantities start at 100 pieces per product, and a quotation can be requested on its website as a replenishment project.',
        ],
        image: image('hospitality/rolled-towels'),
        imageAlt: 'Rolled white hotel towels stacked on a wooden bench',
        imageCredit: photo.en,
        facts: [
          ['Wash cycles', 'A better replacement signal than calendar age'],
          ['Per guest night', 'The cost to compare, not the unit price'],
          ['100 pieces', 'Minimum order per product'],
        ],
        gallery: [
          {
            src: image('insights/hotel-quilted-bedding'),
            alt: 'Close-up of quilted white hotel bedding',
          },
          {
            src: image('insights/hotel-white-bed-linen'),
            alt: 'White hotel bed linen on a made bed',
          },
        ],
        cta: page('en', '/get-a-quote', quote),
      },
      ar: {
        title: 'تخطيط استبدال البياضات الفندقية: الجودة والمتانة وتكلفة التشغيل',
        seoTitle: 'تخطيط استبدال البياضات الفندقية',
        description:
          'كيف تخطّط الفنادق لاستبدال المناشف والبياضات: عدّ دورات الغسيل لا الأشهر، ومقارنة التكلفة لكل ليلة إقامة، ورصد التلف مبكراً، وإعادة الطلب بالمواصفة نفسها.',
        body: [
          'تتغير معظم تكاليف التشغيل في الفندق مع نسب الإشغال والمواسم. أما استبدال المنسوجات فمختلف: فهو قابل للتوقع بالكامل تقريباً. فللمنشفة أو الشرشف عمر تشغيلي يمكن تقديره في ظل برنامج غسيل معيّن، ما يجعل الاستبدال المتأخر والمرتجل من أكثر أوجه الهدر التي يمكن تجنّبها في ميزانية التدبير المنزلي.',
          '## عدّوا دورات الغسيل لا الأشهر',
          'قد يختلف العمر المتبقي لمنشفتين متطابقتين على رفّين متطابقين كثيراً إذا مرّت إحداهما بضعف عدد دورات الغسيل التجاري. وتتبّع عدد الدورات التقريبي لكل فئة، ولو بشكل تقريبي عبر تدوير المخزون الأساسي، يعطي إشارة استبدال أدق بكثير من قاعدة ثابتة مثل استبدال كل شيء كل 12 شهراً. وينطبق المنطق نفسه على مفارش الطاولات في المطاعم وقاعات الولائم.',
          'والإشارات التي يجب مراقبتها هي تلك التي يلاحظها الضيوف أولاً. فالمناشف التي رقّت أو خشنت أو بهت لونها، والشراشف ذات الدرزات البالية أو الوبر المتكتل، وواقيات المراتب والوسائد التي ضعفت طبقتها المقاومة للماء أو أربطتها المطاطية، أول ما يُستبدل. وفحص الحالة بحسب الفئة في كل جرد يحوّل هذه الإشارات إلى قائمة لا إلى مفاجأة.',
          '## التكلفة الحقيقية ليست سعر القطعة',
          'المقارنة بين سعر قطعة وأخرى تُغفل معظم الصورة. فسعر القطعة لا يقول شيئاً عن عدد دورات الغسيل التي تتحملها قبل أن يلزم استبدالها، والقطعة التي تُستبدل ضعف المرات تكلّف أكثر لكل ليلة إقامة، حتى لو كان سعرها على الفاتورة أقل.',
          'وهناك تكلفتان أخريان. فالتلف الذي يراه الضيوف، مثل الترقّق وبهتان اللون والتنسّل، يضرّ بالمعيار الذي يُنظر به إلى المنشأة قبل أن تصبح القطعة غير صالحة بوقت طويل. والوقت الذي يقضيه فريق التدبير المنزلي في فرز المخزون البالي وسحبه تكلفة تشغيل حقيقية، حتى لو لم تظهر بنداً مستقلاً.',
          '## خطة استبدال لا مجرد إشارة لإعادة الطلب',
          'خطة استبدال مكتوبة، بحسب الفئة ومرتبطة بعمر تقديري بعدد دورات الغسيل لا بالتخمين، تحوّل الإنفاق على المنسوجات من مفاجأة متكررة إلى بند متوقع في الميزانية. كما تمنح الفندق القدرة على الاتفاق على ترتيب توريد دائم بدلاً من تكرار عملية التوريد كلما نقص المخزون.',
          'ولا ينجح الاستبدال إلا إذا طابق المخزون الجديد القديم. فاطلبوا وفق العينة المعتمدة لا من الذاكرة، وقارنوا المقاس ووزن القطعة واللون بالمخزون المستخدم، ومرّروا عينة في دورة غسيل الفندق قبل اعتماد الطلب، كي لا يظهر أبيض مختلف قليلاً أو وزن مختلف في منتصف الموسم.',
          'وتدعم حضارة للضيافة هذه الحالة تحديداً. ففي التجديد والاستبدال تطابق المواصفات والعينات القائمة وتخطّط دورات الاستبدال بحسب الفئة، وللفنادق العاملة تقدّم توريداً مستمراً بمواصفات مطابقة لما تستخدمه المنشأة وجهة تواصل واحدة لإعادة الطلب. ويمكن لمجموعات الفنادق إدارة عدة منشآت وفئات عبر علاقة واحدة، مع تخطيط التسليم منشأةً تلو الأخرى. وتبدأ الكميات من 100 قطعة لكل منتج، ويمكن طلب عرض السعر على موقعها بوصفه مشروع إعادة تزويد.',
        ],
        image: image('hospitality/rolled-towels'),
        imageAlt: 'مناشف فندقية بيضاء ملفوفة ومكدّسة على مقعد خشبي',
        imageCredit: photo.ar,
        facts: [
          ['دورات الغسيل', 'إشارة استبدال أدق من عمر القطعة بالأشهر'],
          ['لكل ليلة إقامة', 'التكلفة التي تُقارن، لا سعر القطعة'],
          ['100 قطعة', 'الحد الأدنى للطلب من كل منتج'],
        ],
        gallery: [
          {
            src: image('insights/hotel-quilted-bedding'),
            alt: 'لقطة قريبة لمفرش فندقي أبيض مبطّن',
          },
          {
            src: image('insights/hotel-white-bed-linen'),
            alt: 'بياضات أسرّة بيضاء على سرير فندقي مرتّب',
          },
        ],
        cta: page('ar', '/get-a-quote', quote),
      },
      tr: {
        title: 'Otel tekstili yenileme planı: kalite, dayanıklılık ve işletme maliyeti',
        seoTitle: 'Otel tekstili yenileme planlaması',
        description:
          'Oteller havlu ve nevresim yenilemesini nasıl planlar: ayları değil yıkama döngülerini sayın, geceleme başına maliyeti karşılaştırın, aşınmayı erken görün.',
        body: [
          'Otel işletme maliyetlerinin çoğu doluluk ve sezonla değişir. Tekstil yenileme ise farklıdır: neredeyse tamamen öngörülebilir. Bir havlunun ya da çarşafın, belirli bir yıkama programında tahmin edilebilen bir kullanım ömrü vardır; bu da tepkisel, son dakika yenilemeyi kat hizmetleri bütçesindeki en kolay önlenebilir verimsizliklerden biri yapar.',
          '## Ayları değil, yıkama döngülerini sayın',
          'Aynı raflardaki iki aynı havludan biri iki kat fazla endüstriyel yıkama döngüsünden geçtiyse, kalan ömürleri çok farklı olabilir. Her kategori için yaklaşık döngü sayısını, kabaca da olsa par stok rotasyonu üzerinden izlemek, “her 12 ayda bir her şeyi değiştir” gibi sabit bir kuraldan çok daha doğru bir yenileme sinyali verir. Aynı mantık restoran ve ziyafet salonlarındaki masa örtüleri için de geçerlidir.',
          'İzlenecek sinyaller, misafirlerin ilk fark ettikleridir. İncelmiş, sertleşmiş ya da grileşmiş havlular, dikişleri yıpranmış ya da tüylenmiş çarşaflar ve su geçirmez katmanı ya da lastiği zayıflamış yatak ve yastık koruyucuları ilk değiştirilecek olanlardır. Her stok sayımında durumu kategoriye göre kontrol etmek, bu sinyalleri sürpriz olmaktan çıkarıp bir listeye dönüştürür.',
          '## Gerçek maliyet birim fiyat değil',
          'Bir birim fiyatı diğeriyle karşılaştırmak resmin çoğunu kaçırır. Birim fiyat, bir tekstilin değiştirilmeden önce kaç yıkama döngüsüne dayandığını söylemez; iki kat sık değiştirilen bir tekstil, faturadaki fiyatı daha düşük olsa bile geceleme başına daha pahalıya gelir.',
          'İki maliyet daha var. İncelme, grileşme ve saçaklanma gibi misafirin gördüğü aşınma, tekstil kullanılamaz hale gelmeden çok önce tesisin algılanan standardını zedeler. Kat hizmetlerinin yıpranmış stoku ayıklamak ve çekmek için harcadığı zaman da, ayrı bir kalem olarak görünmese bile, gerçek bir işletme maliyetidir.',
          '## Yeniden sipariş tetikleyicisi değil, yenileme planı',
          'Kategoriye göre hazırlanmış ve tahmine değil, tahmini yıkama döngüsü ömrüne bağlanmış yazılı bir yenileme planı, tekstil harcamasını tekrarlayan bir sürpriz olmaktan çıkarıp bütçede öngörülebilir bir kaleme dönüştürür. Ayrıca otele, stok her azaldığında tedarik sürecini baştan yürütmek yerine sürekli bir tedarik düzeni üzerinde anlaşma gücü verir.',
          'Yenileme ancak yeni stok eskisine uyduğunda işe yarar. Ezberden değil onaylı numuneye göre sipariş verin; ölçüyü, parça ağırlığını ve rengi kullanımdaki stokla karşılaştırın ve siparişi onaylamadan önce numuneyi otelin kendi yıkama döngüsünden geçirin; böylece sezon ortasında biraz farklı bir beyaz ya da ağırlık ortaya çıkmaz.',
          'HADARA Hospitality tam da bu durumu destekler. Yenileme ve değişim projelerinde mevcut şartname ve numuneleri eşleştirir ve yenileme döngülerini kategoriye göre planlar; işleyen oteller için ise tesisin zaten kullandığına uygun şartnameler ve yeniden siparişler için tek bir muhatapla sürekli tedarik sunar. Otel grupları birden fazla tesisi ve kategoriyi tek bir ilişki üzerinden yönetebilir; teslimat tesis tesis planlanır. Miktarlar ürün başına 100 adetten başlar ve teklif, web sitesinde yenileme projesi olarak istenebilir.',
        ],
        image: image('hospitality/rolled-towels'),
        imageAlt: 'Ahşap bankta üst üste dizilmiş rulo beyaz otel havluları',
        imageCredit: photo.tr,
        facts: [
          ['Yıkama döngüsü', 'Takvim yaşından daha iyi bir yenileme sinyali'],
          ['Geceleme başına', 'Karşılaştırılacak maliyet, birim fiyat değil'],
          ['100 adet', 'Ürün başına minimum sipariş'],
        ],
        gallery: [
          {
            src: image('insights/hotel-quilted-bedding'),
            alt: 'Kapitoneli beyaz otel yatak tekstiline yakından bakış',
          },
          {
            src: image('insights/hotel-white-bed-linen'),
            alt: 'Yapılmış otel yatağında beyaz nevresim',
          },
        ],
        cta: page('tr', '/get-a-quote', quote),
      },
    },
  },
  {
    slug: 'housekeeping-hotel-linen-choice',
    category: 'hospitality',
    status: 'published',
    approved: true,
    publishedAt: '2026-12-24',
    company: 'hospitality',
    related: ['hotel-fitted-sheet', 'hotel-duvet-cover', 'hotel-bath-towel'],
    translations: {
      en: {
        title: 'How housekeeping teams choose the right hotel linen',
        seoTitle: 'How housekeeping teams choose hotel linen',
        description:
          'What housekeeping notices first in hotel linen: fitted sheets that keep their shape, duvet cover closures, folding, matching reorders and a shift-long test.',
        body: [
          'Procurement decisions are usually made by management, but it is the housekeeping team that handles a linen programme every single day: folding it, laundering it and noticing the moment it stops performing. The people who make the beds see quality and practical problems long before they show up in a guest review, and involving them earlier tends to prevent expensive mistakes.',
          '## What housekeeping teams flag',
          'Their first concern is how quickly a fitted sheet loses its shape after repeated laundering. A fitted sheet stays tight only if its pocket is deep enough for the mattress. HADARA Hospitality’s fitted sheets come in sizes such as 96×190×25, 100×200×25 and 160×200×25 cm, with a deep-pocket option of 35 cm in 100% cotton 300 TC sateen, so measure mattress depth, including any topper, before choosing.',
          'Next is whether a duvet cover’s closure survives commercial washing. An open end is quick to change but lets the duvet slip if the cover is not sized closely. An envelope flap holds the duvet like a pillowcase, with no hardware to break. Buttons and press studs take time and can come loose, and zips can catch on other linen and jam after hot washing. Many housekeeping teams prefer the envelope flap; the plain sateen duvet cover in HADARA Hospitality’s range, for example, comes with a 25 cm flap.',
          'They also look at how efficiently a towel or sheet folds and stacks for storage, and at how consistently a supplier’s stock matches in colour and texture between reorders.',
          '## Size the cover to the duvet',
          'A duvet cover is sized from the duvet inside it, not from the bed. If the cover is much larger, the duvet slides into a corner; if it is too tight, the duvet bunches and the seams strain in the laundry. Buyers usually ask for a cover a few centimetres larger than the duvet in both directions and allow for shrinkage. Covers in HADARA Hospitality’s range run from 160×220 to 220×240 cm, with larger sizes up to 260×240 cm. Measure the duvets already in use rather than relying on the size on the label, and keep one cover size and closure system across the property to simplify housekeeping.',
          '## Test it on a real shift',
          'Before finalising a bulk order, have the housekeeping supervisor put a sample through a real working shift: laundering it, folding it and making up a room with it. Problems that never show in a showroom sample surface almost immediately in daily use, and it is far cheaper to catch them before a container ships.',
          'White remains the usual choice for this reason too: it can be washed hot with the rest of the bed linen, stains are easier to treat, and replacement pieces match the old ones without effort.',
          'HADARA Hospitality sources bed linen in Türkiye, with fitted sheets, duvet covers and pillowcases in several sizes and constructions, a minimum order of 100 pieces per product, and the final specification confirmed in the quotation. Its full bed linen collection is on its website.',
        ],
        image: image('insights/hotel-made-bed-top'),
        imageAlt: 'White duvet and pillows on a made hotel bed, seen from above',
        imageCredit: illustration.en,
        facts: [
          ['35 cm', 'Deep-pocket fitted sheet option'],
          ['25 cm flap', 'On the plain sateen duvet cover'],
          ['One shift', 'To test a sample before a bulk order'],
        ],
        gallery: [
          {
            src: image('insights/hotel-bed-skirt'),
            alt: 'Hotel bed with white pillows, a fitted cover and a bed skirt',
          },
          {
            src: image('hospitality/fitted-sheet'),
            alt: 'White fitted sheet on a hotel mattress',
          },
        ],
        cta: page('en', '/collections/bed-linen', bedLinen),
      },
      ar: {
        title: 'كيف يختار فريق التدبير المنزلي البياضات الفندقية المناسبة',
        seoTitle: 'كيف يختار التدبير المنزلي بياضات الفندق',
        description:
          'ما يلاحظه فريق التدبير المنزلي أولاً في البياضات: شراشف مطاطية تحافظ على شكلها، وإغلاق أغطية اللحف، والطي والتخزين، وتطابق الطلبات، واختبار وردية كاملة.',
        body: [
          'تتخذ الإدارة عادةً قرارات التوريد، لكن فريق التدبير المنزلي هو من يتعامل مع برنامج البياضات كل يوم: يطويها ويغسلها ويلاحظ اللحظة التي تتوقف فيها عن الأداء. فمن يرتّبون الأسرّة يرون مشكلات الجودة والاستخدام قبل أن تظهر في تقييمات الضيوف بوقت طويل، وإشراكهم مبكراً يجنّب أخطاءً مكلفة.',
          '## ما الذي ينبّه إليه فريق التدبير المنزلي',
          'أول ما يهمّهم مدى سرعة فقدان الشرشف المطاطي شكله بعد الغسيل المتكرر. فالشرشف المطاطي يبقى مشدوداً فقط إذا كان جيبه عميقاً بما يكفي للمرتبة. وتأتي الشراشف المطاطية لدى حضارة للضيافة بمقاسات مثل ⁦96×190×25⁩ و⁦100×200×25⁩ و⁦160×200×25⁩ سم، مع خيار جيب عميق بعمق 35 سم من الساتان القطني ⁦100%⁩ بكثافة 300 خيط، فقيسوا ارتفاع المرتبة، بما فيه أي طبقة إضافية، قبل الاختيار.',
          'ثم هل يتحمّل إغلاق غطاء اللحاف الغسيل التجاري. فالطرف المفتوح سريع التغيير لكنه يسمح للّحاف بالانزلاق إذا لم يكن الغطاء على المقاس. والطيّة الداخلية تثبّت اللحاف مثل كيس الوسادة، بلا قطع معدنية تنكسر. أما الأزرار والكبسات فتستغرق وقتاً وقد ترتخي، والسحّابات قد تعلق بالبياضات الأخرى وتتعطل بعد الغسيل الساخن. ويفضّل كثير من فرق التدبير المنزلي الطيّة الداخلية؛ وغطاء اللحاف الساتان السادة لدى حضارة للضيافة، مثلاً، يأتي بطيّة بعمق 25 سم.',
          'وينظرون أيضاً إلى مدى سهولة طي المنشفة أو الشرشف وتكديسه في المخزن، وإلى مدى ثبات لون مخزون المورّد وملمسه بين طلب وآخر.',
          '## مقاس الغطاء من مقاس اللحاف',
          'يُحدَّد مقاس غطاء اللحاف من اللحاف الذي بداخله لا من السرير. فإذا كان الغطاء أكبر بكثير انزلق اللحاف إلى زاوية، وإذا كان ضيقاً تكتّل اللحاف وشُدّت الدرزات في الغسيل. ويطلب المشترون عادةً غطاءً أكبر من اللحاف ببضعة سنتيمترات في الاتجاهين مع حساب الانكماش. وتتراوح أغطية حضارة للضيافة بين ⁦160×220⁩ و⁦220×240⁩ سم، مع مقاسات أكبر تصل إلى ⁦260×240⁩ سم. قيسوا اللحف المستخدمة فعلاً بدلاً من الاعتماد على المقاس المكتوب على الملصق، واعتمدوا مقاس غطاء واحداً ونظام إغلاق واحداً في المنشأة كلها لتسهيل عمل الفريق.',
          '## اختبروها في وردية حقيقية',
          'قبل اعتماد طلب كبير، اجعلوا مشرف التدبير المنزلي يمرّر عينة في وردية عمل حقيقية: يغسلها ويطويها ويرتّب بها غرفة. فالمشكلات التي لا تظهر أبداً في عينة صالة العرض تظهر فوراً تقريباً في الاستخدام اليومي، واكتشافها قبل شحن الحاوية أرخص بكثير.',
          'ولهذا السبب أيضاً يبقى الأبيض الخيار المعتاد: فيمكن غسله ساخناً مع بقية بياضات الأسرّة، وتُعالج البقع فيه بسهولة أكبر، وتطابق القطع البديلة القديمة من دون عناء.',
          'وتورّد حضارة للضيافة بياضات الأسرّة من تركيا، بشراشف مطاطية وأغطية لحف وأكياس وسائد بعدة مقاسات وأنواع نسيج، والحد الأدنى للطلب 100 قطعة من كل منتج، وتُؤكَّد المواصفة النهائية ضمن عرض السعر. ومجموعة بياضات الأسرّة كاملة على موقعها.',
        ],
        image: image('insights/hotel-made-bed-top'),
        imageAlt: 'لحاف ووسائد بيضاء على سرير فندقي مرتّب من الأعلى',
        imageCredit: illustration.ar,
        facts: [
          ['35 سم', 'خيار الجيب العميق في الشرشف المطاطي'],
          ['طيّة 25 سم', 'في غطاء اللحاف الساتان السادة'],
          ['وردية واحدة', 'لاختبار العينة قبل الطلب الكبير'],
        ],
        gallery: [
          {
            src: image('insights/hotel-bed-skirt'),
            alt: 'سرير فندقي بوسائد بيضاء وغطاء مشدود وتنّورة للسرير',
          },
          {
            src: image('hospitality/fitted-sheet'),
            alt: 'شرشف مطاطي أبيض على مرتبة فندقية',
          },
        ],
        cta: page('ar', '/collections/bed-linen', bedLinen),
      },
      tr: {
        title: 'Kat hizmetleri ekipleri doğru otel tekstilini nasıl seçer',
        seoTitle: 'Kat hizmetleri otel tekstilini nasıl seçer',
        description:
          'Kat hizmetlerinin otel tekstilinde ilk fark ettikleri: formunu koruyan lastikli çarşaflar, nevresim kapatmaları, katlama, tekrar siparişlerde uyum ve vardiya testi.',
        body: [
          'Satın alma kararlarını genellikle yönetim verir, ama tekstil programıyla her gün uğraşan kat hizmetleri ekibidir: onu katlar, yıkar ve performansını kaybettiği anı fark eder. Yatakları yapanlar, kalite ve kullanım sorunlarını misafir yorumlarında görünmeden çok önce görür; onları erken dahil etmek pahalı hataları önler.',
          '## Kat hizmetlerinin dikkat çektikleri',
          'İlk dertleri, lastikli çarşafın tekrarlanan yıkamalardan sonra formunu ne kadar çabuk kaybettiğidir. Lastikli çarşaf ancak cebi yatağa yetecek kadar derinse gergin kalır. HADARA Hospitality’nin lastikli çarşafları 96×190×25, 100×200×25 ve 160×200×25 cm gibi ölçülerde ve %100 pamuk 300 TC saten, 35 cm derin cep seçeneğiyle gelir; bu yüzden seçmeden önce varsa ped dahil yatak yüksekliğini ölçün.',
          'Sonra nevresimin kapatmasının endüstriyel yıkamaya dayanıp dayanmadığı gelir. Açık uç hızlı değiştirilir ama nevresim tam ölçüde değilse yorgan kayar. Kapaklı (zarf) kapatma yorganı yastık kılıfı gibi tutar ve kırılacak bir parçası yoktur. Düğmeler ve çıtçıtlar zaman alır ve gevşeyebilir; fermuarlar diğer tekstillere takılabilir ve sıcak yıkamadan sonra sıkışabilir. Birçok kat hizmetleri ekibi kapaklı kapatmayı tercih eder; örneğin HADARA Hospitality’nin düz saten nevresimi 25 cm kapakla gelir.',
          'Bir havlunun ya da çarşafın depoda ne kadar verimli katlanıp istiflendiğine ve tedarikçinin stokunun tekrar siparişler arasında renk ve doku olarak ne kadar tutarlı olduğuna da bakarlar.',
          '## Nevresimi yorgana göre ölçün',
          'Nevresim, yataktan değil içindeki yorgandan ölçülür. Nevresim çok büyükse yorgan bir köşeye kayar; çok darsa yorgan toplanır ve dikişler yıkamada zorlanır. Alıcılar genellikle yorgandan her iki yönde birkaç santimetre büyük bir nevresim ister ve çekmeyi hesaba katar. HADARA Hospitality’nin nevresimleri 160×220’den 220×240 cm’ye uzanır; 260×240 cm’ye kadar daha büyük ölçüler de vardır. Etiketteki ölçüye güvenmek yerine kullanımdaki yorganları ölçün ve kat hizmetlerini kolaylaştırmak için tesis genelinde tek bir nevresim ölçüsü ve kapatma sistemi kullanın.',
          '## Gerçek bir vardiyada deneyin',
          'Toplu siparişi kesinleştirmeden önce kat hizmetleri şefine bir numuneyi gerçek bir çalışma vardiyasından geçirtin: yıkasın, katlasın ve onunla bir oda hazırlasın. Showroom numunesinde hiç görünmeyen sorunlar günlük kullanımda neredeyse hemen ortaya çıkar ve bunları konteyner yola çıkmadan yakalamak çok daha ucuzdur.',
          'Beyazın olağan tercih olarak kalmasının bir nedeni de budur: diğer yatak tekstiliyle sıcak yıkanabilir, lekeler daha kolay işlenir ve yedek parçalar eskileriyle zahmetsizce uyuşur.',
          'HADARA Hospitality yatak tekstilini Türkiye’den tedarik eder; çeşitli ölçü ve dokumalarda lastikli çarşaf, nevresim ve yastık kılıfı sunar, ürün başına minimum sipariş 100 adettir ve nihai şartname teklifte teyit edilir. Yatak tekstili koleksiyonunun tamamı web sitesindedir.',
        ],
        image: image('insights/hotel-made-bed-top'),
        imageAlt: 'Yukarıdan, yapılmış otel yatağında beyaz yorgan ve yastıklar',
        imageCredit: illustration.tr,
        facts: [
          ['35 cm', 'Derin cepli lastikli çarşaf seçeneği'],
          ['25 cm kapak', 'Düz saten nevresimde'],
          ['Bir vardiya', 'Toplu siparişten önce numune testi'],
        ],
        gallery: [
          {
            src: image('insights/hotel-bed-skirt'),
            alt: 'Beyaz yastıklı, gergin örtülü ve yatak etekli otel yatağı',
          },
          {
            src: image('hospitality/fitted-sheet'),
            alt: 'Otel yatağında beyaz lastikli çarşaf',
          },
        ],
        cta: page('tr', '/collections/bed-linen', bedLinen),
      },
    },
  },
];
