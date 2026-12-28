import type { Lang } from "@/lib/i18n";

export type Localized = Record<Lang, string>;

export type CategoryId = "lips" | "eyes" | "complexion" | "rituals" | "fragrance";
export type BadgeId = "new" | "best" | "limited" | "exclusive";

export type Shade = { name: Localized; hex: string };

export type Product = {
  id: string;
  name: Localized;
  cat: CategoryId;
  price: number;
  old?: number;
  img: string;
  badge?: BadgeId;
  rating: number;
  reviews: number;
  arrival?: boolean;
  desc: Localized;
  details: Localized[];
  shades?: Shade[];
  position?: string;
};

export const products: Product[] = [
  {
    id: "rouge-velours",
    name: { fr: "Rouge Velours N°7", en: "Velvet Rouge N°7", ar: "روج فيلفيت رقم ٧" },
    cat: "lips",
    price: 42,
    old: 52,
    img: "images/p-lipstick.jpg",
    badge: "best",
    rating: 4.9,
    reviews: 214,
    arrival: true,
    desc: {
      fr: "Un rouge à lèvres d’une densité rare : le velours épouse les lèvres sans les dessécher, la couleur tient douze heures sans retouche.",
      en: "A lipstick of rare density: the velvet finish hugs the lips without drying them, and the colour holds twelve hours without a touch-up.",
      ar: "أحمر شفاه بكثافة نادرة: لمسة مخملية تحتضن الشفاه دون أن تجفّفها، ولون يثبت اثنتي عشرة ساعة دون تعديل.",
    },
    details: [
      { fr: "Fini velours mat", en: "Matte velvet finish", ar: "لمسة مخملية مطفية" },
      { fr: "Tenue 12 heures", en: "12-hour wear", ar: "ثبات 12 ساعة" },
      { fr: "Beurre de karité & vitamine E", en: "Shea butter & vitamin E", ar: "زبدة الشيا وفيتامين E" },
      { fr: "Étui rechargeable en laiton", en: "Refillable brass case", ar: "علبة نحاسية قابلة لإعادة التعبئة" },
    ],
    shades: [
      { name: { fr: "Rouge Élara", en: "Élara Red", ar: "أحمر إيلارا" }, hex: "#8e1f24" },
      { name: { fr: "Grenat", en: "Garnet", ar: "عقيق" }, hex: "#6e1420" },
      { name: { fr: "Terracotta", en: "Terracotta", ar: "تراكوتا" }, hex: "#b05a3c" },
      { name: { fr: "Rose ancien", en: "Antique Rose", ar: "ورد عتيق" }, hex: "#b0687a" },
    ],
    position: "50% 45%",
  },
  {
    id: "or-noir",
    name: { fr: "Extrait Or Noir", en: "Or Noir Extrait", ar: "خلاصة أور نوار" },
    cat: "fragrance",
    price: 185,
    img: "images/p-perfume.jpg",
    badge: "limited",
    rating: 5,
    reviews: 86,
    desc: {
      fr: "Un extrait de parfum nocturne : l’iris pâle s’ouvre sur un cuir fumé, puis se pose sur un lit d’ambre gris et de santal crémeux.",
      en: "A nocturnal extrait de parfum: pale iris opens onto smoked leather, then settles on a bed of grey amber and creamy sandalwood.",
      ar: "خلاصة عطرية ليلية: السوسن الشاحب ينفتح على جلد مدخّن، ثم يستقرّ على العنبر الرمادي والصندل الكريمي.",
    },
    details: [
      { fr: "Extrait de parfum — 50 ml", en: "Extrait de parfum — 50 ml", ar: "خلاصة عطرية — 50 مل" },
      { fr: "Notes : iris, cuir, ambre gris", en: "Notes: iris, leather, grey amber", ar: "النوتات: سوسن، جلد، عنبر رمادي" },
      { fr: "Composé à Grasse, France", en: "Blended in Grasse, France", ar: "مُركّب في غراس، فرنسا" },
      { fr: "Tirage limité à 800 flacons", en: "Limited to 800 flacons", ar: "إصدار محدود بـ 800 قارورة" },
    ],
    position: "50% 40%",
  },
  {
    id: "elixir-dor",
    name: { fr: "Sérum Élixir d’Or", en: "Élixir d’Or Serum", ar: "سيروم إليكسير دور" },
    cat: "rituals",
    price: 96,
    img: "images/p-serum.jpg",
    badge: "new",
    rating: 4.8,
    reviews: 142,
    arrival: true,
    desc: {
      fr: "Notre sérum signature : une texture d’huile sèche, gorgée d’or colloïdal et de vitamine C stabilisée, qui réveille l’éclat en quatorze jours.",
      en: "Our signature serum: a dry-oil texture, rich in colloidal gold and stabilised vitamin C, that awakens radiance in fourteen days.",
      ar: "سيروم الدار المميز: قوام زيتي جاف، غني بالذهب الغروي وفيتامين C المثبّت، يوقظ البريق في أربعة عشر يوماً.",
    },
    details: [
      { fr: "Sérum visage — 30 ml", en: "Facial serum — 30 ml", ar: "سيروم للوجه — 30 مل" },
      { fr: "Vitamine C stabilisée à 12 %", en: "Stabilised vitamin C at 12%", ar: "فيتامين C مثبّت بنسبة 12٪" },
      { fr: "Acide hyaluronique basse masse", en: "Low-weight hyaluronic acid", ar: "حمض هيالورونيك منخفض الوزن" },
      { fr: "Fabriqué en France", en: "Made in France", ar: "صُنع في فرنسا" },
    ],
    position: "50% 45%",
  },
  {
    id: "prisme-nude",
    name: { fr: "Palette Prisme Nude", en: "Prisme Nude Palette", ar: "باليت بريزم نود" },
    cat: "eyes",
    price: 68,
    old: 85,
    img: "images/p-palette.jpg",
    badge: "new",
    rating: 4.9,
    reviews: 308,
    arrival: true,
    desc: {
      fr: "Neuf teintes poudrées, du champagne au cacao profond, dont le fini satiné capte la lumière sans jamais marquer la paupière.",
      en: "Nine powdered shades, from champagne to deep cocoa, whose satin finish catches the light without ever creasing the eyelid.",
      ar: "تسع درجات بودرية، من الشامبانيا إلى الكاكاو العميق، بلمسة ساتان تلتقط الضوء دون أن تُخطّط الجفن.",
    },
    details: [
      { fr: "9 teintes — mats et satinés", en: "9 shades — matte & satin", ar: "9 درجات — مطفية وساتان" },
      { fr: "Pigments micronisés, sans talc", en: "Micronised pigments, talc-free", ar: "أصباغ دقيقة، بدون تلك" },
      { fr: "Miroir intégral & pinceau inclus", en: "Full mirror & brush included", ar: "مرآة كاملة وفرشاة مرفقة" },
      { fr: "Tenue 10 heures", en: "10-hour wear", ar: "ثبات 10 ساعات" },
    ],
    position: "50% 50%",
  },
  {
    id: "eclat-rose",
    name: { fr: "Compact Éclat Rosé", en: "Éclat Rosé Compact", ar: "كومباكت إكلا روزي" },
    cat: "complexion",
    price: 54,
    img: "images/p-compact.jpg",
    rating: 4.7,
    reviews: 176,
    desc: {
      fr: "Une poudre fine, légèrement nacrée, qui réveille le teint d’un seul geste et se fond dans la peau comme un voile de lumière.",
      en: "A fine, faintly pearlised powder that awakens the complexion in one gesture and melts into the skin like a veil of light.",
      ar: "بودرة ناعمة بلؤلؤ خفيف، توقظ إشراقة الوجه بلمسة واحدة وتذوب في البشرة كحجاب من الضوء.",
    },
    details: [
      { fr: "Blush-poudre cuite", en: "Baked powder blush", ar: "بلاش بودرة مخبوزة" },
      { fr: "Sans talc, sans parfum", en: "Talc-free, fragrance-free", ar: "بدون تلك وبدون عطر" },
      { fr: "Recharge disponible", en: "Refill available", ar: "عبوة إعادة التعبئة متوفرة" },
      { fr: "Écrin en laiton brossé", en: "Brushed brass case", ar: "علبة نحاس مصقول" },
    ],
    position: "50% 50%",
  },
  {
    id: "nuit-celeste",
    name: { fr: "Crème Nuit Céleste", en: "Crème Nuit Céleste", ar: "كريم الليل سيليست" },
    cat: "rituals",
    price: 120,
    img: "images/p-cream.jpg",
    badge: "exclusive",
    rating: 4.9,
    reviews: 98,
    desc: {
      fr: "Une crème de nuit onctueuse, matrice de céramides et d’extrait de rose de mai, qui répare la peau pendant que le monde dort.",
      en: "A sumptuous night cream, a matrix of ceramides and May rose extract, that repairs the skin while the world sleeps.",
      ar: "كريم ليلي فاخر، بمركّب من السيراميد وخلاصة ورد أيار، يرمّم البشرة بينما يرقد العالم.",
    },
    details: [
      { fr: "Baume-crème de nuit — 50 ml", en: "Night balm-cream — 50 ml", ar: "بلسم كريم ليلي — 50 مل" },
      { fr: "Céramides 3:1:1, rose de mai", en: "Ceramides 3:1:1, May rose", ar: "سيراميد 3:1:1، ورد أيار" },
      { fr: "Testé sous contrôle dermatologique", en: "Dermatologically tested", ar: "مُختبر تحت إشراف طبي جلدي" },
      { fr: "Pot en verre dépoli rechargeable", en: "Refillable frosted glass jar", ar: "جرة زجاج مصنفر قابلة لإعادة التعبئة" },
    ],
    position: "50% 50%",
  },
  {
    id: "volume-infini",
    name: { fr: "Mascara Volume Infini", en: "Mascara Volume Infini", ar: "ماسكارا فوليوم إنفيني" },
    cat: "eyes",
    price: 38,
    old: 46,
    img: "images/p-mascara.jpg",
    badge: "best",
    rating: 4.6,
    reviews: 265,
    arrival: true,
    desc: {
      fr: "Un cil qui s’étire à l’infini : la brosse sculptante charge chaque cil sans paquet, la formule reste impeccable jusqu’au dernier verre.",
      en: "A lash that stretches forever: the sculpting brush coats every lash without clumping, and the formula stays impeccable until the last glass.",
      ar: "رموش تمتد بلا حدود: الفرشاة النحّاتة تغلّف كل رمش دون تكتّل، والتركيبة تبقى مثالية حتى آخر كأس.",
    },
    details: [
      { fr: "Volume & courbure", en: "Volume & curl", ar: "كثافة وانحناء" },
      { fr: "Résistant à l’eau, démaquillable à l’eau tiède", en: "Water-resistant, removes with warm water", ar: "مقاوم للماء، يُزال بالماء الفاتر" },
      { fr: "Cire de camélia, provitamine B5", en: "Camellia wax, provitamin B5", ar: "شمع الكاميليا، بروفيتامين B5" },
      { fr: "Format 9 ml", en: "9 ml format", ar: "حجم 9 مل" },
    ],
    position: "50% 50%",
  },
  {
    id: "coussin-lumiere",
    name: { fr: "Coussin Satin Lumière", en: "Coussin Satin Lumière", ar: "وسادة ساتان لوميير" },
    cat: "complexion",
    price: 62,
    old: 74,
    img: "images/hero-2.jpg",
    badge: "new",
    rating: 4.8,
    reviews: 121,
    desc: {
      fr: "Un coussin frais, satiné, qui dépose un voile de nacre et d’or sur la peau. À retoucher toute la journée, sans jamais de démarcation.",
      en: "A fresh, satiny cushion that lays a veil of pearl and gold on the skin. To touch up all day long, without a single demarcation line.",
      ar: "وسادة منعشة بلمسة ساتان تضع حجاباً من اللؤلؤ والذهب على البشرة. لتجديد المكياج طوال اليوم دون أي حدود ظاهرة.",
    },
    details: [
      { fr: "Coussin de teint — recharge 15 g", en: "Complexion cushion — 15 g refill", ar: "وسادة تلوين — عبوة 15 غ" },
      { fr: "SPF 30 / PA +++", en: "SPF 30 / PA +++", ar: "SPF 30 / PA +++" },
      { fr: "Nacre et or colloïdal", en: "Pearl and colloidal gold", ar: "لؤلؤ وذهب غروي" },
      { fr: "Disponible en 6 teintes", en: "Available in 6 shades", ar: "متوفر بست درجات" },
    ],
    shades: [
      { name: { fr: "Ivoire", en: "Ivory", ar: "عاجي" }, hex: "#e8cbb0" },
      { name: { fr: "Sable", en: "Sand", ar: "رملي" }, hex: "#d9b391" },
      { name: { fr: "Miel", en: "Honey", ar: "عسلي" }, hex: "#c2926a" },
      { name: { fr: "Ambre", en: "Amber", ar: "عنبري" }, hex: "#a2704c" },
    ],
    position: "72% 50%",
  },
];

