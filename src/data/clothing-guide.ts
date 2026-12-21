export type ClothingGuideCopy = {
  eyebrow: string;
  title: string;
  intro: string;
  illustrationAlt: string;
  seasonTitle: string;
  seasonDescription: string;
  chooseSeason: string;
  seasons: {
    key: "warm" | "cool";
    label: string;
    recommendation: string;
  }[];
  clothesTitle: string;
  clothes: { label: string; note: string; image: string }[];
  accessoriesTitle: string;
  accessories: { label: string; note: string; image: string }[];
  remindersTitle: string;
  reminders: string[];
  stepsTitle: string;
  stepsIntro: string;
  stepLabel: string;
  steps: string[];
  previous: string;
  next: string;
  finish: string;
  completed: string;
  restart: string;
  sourceNote: string;
};

export const CLOTHING_GUIDE: Record<"fr" | "ar", ClothingGuideCopy> = {
  fr: {
    eyebrow: "Guide pratique · 9 étapes",
    title: "Habiller bébé en douceur",
    intro: "Choisissez une tenue adaptée à la saison, puis suivez les gestes un à un.",
    illustrationAlt: "Illustration d’un bébé entouré de vêtements, d’un bonnet et de chaussons",
    seasonTitle: "Adapter la tenue à la saison",
    seasonDescription: "Choisissez la météo du jour pour afficher le repère correspondant.",
    chooseSeason: "Choisissez une saison pour voir le repère de tenue.",
    seasons: [
      {
        key: "warm",
        label: "Temps chaud",
        recommendation: "Un body à manches courtes et un pyjama léger avec pieds sont proposés pour les journées chaudes.",
      },
      {
        key: "cool",
        label: "Temps frais",
        recommendation: "Un body à manches longues et un pyjama en velours avec pieds sont proposés quand il fait frais.",
      },
    ],
    clothesTitle: "Les vêtements de base",
    clothes: [
      { label: "Body à manches longues", note: "À choisir selon la saison et la température.", image: "/images/clothing/base-long-sleeve.png" },
      { label: "Body à manches courtes", note: "Une option pour les journées plus chaudes.", image: "/images/clothing/base-short-sleeve.png" },
      { label: "Pyjama avec pieds", note: "Léger en été, en velours en hiver.", image: "/images/clothing/pyjama.png" },
      { label: "Collants", note: "À ajouter si la tenue ou la météo le nécessite.", image: "/images/clothing/tights.png" },
      { label: "Grenouillère", note: "Une tenue tout-en-un facile à enfiler.", image: "/images/clothing/one-piece.png" },
    ],
    accessoriesTitle: "Les accessoires utiles",
    accessories: [
      { label: "Chaussettes ou chaussons", note: "Si les pieds ne sont pas couverts.", image: "/images/clothing/socks-shoes.png" },
      { label: "Bonnet ou chapeau", note: "Pour protéger la tête lors des sorties.", image: "/images/clothing/hat.png" },
    ],
    remindersTitle: "Confort et sécurité",
    reminders: [
      "La fiche conseille de protéger la tête du bébé durant ses trois premiers mois contre le froid ou le soleil. Enlevez le bonnet à l’intérieur et pendant le sommeil.",
      "La fiche recommande des chaussettes sous 30 °C : adaptez la tenue au contexte et au confort de bébé, sans trop le couvrir.",
      "Suivez l’ordre indiqué : body → couche → vêtement.",
    ],
    stepsTitle: "Le parcours d’habillage",
    stepsIntro: "Avancez à votre rythme : vous pouvez revenir sur chaque étape.",
    stepLabel: "Étape",
    steps: [
      "Préparez deux bodies et emboîtez leurs manches l’une dans l’autre.",
      "Passez le pouce et l’index dans la manche, du poignet vers l’emmanchure.",
      "Prenez doucement le poignet de bébé entre vos doigts, en protégeant sa main.",
      "Vérifiez que ses doigts sont repliés et qu’aucun ne reste accroché au tissu.",
      "Guidez la main vers l’extérieur, puis tirez doucement le body jusqu’à l’épaule.",
      "Répétez le même geste pour l’autre manche.",
      "Mettez la couche, puis le body.",
      "Fermez les boutons du body et enfilez le pyjama avec pieds ou la grenouillère.",
      "Si ses pieds ne sont pas couverts, ajoutez des chaussettes.",
    ],
    previous: "Précédent",
    next: "Suivant",
    finish: "Terminer le parcours",
    completed: "Bravo, le parcours est terminé. Vérifiez que bébé est à l’aise et que rien ne serre.",
    restart: "Recommencer",
    sourceNote: "Conseils pratiques adaptés à partir de la fiche mémo fournie. Ils ne remplacent pas l’avis d’un professionnel de santé.",
  },
  ar: {
    eyebrow: "دليل عملي · 9 خطوات",
    title: "ألبسي طفلك برفق",
    intro: "اختاري ملابس تناسب الفصل، ثم اتبعي الخطوات واحدة تلو الأخرى.",
    illustrationAlt: "رسم لطفل تحيط به ملابس وقبعة وحذاء صغير",
    seasonTitle: "اختاري الملابس حسب الفصل",
    seasonDescription: "اختاري طقس اليوم لعرض اقتراح مناسب.",
    chooseSeason: "اختاري الفصل لعرض اقتراح الملابس.",
    seasons: [
      {
        key: "warm",
        label: "طقس دافئ",
        recommendation: "يمكن اختيار لباس داخلي بأكمام قصيرة وبيجامة خفيفة تغطي القدمين في الأيام الدافئة.",
      },
      {
        key: "cool",
        label: "طقس بارد",
        recommendation: "يمكن اختيار لباس داخلي بأكمام طويلة وبيجامة مخملية تغطي القدمين عندما يكون الجو باردًا.",
      },
    ],
    clothesTitle: "الملابس الأساسية",
    clothes: [
      { label: "لباس داخلي بأكمام طويلة", note: "اختاريه حسب الفصل ودرجة الحرارة.", image: "/images/clothing/base-long-sleeve.png" },
      { label: "لباس داخلي بأكمام قصيرة", note: "خيار مناسب للأيام الأكثر دفئًا.", image: "/images/clothing/base-short-sleeve.png" },
      { label: "بيجامة تغطي القدمين", note: "خفيفة في الصيف ومخملية في الشتاء.", image: "/images/clothing/pyjama.png" },
      { label: "جوارب طويلة", note: "أضيفيها إذا احتاجت الملابس أو حالة الطقس.", image: "/images/clothing/tights.png" },
      { label: "لباس كامل", note: "قطعة واحدة سهلة الإلباس.", image: "/images/clothing/one-piece.png" },
    ],
    accessoriesTitle: "إكسسوارات مفيدة",
    accessories: [
      { label: "جوارب أو حذاء صغير", note: "إذا لم تكن القدمان مغطاتين.", image: "/images/clothing/socks-shoes.png" },
      { label: "قبعة أو غطاء للرأس", note: "لحماية الرأس أثناء الخروج.", image: "/images/clothing/hat.png" },
    ],
    remindersTitle: "الراحة والسلامة",
    reminders: [
      "تنصح البطاقة بحماية رأس الطفل خلال الأشهر الثلاثة الأولى من البرد أو الشمس. انزعي القبعة داخل المنزل وأثناء النوم.",
      "توصي البطاقة بالجوارب إذا كانت الحرارة أقل من 30°م؛ اختاري الملابس وفق الطقس وراحة طفلك، وتجنبي المبالغة في تدفئته.",
      "اتبعي الترتيب المذكور: اللباس الداخلي ← الحفاض ← الملابس.",
    ],
    stepsTitle: "خطوات إلباس الطفل",
    stepsIntro: "خذي وقتك؛ يمكنك الرجوع إلى أي خطوة متى شئت.",
    stepLabel: "الخطوة",
    steps: [
      "حضّري قطعتين من اللباس الداخلي وأدخلي كل كم في الآخر.",
      "أدخلي الإبهام والسبابة في الكم من جهة المعصم نحو فتحة الكتف.",
      "أمسكي معصم طفلك برفق بين إصبعيك مع حماية يده.",
      "تأكدي من ثني أصابعه برفق ومن عدم تعلق أي إصبع بالقماش.",
      "وجّهي يده إلى الخارج، ثم اسحبي اللباس برفق حتى الكتف.",
      "كرري الخطوات نفسها للكم الآخر.",
      "ضعي الحفاض، ثم ألبسيه اللباس الداخلي.",
      "أغلقي أزرار اللباس الداخلي، ثم ألبسيه البيجامة التي تغطي القدمين أو اللباس الكامل.",
      "إذا لم تكن القدمان مغطاتين، أضيفي الجوارب.",
    ],
    previous: "السابق",
    next: "التالي",
    finish: "إنهاء الخطوات",
    completed: "أحسنتِ، اكتملت الخطوات. تأكدي من راحة طفلك وأن الملابس غير ضيقة.",
    restart: "إعادة الخطوات",
    sourceNote: "نصائح عملية مستخلصة من البطاقة التذكيرية المرفقة، ولا تغني عن استشارة مختص في الصحة.",
  },
};
