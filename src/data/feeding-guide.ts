export type FeedingMeal = {
  label: string;
  description: string;
  image: string;
};

export type FeedingAlert = {
  text: string;
  images: string[];
};

export type FeedingStage = {
  minMonths: number;
  maxMonths: number | null;
  range: string;
  title: string;
  intro: string;
  featuredImage: string;
  milk: string;
  texture: string;
  quantityGuidance?: string[];
  meals: FeedingMeal[];
  foods: string[];
  tips: string[];
};

type FeedingGuideContent = {
  back: string;
  eyebrow: string;
  title: string;
  intro: string;
  babyAge: string;
  noBaby: string;
  addProfile: string;
  agePicker: string;
  current: string;
  mealPlan: string;
  foodsTitle: string;
  tipsTitle: string;
  avoidTitle: string;
  quantityNote: string;
  sourceNote: string;
  heroAlt: string;
  foodAlt: string;
  avoid: FeedingAlert[];
  stages: FeedingStage[];
};

export const FEEDING_GUIDE: Record<"fr" | "ar", FeedingGuideContent> = {
  fr: {
    back: "Retour au tableau de bord",
    eyebrow: "Guide par âge",
    title: "L’alimentation, pas à pas",
    intro: "Des repères doux pour découvrir les aliments et accompagner chaque étape de la croissance.",
    babyAge: "{name} · {age}",
    noBaby: "Ajoutez le profil de bébé pour afficher automatiquement les repères correspondant à son âge.",
    addProfile: "Ajouter le profil",
    agePicker: "Choisir une tranche d’âge",
    current: "Âge de bébé",
    mealPlan: "Une journée en douceur",
    foodsTitle: "À découvrir progressivement",
    tipsTitle: "Les bons repères",
    avoidTitle: "À éviter ou surveiller",
    quantityNote: "Repères approximatifs issus de l’affiche, à adapter avec un professionnel de santé. Les besoins varient selon le bébé ; l’allaitement maternel se poursuit à la demande.",
    sourceNote: "Ces repères sont généraux et ne remplacent pas un avis médical. Les quantités représentées dans les fiches illustrées sont indicatives : adaptez-les avec un professionnel de santé, en particulier en cas de prématurité, d’allergie ou de difficulté alimentaire.",
    heroAlt: "Illustration d’un bébé qui découvre une purée à la cuillère",
    foodAlt: "Illustrations de purées et de repas adaptés aux tout-petits",
    avoid: [
      { text: "Pas de miel avant 12 mois.", images: ["/images/feeding/honey.webp"] },
      {
        text: "Évitez les aliments durs, ronds ou collants pouvant provoquer un étouffement (noix entières, popcorn, raisins entiers).",
        images: ["/images/feeding/popcorn.webp"],
      },
      {
        text: "Évitez les viandes, poissons et œufs crus ou insuffisamment cuits, ainsi que le lait et les fromages au lait cru.",
        images: ["/images/feeding/meat-fish.webp", "/images/feeding/cheese.webp"],
      },
      {
        text: "Limitez le sel et les sucres ajoutés ; pas de boissons sucrées.",
        images: ["/images/feeding/sugary-foods.webp"],
      },
    ],
    stages: [
      {
        minMonths: 0,
        maxMonths: 4,
        range: "0–4 mois",
        title: "Le lait, son seul aliment",
        intro: "De la naissance à 4 mois révolus, le lait maternel ou une préparation pour nourrissons 1er âge (LA1) est le seul aliment.",
        featuredImage: "/images/feeding/milk-bottle.webp",
        milk: "Allaitement à la demande ou préparation pour nourrissons 1er âge (LA1). Ne forcez pas bébé à terminer son biberon.",
        texture: "Pas de diversification avant 4 mois révolus. Le lait reste le seul aliment.",
        quantityGuidance: [
          "1re semaine : environ 6 prises de 20 à 90 ml chacune.",
          "1er mois : environ 6 biberons de 90 à 120 ml chacun.",
          "2e mois : environ 6 biberons de 90 à 120 ml chacun.",
          "3e mois : environ 5 biberons de 150 ml chacun.",
          "4e mois : environ 4 biberons de 180 à 210 ml chacun.",
        ],
        meals: [
          { label: "À la demande", description: "Lait maternel ou préparation pour nourrissons 1er âge (LA1), selon les signes de faim et de satiété.", image: "/images/feeding/milk-bottle.webp" },
        ],
        foods: ["Lait maternel", "Préparation pour nourrissons"],
        tips: [
          "Ne commencez pas la diversification avant 4 mois révolus ; demandez conseil à un professionnel de santé.",
          "N’ajoutez ni céréales ni autre aliment au biberon sans recommandation médicale.",
          "N’utilisez pas de boissons végétales comme substitut au lait infantile.",
        ],
      },
      {
        minMonths: 4,
        maxMonths: 6,
        range: "4–6 mois",
        title: "Le début de la diversification",
        intro: "À partir de 4 mois révolus et avant 6 mois, les premières découvertes peuvent commencer si bébé est prêt et avec l’avis d’un professionnel de santé. Le lait reste essentiel.",
        featuredImage: "/images/feeding/puree-smooth.webp",
        milk: "Lait maternel ou préparation pour nourrissons 1er âge (LA1). L’affiche indique environ 800 ml par jour à titre de repère, sans en faire un objectif à imposer.",
        texture: "Commencez par quelques cuillères de purée lisse. Augmentez progressivement, selon l’envie et les capacités de bébé.",
        quantityGuidance: [
          "Lait : environ 800 ml par jour, à adapter à l’appétit de bébé.",
          "Légumes et fruits : quelques cuillères au début ; l’affiche indique jusqu’à 200 g, sans obligation d’atteindre cette quantité.",
          "Viande, poisson ou œuf bien cuit : environ 10 g.",
          "Matière grasse : environ 1 cuillère à café dans la purée.",
        ],
        meals: [
          { label: "Matin", description: "Lait maternel ou LA1.", image: "/images/feeding/milk-bottle.webp" },
          { label: "Midi", description: "Quelques cuillères de purée lisse de légumes, avec féculents bien cuits ; une petite portion de protéine bien cuite et mixée peut être proposée.", image: "/images/feeding/puree-smooth.webp" },
          { label: "Goûter", description: "Fruit cuit ou mûr mixé, éventuellement mélangé à un peu de lait ; selon l’appétit et le démarrage de la diversification.", image: "/images/feeding/fruit-milk.webp" },
          { label: "Soir", description: "Lait maternel ou LA1 ; des céréales infantiles à la cuillère peuvent être proposées selon l’avis du professionnel de santé.", image: "/images/feeding/cereal-milk.webp" },
        ],
        foods: ["Légumes bien cuits et mixés", "Féculents bien cuits", "Fruits mixés", "Petite quantité de viande, poisson ou œuf bien cuit", "Un peu d’eau peut être proposée au repas"],
        tips: [
          "Commencez par quelques cuillères et une texture lisse ; ne forcez jamais bébé.",
          "Introduisez les aliments progressivement et proposez le gluten entre 4 et 12 mois.",
          "Le lait reste une part importante de l’alimentation ; suivez les signes de faim et de satiété.",
          "Évitez le miel avant 1 an, les aliments crus ou peu cuits, le sel et les sucres ajoutés.",
        ],
      },
      {
        minMonths: 6,
        maxMonths: 9,
        range: "6–8 mois",
        title: "De premières découvertes",
        intro: "Quand bébé montre qu’il est prêt, proposez de petites découvertes variées, sans pression, en complément du lait.",
        featuredImage: "/images/feeding/puree-smooth.webp",
        milk: "Le lait maternel ou la préparation pour nourrissons reste important. Le lait suit l’appétit de bébé.",
        texture: "Commencez par une texture lisse ou écrasée, puis épaississez progressivement. Bébé doit être bien installé et surveillé.",
        quantityGuidance: [
          "Lait : environ 500 à 800 ml par jour.",
          "Légumes : environ 200 à 400 g par jour.",
          "Fruits : environ 200 à 400 g par jour.",
          "Viande, poisson ou œuf bien cuit : environ 10 g.",
          "Féculents : environ la moitié de la portion de légumes.",
          "Matière grasse : environ 1 cuillère à café.",
        ],
        meals: [
          { label: "Matin", description: "Lait ; une céréale infantile peut être proposée à la cuillère.", image: "/images/feeding/cereal-milk.webp" },
          { label: "Midi", description: "Légumes et féculents bien cuits, avec une petite portion de protéine adaptée.", image: "/images/feeding/meal-plate.webp" },
          { label: "Goûter", description: "Fruit mûr écrasé ou compote sans sucre ajouté, avec du lait si bébé en a envie.", image: "/images/feeding/fruit-milk.webp" },
          { label: "Soir", description: "Lait ; une découverte de légumes ou féculents selon l’appétit et le rythme familial.", image: "/images/feeding/veggie-milk.webp" },
        ],
        foods: ["Légumes bien cuits", "Fruits mûrs", "Féculents", "Œuf, viande ou poisson bien cuits", "Un peu d’eau au gobelet avec le repas"],
        tips: [
          "Augmentez les textures petit à petit et laissez bébé manger à son rythme.",
          "Proposez régulièrement des aliments riches en fer, adaptés à son âge.",
          "Introduisez progressivement les allergènes courants, dont le gluten ; demandez conseil en cas d’allergie ou d’eczéma sévère.",
          "Une petite quantité suffit au début ; le lait reste une source importante d’énergie.",
        ],
      },
      {
        minMonths: 9,
        maxMonths: 12,
        range: "9–11 mois",
        title: "Plus de textures et d’autonomie",
        intro: "Bébé découvre davantage de goûts et peut progressivement participer au repas avec des morceaux très tendres.",
        featuredImage: "/images/feeding/veg-starch.webp",
        milk: "Continuez le lait maternel ou la préparation pour nourrissons, en fonction de son appétit.",
        texture: "Passez progressivement aux aliments écrasés et aux petits morceaux fondants, toujours sous surveillance.",
        quantityGuidance: [
          "Lait : environ 500 à 800 ml par jour.",
          "Légumes : environ 250 à 450 g par jour.",
          "Fruits : environ 250 à 450 g par jour.",
          "Viande, poisson ou œuf bien cuit : environ 15 à 20 g.",
          "Matière grasse : environ 1 cuillère à café.",
        ],
        meals: [
          { label: "Matin", description: "Lait, avec des céréales infantiles si elles font partie de ses habitudes.", image: "/images/feeding/cereal-milk.webp" },
          { label: "Midi", description: "Légumes, féculents et protéine bien cuite ; un fruit peut compléter le repas.", image: "/images/feeding/balanced-plate-fruit.webp" },
          { label: "Goûter", description: "Fruit tendre, avec du lait ou un yaourt nature pasteurisé.", image: "/images/feeding/fruit-yogurt.webp" },
          { label: "Soir", description: "Légumes et féculents fondants, puis lait selon son appétit.", image: "/images/feeding/milk-veg-starch.webp" },
        ],
        foods: ["Légumes et fruits variés", "Féculents", "Protéines bien cuites", "Matière grasse adaptée en petite quantité", "Eau au gobelet"],
        tips: [
          "Encouragez l’autonomie avec des aliments tendres et une posture assise.",
          "Variez les aliments et les couleurs, sans ajouter de sel ni de sucre.",
          "Continuez à proposer les allergènes déjà tolérés.",
          "Ne laissez jamais bébé manger sans surveillance.",
        ],
      },
      {
        minMonths: 12,
        maxMonths: 24,
        range: "12–23 mois",
        title: "Les repas en famille s’installent",
        intro: "Bébé peut partager de plus en plus le repas familial, avec des aliments adaptés et des textures sûres.",
        featuredImage: "/images/feeding/veg-starch-fat-fruit-yogurt.webp",
        milk: "La poursuite de l’allaitement est possible. Pour les autres laits, suivez les recommandations locales et l’avis du pédiatre.",
        texture: "Proposez des aliments tendres en petits morceaux, puis adaptez progressivement à ses capacités de mastication.",
        quantityGuidance: [
          "Lait de croissance : au moins 250 ml par jour.",
          "Protéines (viande, poisson ou œuf) : environ 20 g.",
          "Matière grasse : environ 2 cuillères à café.",
        ],
        meals: [
          { label: "Matin", description: "Lait adapté à son âge, fruit et céréales ou pain peu salé.", image: "/images/feeding/balanced-breakfast.webp" },
          { label: "Midi", description: "Repas familial adapté : légumes, féculents et protéine bien cuite.", image: "/images/feeding/animal-protein-meal.webp" },
          { label: "Goûter", description: "Fruit frais tendre et yaourt nature pasteurisé, selon son appétit.", image: "/images/feeding/fruit-yogurt.webp" },
          { label: "Soir", description: "Un repas simple et varié, sans le forcer à finir son assiette.", image: "/images/feeding/veg-starch-fat-fruit-yogurt.webp" },
        ],
        foods: ["Repas familiaux peu salés", "Fruits et légumes variés", "Féculents", "Protéines bien cuites", "Eau"],
        tips: [
          "Gardez des horaires réguliers et suivez les signes de faim et de satiété.",
          "Proposez de l’eau et évitez les boissons sucrées.",
          "Continuez à proposer des aliments variés, même après un premier refus.",
        ],
      },
      {
        minMonths: 24,
        maxMonths: 36,
        range: "24–35 mois",
        title: "Une alimentation variée au quotidien",
        intro: "Les repas familiaux prennent leur place : variété, plaisir et portions adaptées à l’appétit de l’enfant.",
        featuredImage: "/images/feeding/fish-meal.webp",
        milk: "Choisissez les produits laitiers selon les recommandations de votre professionnel de santé.",
        texture: "Adaptez la taille des morceaux aux capacités de mastication et restez présent pendant les repas.",
        quantityGuidance: [
          "Lait : environ 250 ml par jour.",
          "Légumes : environ 250 à 450 g par jour.",
          "Fruits : environ 250 à 450 g par jour.",
          "Protéines (viande, poisson ou œuf) : environ 30 g.",
          "Matière grasse : environ 2 cuillères à café.",
        ],
        meals: [
          { label: "Matin", description: "Fruit, produit laitier et céréales ou pain peu sucré.", image: "/images/feeding/balanced-breakfast.webp" },
          { label: "Midi", description: "Légumes, féculents et protéine bien cuite, en portions adaptées.", image: "/images/feeding/fish-meal.webp" },
          { label: "Goûter", description: "Fruit et produit laitier nature, si l’enfant a faim.", image: "/images/feeding/fruit-yogurt.webp" },
          { label: "Soir", description: "Repas varié avec légumes et féculents ; eau à volonté.", image: "/images/feeding/veg-starch.webp" },
        ],
        foods: ["Fruits et légumes", "Céréales et féculents", "Légumineuses", "Produits laitiers pasteurisés", "Eau"],
        tips: [
          "Montrez l’exemple en partageant des repas variés.",
          "Laissez l’enfant explorer et manger seul selon ses capacités.",
          "Évitez de récompenser ou punir avec la nourriture.",
        ],
      },
      {
        minMonths: 36,
        maxMonths: null,
        range: "3 ans et plus",
        title: "Grandir avec de bonnes habitudes",
        intro: "Continuez à proposer des repas variés et conviviaux, en respectant l’appétit et le rythme de l’enfant.",
        featuredImage: "/images/feeding/meat-meal.webp",
        milk: "L’eau est la boisson à privilégier ; choisissez les produits laitiers selon les besoins de l’enfant.",
        texture: "Restez attentif aux aliments à risque d’étouffement et adaptez-les à l’âge et à la mastication.",
        quantityGuidance: [
          "Lait : environ 250 ml ou un équivalent par jour.",
          "Fruits et légumes : au moins 5 portions par jour.",
        ],
        meals: [
          { label: "Matin", description: "Fruit, produit laitier et céréales peu sucrées.", image: "/images/feeding/balanced-breakfast.webp" },
          { label: "Midi", description: "Repas familial varié avec légumes, féculents et protéine.", image: "/images/feeding/meat-meal.webp" },
          { label: "Goûter", description: "Un fruit et un aliment simple, selon la faim.", image: "/images/feeding/fruit-biscuit.webp" },
          { label: "Soir", description: "Repas léger et varié, à partager en famille.", image: "/images/feeding/veg-starch.webp" },
        ],
        foods: ["Fruits et légumes de saison", "Féculents variés", "Légumineuses", "Produits laitiers", "Eau"],
        tips: [
          "Proposez les nouveaux aliments sans pression et à plusieurs reprises.",
          "Gardez l’eau comme boisson principale.",
          "Privilégiez des repas calmes, sans écran si possible.",
        ],
      },
    ],
  },
  ar: {
    back: "العودة إلى لوحة المتابعة",
    eyebrow: "دليل حسب العمر",
    title: "تغذية طفلك خطوة بخطوة",
    intro: "إرشادات بسيطة لاكتشاف الأطعمة ومرافقة كل مرحلة من مراحل نمو طفلك.",
    babyAge: "{name} · {age}",
    noBaby: "أضيفي ملف طفلك لعرض الإرشادات المناسبة لعمره تلقائيًا.",
    addProfile: "إضافة الملف",
    agePicker: "اختاري الفئة العمرية",
    current: "عمر طفلك",
    mealPlan: "يوم غذائي متوازن",
    foodsTitle: "أطعمة تُقدَّم تدريجيًا",
    tipsTitle: "إرشادات مفيدة",
    avoidTitle: "أطعمة ينبغي تجنبها أو الانتباه لها",
    quantityNote: "هذه كميات تقريبية واردة في الملصق، ويجب تعديلها بالتشاور مع مختص صحي. تختلف الاحتياجات من طفل لآخر؛ وتستمر الرضاعة الطبيعية حسب الطلب.",
    sourceNote: "هذه إرشادات عامة ولا تغني عن استشارة مختص صحي. الكميات المذكورة في الصور تقريبية؛ عدّليها مع المختص، خصوصًا عند الولادة المبكرة أو الحساسية أو صعوبات التغذية.",
    heroAlt: "رسم توضيحي لطفل يتذوق الطعام بالملعقة",
    foodAlt: "رسوم لأطباق مهروسة ووجبات مناسبة للأطفال الصغار",
    avoid: [
      { text: "يُمنع العسل قبل إتمام 12 شهرًا.", images: ["/images/feeding/honey.webp"] },
      {
        text: "تجنبي الأطعمة القاسية أو الدائرية أو اللزجة التي قد تسبب الاختناق، مثل المكسرات الكاملة والفشار والعنب الكامل.",
        images: ["/images/feeding/popcorn.webp"],
      },
      {
        text: "تجنبي اللحوم والأسماك والبيض النيئة أو غير المطهوة جيدًا، وكذلك الحليب والأجبان المصنوعة من حليب نيء.",
        images: ["/images/feeding/meat-fish.webp", "/images/feeding/cheese.webp"],
      },
      {
        text: "قللي الملح والسكر المضاف، وتجنبي المشروبات المحلاة.",
        images: ["/images/feeding/sugary-foods.webp"],
      },
    ],
    stages: [
      {
        minMonths: 0,
        maxMonths: 4,
        range: "من 0 إلى 4 أشهر",
        title: "الحليب هو الغذاء الوحيد",
        intro: "من الولادة وحتى إتمام 4 أشهر، يكون حليب الأم أو حليب الرضع من المرحلة الأولى (LA1) الغذاء الوحيد.",
        featuredImage: "/images/feeding/milk-bottle.webp",
        milk: "رضاعة طبيعية حسب الطلب أو حليب الرضع من المرحلة الأولى (LA1). لا تجبري الطفل على إنهاء الرضعة.",
        texture: "لا تبدئي التنويع الغذائي قبل إتمام 4 أشهر. يبقى الحليب الغذاء الوحيد.",
        quantityGuidance: [
          "الأسبوع الأول: نحو 6 رضعات، من 20 إلى 90 مل للرضعة.",
          "الشهر الأول: نحو 6 رضعات، من 90 إلى 120 مل للرضعة.",
          "الشهر الثاني: نحو 6 رضعات، من 90 إلى 120 مل للرضعة.",
          "الشهر الثالث: نحو 5 رضعات، 150 مل للرضعة.",
          "الشهر الرابع: نحو 4 رضعات، من 180 إلى 210 مل للرضعة.",
        ],
        meals: [
          { label: "حسب الطلب", description: "حليب الأم أو حليب الرضع من المرحلة الأولى (LA1)، وفق علامات الجوع والشبع.", image: "/images/feeding/milk-bottle.webp" },
        ],
        foods: ["حليب الأم", "حليب الرضع"],
        tips: [
          "لا تبدئي التنويع الغذائي قبل إتمام 4 أشهر؛ استشيري مختصًا صحيًا.",
          "لا تضيفي الحبوب أو أي طعام إلى الرضّاعة دون توصية طبية.",
          "لا تستخدمي المشروبات النباتية بدلًا من حليب الرضع.",
        ],
      },
      {
        minMonths: 4,
        maxMonths: 6,
        range: "من 4 إلى 6 أشهر",
        title: "بداية التنويع الغذائي",
        intro: "يمكن بدء اكتشاف الأطعمة بعد إتمام 4 أشهر وقبل 6 أشهر إذا كان الطفل مستعدًا وبعد استشارة مختص صحي. يظل الحليب أساسيًا.",
        featuredImage: "/images/feeding/puree-smooth.webp",
        milk: "حليب الأم أو حليب الرضع من المرحلة الأولى (LA1). يشير الملصق إلى نحو 800 مل يوميًا كمرجع تقريبي، وليس كمية يجب فرضها.",
        texture: "ابدئي ببضع ملاعق من طعام مهروس ناعم، وزيدي الكمية تدريجيًا حسب رغبة الطفل وقدرته.",
        quantityGuidance: [
          "الحليب: نحو 800 مل يوميًا، مع مراعاة شهية الطفل.",
          "الخضار والفاكهة: بضع ملاعق في البداية؛ ويذكر الملصق حتى 200 غ دون إلزام الطفل بإنهائها.",
          "لحم أو سمك أو بيض مطهو جيدًا: نحو 10 غ.",
          "الدهون: نحو ملعقة صغيرة تضاف إلى المهروس.",
        ],
        meals: [
          { label: "الصباح", description: "حليب الأم أو LA1.", image: "/images/feeding/milk-bottle.webp" },
          { label: "الغداء", description: "بضع ملاعق من خضار مهروسة ناعمة مع نشويات مطهوة جيدًا؛ ويمكن تقديم كمية صغيرة من بروتين مطهو جيدًا ومهروس.", image: "/images/feeding/puree-smooth.webp" },
          { label: "وجبة خفيفة", description: "فاكهة مطهوة أو ناضجة ومهروسة، ويمكن خلطها بقليل من الحليب، حسب الشهية وبداية التنويع.", image: "/images/feeding/fruit-milk.webp" },
          { label: "المساء", description: "حليب الأم أو LA1؛ ويمكن تقديم حبوب الرضع بالملعقة وفق نصيحة مختص صحي.", image: "/images/feeding/cereal-milk.webp" },
        ],
        foods: ["خضار مطهوة ومهروسة جيدًا", "نشويات مطهوة جيدًا", "فاكهة مهروسة", "كمية صغيرة من اللحم أو السمك أو البيض المطهو جيدًا", "يمكن تقديم قليل من الماء مع الوجبة"],
        tips: [
          "ابدئي ببضع ملاعق وقوام ناعم، ولا تجبري الطفل على الأكل.",
          "قدمي الأطعمة تدريجيًا، ويمكن إدخال الغلوتين بين عمر 4 و12 شهرًا.",
          "يبقى الحليب جزءًا مهمًا من الغذاء؛ راقبي علامات الجوع والشبع.",
          "تجنبي العسل قبل عمر سنة، والأطعمة النيئة أو غير المطهوة جيدًا، والملح والسكر المضاف.",
        ],
      },
      {
        minMonths: 6,
        maxMonths: 9,
        range: "من 6 إلى 8 أشهر",
        title: "بدايات اكتشاف الطعام",
        intro: "عندما يُظهر الطفل استعداده، قدمي له كميات صغيرة ومتنوعة دون ضغط، إلى جانب الحليب.",
        featuredImage: "/images/feeding/puree-smooth.webp",
        milk: "يبقى حليب الأم أو حليب الرضع مهمًا. قدميه وفق شهية الطفل.",
        texture: "ابدئي بقوام ناعم أو مهروس، ثم زيدي السماكة تدريجيًا. اجلسي الطفل جيدًا وراقبيه.",
        quantityGuidance: [
          "الحليب: نحو 500 إلى 800 مل يوميًا.",
          "الخضار: نحو 200 إلى 400 غ يوميًا.",
          "الفاكهة: نحو 200 إلى 400 غ يوميًا.",
          "لحم أو سمك أو بيض مطهو جيدًا: نحو 10 غ.",
          "النشويات: نحو نصف كمية الخضار.",
          "الدهون: نحو ملعقة صغيرة.",
        ],
        meals: [
          { label: "الصباح", description: "الحليب؛ ويمكن تقديم حبوب الرضع بالملعقة.", image: "/images/feeding/cereal-milk.webp" },
          { label: "الغداء", description: "خضار ونشويات مطهوة جيدًا مع كمية صغيرة من البروتين المناسب.", image: "/images/feeding/meal-plate.webp" },
          { label: "وجبة خفيفة", description: "فاكهة ناضجة مهروسة أو كومبوت دون سكر مضاف، مع الحليب إذا رغب.", image: "/images/feeding/fruit-milk.webp" },
          { label: "المساء", description: "الحليب؛ ويمكن تقديم الخضار أو النشويات حسب الشهية.", image: "/images/feeding/veggie-milk.webp" },
        ],
        foods: ["خضار مطهوة جيدًا", "فاكهة ناضجة", "نشويات", "بيض أو لحم أو سمك مطهو جيدًا", "قليل من الماء بالكوب مع الوجبة"],
        tips: [
          "غيّري القوام تدريجيًا ودعي الطفل يأكل على مهل.",
          "قدمي بانتظام أطعمة غنية بالحديد ومناسبة لعمره.",
          "قدمي مسببات الحساسية الشائعة تدريجيًا، ومنها الغلوتين؛ استشيري الطبيب عند وجود حساسية أو إكزيما شديدة.",
          "تكفي كمية صغيرة في البداية؛ يظل الحليب مصدرًا مهمًا للطاقة.",
        ],
      },
      {
        minMonths: 9,
        maxMonths: 12,
        range: "من 9 إلى 11 شهرًا",
        title: "قوامات أكثر واستقلالية",
        intro: "يكتشف الطفل نكهات أكثر، ويمكنه تدريجيًا تناول قطع طرية جدًا.",
        featuredImage: "/images/feeding/veg-starch.webp",
        milk: "واصلي تقديم حليب الأم أو حليب الرضع حسب شهية الطفل.",
        texture: "انتقلي تدريجيًا إلى الطعام المهروس والقطع الصغيرة الطرية، مع المراقبة الدائمة.",
        quantityGuidance: [
          "الحليب: نحو 500 إلى 800 مل يوميًا.",
          "الخضار: نحو 250 إلى 450 غ يوميًا.",
          "الفاكهة: نحو 250 إلى 450 غ يوميًا.",
          "لحم أو سمك أو بيض مطهو جيدًا: نحو 15 إلى 20 غ.",
          "الدهون: نحو ملعقة صغيرة.",
        ],
        meals: [
          { label: "الصباح", description: "الحليب، مع حبوب الرضع إذا كانت ضمن عاداته.", image: "/images/feeding/cereal-milk.webp" },
          { label: "الغداء", description: "خضار ونشويات وبروتين مطهو جيدًا؛ ويمكن إضافة الفاكهة.", image: "/images/feeding/balanced-plate-fruit.webp" },
          { label: "وجبة خفيفة", description: "فاكهة طرية مع الحليب أو لبن طبيعي مبستر.", image: "/images/feeding/fruit-yogurt.webp" },
          { label: "المساء", description: "خضار ونشويات طرية، ثم الحليب حسب الشهية.", image: "/images/feeding/milk-veg-starch.webp" },
        ],
        foods: ["خضار وفواكه متنوعة", "نشويات", "بروتين مطهو جيدًا", "قليل من الدهون المناسبة", "الماء بالكوب"],
        tips: [
          "شجعي الطفل على الأكل بنفسه مع الجلوس بوضعية مناسبة.",
          "نوّعي الأطعمة والألوان دون إضافة الملح أو السكر.",
          "واصلي تقديم الأطعمة المسببة للحساسية التي تقبّلها الطفل.",
          "لا تتركي الطفل يأكل وحده دون مراقبة.",
        ],
      },
      {
        minMonths: 12,
        maxMonths: 24,
        range: "من 12 إلى 23 شهرًا",
        title: "وجبات عائلية مناسبة",
        intro: "يمكن للطفل مشاركة الأسرة المزيد من الوجبات بعد تكييف الأطعمة والقوام.",
        featuredImage: "/images/feeding/veg-starch-fat-fruit-yogurt.webp",
        milk: "يمكن مواصلة الرضاعة الطبيعية. اتبعي الإرشادات المحلية ونصيحة طبيب الأطفال بشأن أنواع الحليب الأخرى.",
        texture: "قدمي قطعًا طرية صغيرة، ثم طوري القوام حسب قدرة الطفل على المضغ.",
        quantityGuidance: [
          "حليب النمو: 250 مل على الأقل يوميًا.",
          "البروتين (لحم أو سمك أو بيض): نحو 20 غ.",
          "الدهون: نحو ملعقتين صغيرتين.",
        ],
        meals: [
          { label: "الصباح", description: "حليب مناسب للعمر مع الفاكهة والحبوب أو خبز قليل الملح.", image: "/images/feeding/balanced-breakfast.webp" },
          { label: "الغداء", description: "وجبة عائلية مناسبة: خضار ونشويات وبروتين مطهو جيدًا.", image: "/images/feeding/animal-protein-meal.webp" },
          { label: "وجبة خفيفة", description: "فاكهة طرية ولبن طبيعي مبستر، حسب الشهية.", image: "/images/feeding/fruit-yogurt.webp" },
          { label: "المساء", description: "وجبة بسيطة ومتنوعة، دون إجبار الطفل على إنهاء الطبق.", image: "/images/feeding/veg-starch-fat-fruit-yogurt.webp" },
        ],
        foods: ["وجبات عائلية قليلة الملح", "خضار وفواكه متنوعة", "نشويات", "بروتين مطهو جيدًا", "الماء"],
        tips: [
          "حافظي على مواعيد منتظمة وراقبي علامات الجوع والشبع.",
          "قدمي الماء وتجنبي المشروبات المحلاة.",
          "واصلي تقديم أطعمة متنوعة حتى بعد رفضها أول مرة.",
        ],
      },
      {
        minMonths: 24,
        maxMonths: 36,
        range: "من 24 إلى 35 شهرًا",
        title: "تنوع غذائي كل يوم",
        intro: "تصبح الوجبات العائلية جزءًا من الروتين، مع التنويع واحترام شهية الطفل.",
        featuredImage: "/images/feeding/fish-meal.webp",
        milk: "اختاري منتجات الألبان وفق احتياجات الطفل ونصيحة مختص الصحة.",
        texture: "عدّلي حجم القطع حسب قدرة الطفل على المضغ وراقبيه أثناء الطعام.",
        quantityGuidance: [
          "الحليب: نحو 250 مل يوميًا.",
          "الخضار: نحو 250 إلى 450 غ يوميًا.",
          "الفاكهة: نحو 250 إلى 450 غ يوميًا.",
          "البروتين (لحم أو سمك أو بيض): نحو 30 غ.",
          "الدهون: نحو ملعقتين صغيرتين.",
        ],
        meals: [
          { label: "الصباح", description: "فاكهة ومنتج ألبان وحبوب أو خبز قليل السكر.", image: "/images/feeding/balanced-breakfast.webp" },
          { label: "الغداء", description: "خضار ونشويات وبروتين مطهو جيدًا بكميات مناسبة.", image: "/images/feeding/fish-meal.webp" },
          { label: "وجبة خفيفة", description: "فاكهة ومنتج ألبان طبيعي إذا شعر الطفل بالجوع.", image: "/images/feeding/fruit-yogurt.webp" },
          { label: "المساء", description: "وجبة متنوعة مع الخضار والنشويات والماء.", image: "/images/feeding/veg-starch.webp" },
        ],
        foods: ["خضار وفواكه", "حبوب ونشويات متنوعة", "بقوليات", "منتجات ألبان مبسترة", "الماء"],
        tips: [
          "كوني قدوة بتناول وجبات متنوعة مع طفلك.",
          "دعي الطفل يستكشف الطعام ويأكل بنفسه حسب قدرته.",
          "تجنبي استخدام الطعام للمكافأة أو العقاب.",
        ],
      },
      {
        minMonths: 36,
        maxMonths: null,
        range: "3 سنوات فأكثر",
        title: "عادات غذائية صحية",
        intro: "واصلي تقديم وجبات متنوعة وممتعة مع احترام شهية الطفل وإيقاعه.",
        featuredImage: "/images/feeding/meat-meal.webp",
        milk: "الماء هو المشروب المفضل؛ اختاري منتجات الألبان وفق احتياجات الطفل.",
        texture: "انتبهي للأطعمة التي قد تسبب الاختناق وعدّليها حسب العمر والقدرة على المضغ.",
        quantityGuidance: [
          "الحليب: نحو 250 مل أو ما يعادله يوميًا.",
          "الفواكه والخضار: 5 حصص على الأقل يوميًا.",
        ],
        meals: [
          { label: "الصباح", description: "فاكهة ومنتج ألبان وحبوب قليلة السكر.", image: "/images/feeding/balanced-breakfast.webp" },
          { label: "الغداء", description: "وجبة عائلية متنوعة مع الخضار والنشويات والبروتين.", image: "/images/feeding/meat-meal.webp" },
          { label: "وجبة خفيفة", description: "فاكهة وطعام بسيط عند الشعور بالجوع.", image: "/images/feeding/fruit-biscuit.webp" },
          { label: "المساء", description: "وجبة خفيفة ومتنوعة مع الأسرة.", image: "/images/feeding/veg-starch.webp" },
        ],
        foods: ["فواكه وخضار موسمية", "نشويات متنوعة", "بقوليات", "منتجات ألبان", "الماء"],
        tips: [
          "قدمي الأطعمة الجديدة دون ضغط وكرري عرضها في أوقات مختلفة.",
          "اجعلي الماء المشروب الأساسي.",
          "احرصي على وجبات هادئة بعيدًا عن الشاشات قدر الإمكان.",
        ],
      },
    ],
  },
};

export function getFeedingStageIndex(ageMonths: number | null) {
  if (ageMonths === null) return 0;
  const index = FEEDING_GUIDE.fr.stages.findIndex(
    (stage) => ageMonths >= stage.minMonths && (stage.maxMonths === null || ageMonths < stage.maxMonths),
  );
  return index === -1 ? FEEDING_GUIDE.fr.stages.length - 1 : index;
}