export const productById = (id: string) => products.find((p) => p.id === id);

export const heroSlides: { img: string; position: string; tone: "dark" | "light" }[] = [
  { img: "images/hero-1.jpg", position: "52% 16%", tone: "dark" },
  { img: "images/hero-parfum.jpg", position: "78% 40%", tone: "dark" },
  { img: "images/p-perfume.jpg", position: "50% 42%", tone: "dark" },
];

export const categoryPanels: { id: CategoryId | "rituals"; img: string; position: string }[] = [
  { id: "lips", img: "images/p-lipstick.jpg", position: "50% 42%" },
  { id: "eyes", img: "images/p-palette.jpg", position: "50% 50%" },
  { id: "complexion", img: "images/p-compact.jpg", position: "50% 50%" },
  { id: "rituals", img: "images/p-serum.jpg", position: "50% 45%" },
];

export type Post = {
  id: string;
  img: string;
  cat: Localized;
  date: Localized;
  title: Localized;
  excerpt: Localized;
  body: Localized[];
  minutes: number;
};

export const posts: Post[] = [
  {
    id: "rituel-du-soir",
    img: "images/journal-1.jpg",
    cat: { fr: "Rituels", en: "Rituals", ar: "طقوس" },
    date: { fr: "12 novembre 2025", en: "12 November 2025", ar: "١٢ نوفمبر ٢٠٢٥" },
    minutes: 4,
    title: {
      fr: "Le rituel du soir, en cinq gestes",
      en: "The evening ritual, in five gestures",
      ar: "طقس المساء في خمس لمسات",
    },
    excerpt: {
      fr: "Démaquiller, purifier, infuser, nourrir, sceller : notre gestuaire pour une peau reposée au réveil.",
      en: "Cleanse, purify, infuse, nourish, seal: our sequence for skin that wakes up rested.",
      ar: "إزالة المكياج، التنقية، الإشباع، التغذية، الختم: تسلسلنا لبشرة تستيقظ مرتاحة.",
    },
    body: [
      {
        fr: "Le soir, la peau ne se défend plus : elle se répare. C’est le moment où nos actifs pénètrent le plus profondément, à condition de lui laisser le temps. Commencez par une huile démaquillante tiède, massée du bout des doigts pendant une minute entière, puis émulsionnez à l’eau fraîche.",
        en: "In the evening the skin stops defending itself: it repairs. This is when our actives penetrate most deeply — provided you give it time. Begin with a warm cleansing oil, massaged with the fingertips for a full minute, then emulsify with cool water.",
        ar: "في المساء تتوقّف البشرة عن الدفاع عن نفسها: إنها تُرمّم. هذه هي اللحظة التي تنفذ فيها مكوّناتنا إلى أعمق طبقة، بشرط أن نمنحها الوقت. ابدئي بزيت تنظيف دافئ، دلّكيه بأطراف الأصابع دقيقة كاملة، ثم استحلبيه بالماء البارد.",
      },
      {
        fr: "Le sérum Élixir d’Or se pose ensuite en pressions légères, jamais en frottements. Terminez par une noisette de Crème Nuit Céleste, chauffée entre les paumes, et trois respirations lentes. Le rituel n’est pas une étape : c’est une transition.",
        en: "The Élixir d’Or serum then goes on in light presses, never rubbed in. Finish with a hazelnut of Crème Nuit Céleste, warmed between the palms, and three slow breaths. The ritual is not a step: it is a transition.",
        ar: "يُوزّع بعدها سيروم إليكسير دور بضغطات خفيفة، لا بالفرك. اختمي بكمية صغيرة من كريم الليل سيليست، دفّئيها بين راحتيك، وخذي ثلاثة أنفاس هادئة. الطقس ليس خطوة: إنه انتقال.",
      },
    ],
  },
  {
    id: "nude-lumineux",
    img: "images/journal-3.jpg",
    cat: { fr: "Inspirations", en: "Inspirations", ar: "إلهام" },
    date: { fr: "28 octobre 2025", en: "28 October 2025", ar: "٢٨ أكتوبر ٢٠٢٥" },
    minutes: 5,
    title: {
      fr: "L’art du nude lumineux",
      en: "The art of luminous nude",
      ar: "فنّ الإطلالة الطبيعية المشرقة",
    },
    excerpt: {
      fr: "Un teint comme une seconde peau, des lèvres à peine teintées, un regard qui respire : notre lecture du nude.",
      en: "A complexion like a second skin, barely tinted lips, a gaze that breathes: our reading of nude.",
      ar: "بشرة كأنها طبقة ثانية، شفاه بلمسة لون خفيفة، ونظرة تتنفّس: قراءتنا للإطلالة الطبيعية.",
    },
    body: [
      {
        fr: "Le nude n’est pas l’absence de couleur : c’est une couleur qui vous ressemble. Choisissez toujours votre teinte de coussin à la lumière du jour, sur le bas de la joue, et non sur la main. La différence doit être invisible.",
        en: "Nude is not the absence of colour: it is a colour that resembles you. Always choose your cushion shade in daylight, on the lower cheek, never on the hand. The difference should be invisible.",
        ar: "الإطلالة الطبيعية ليست غياب اللون، بل لون يشبهك. اختاري دائماً درجة الوسادة في ضوء النهار، على أسفل الخد، لا على اليد. يجب أن يكون الفرق غير مرئي.",
      },
      {
        fr: "Sur les paupières, trois teintes de la Palette Prisme Nude suffisent : une champagne sur toute la paupière mobile, un bronze sur le creux, un cacao profond en racine de cils. Estompez du doigt, sans chercher la symétrie parfaite.",
        en: "On the eyelids, three shades from the Prisme Nude Palette are enough: champagne over the mobile lid, bronze in the crease, deep cocoa at the lash line. Blend with a fingertip, without chasing perfect symmetry.",
        ar: "على الجفون تكفي ثلاث درجات من باليت بريزم نود: شامبانيا على الجفن المتحرك، برونز في الثنية، وكاكاو عميق عند خط الرموش. ادمجي بأطراف الأصابع، دون البحث عن تناظر مثالي.",
      },
    ],
  },
  {
    id: "coulisses-atelier",
    img: "images/journal-2.jpg",
    cat: { fr: "La Maison", en: "The House", ar: "الدار" },
    date: { fr: "9 octobre 2025", en: "9 October 2025", ar: "٩ أكتوبر ٢٠٢٥" },
    minutes: 6,
    title: {
      fr: "Dans les coulisses de notre atelier",
      en: "Behind the scenes of our atelier",
      ar: "كواليس مشغلنا",
    },
    excerpt: {
      fr: "De la pesée des actifs au poli des laitonnages : trois jours dans l’atelier de la rue de Sévigné.",
      en: "From weighing actives to polishing brass: three days inside the rue de Sévigné atelier.",
      ar: "من وزن المكوّنات إلى تلميع النحاس: ثلاثة أيام داخل مشغل شارع سيفيني.",
    },
    body: [
      {
        fr: "Rue de Sévigné, la journée commence à sept heures par le contrôle des matières premières. Chaque lot d’or colloïdal est photographié, numéroté, consigné. Rien n’entre en production sans l’aval de notre laboratoire.",
        en: "On rue de Sévigné, the day begins at seven with the inspection of raw materials. Every batch of colloidal gold is photographed, numbered, logged. Nothing goes into production without our laboratory’s approval.",
        ar: "في شارع سيفيني يبدأ اليوم في السابعة بفحص المواد الأولية. كل دفعة من الذهب الغروي تُصوَّر وتُرقَّم وتُدوَّن. لا شيء يدخل الإنتاج دون موافقة مختبرنا.",
      },
      {
        fr: "Plus loin, les mélanges sont encore réalisés à la main, par petits volumes. C’est ce qui rend chaque série légèrement unique — et c’est précisément ce que nous aimons. Le luxe, ici, se mesure en temps.",
        en: "Further along, blends are still made by hand, in small volumes. That is what makes each batch slightly unique — and that is exactly what we love. Luxury, here, is measured in time.",
        ar: "إلى الأمام قليلاً، تُنجَز الخلطات يدوياً حتى اليوم، بكميات صغيرة. هذا ما يجعل كل دفعة فريدة قليلاً — وهذا بالضبط ما نحبّه. الفخامة هنا تُقاس بالوقت.",
      },
    ],
  },
];
