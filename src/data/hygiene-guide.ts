export type HygieneContextKey = "diaper" | "care" | "sitzBath";

export type CareGuideTopic = {
  key: "nose" | "umbilical" | "rash";
  label: string;
  summary: string;
  image: string;
  imageAlt: string;
  definition: string;
  objective: string;
  materials: string[];
  steps: string[];
  stepImages?: (string | null)[];
  reminders: string[];
  medicalNote: string;
};

export type BathGuideStep = {
  title: string;
  text: string;
  image: string;
  imageAlt: string;
};

export type BathGuideCopy = {
  title: string;
  intro: string;
  temperatureLabel: string;
  temperature: string;
  stepsLabel: string;
  safetyTitle: string;
  safetyText: string;
  remindersLabel: string;
  reminders: string[];
  closingLine: string;
  steps: BathGuideStep[];
};

export type DiaperChangeStep = {
  title: string;
  text: string;
  image: string;
  imageAlt: string;
};

export type DiaperChangeMaterial = {
  label: string;
  image: string;
  imageAlt: string;
};

export type DiaperChangeGuideCopy = {
  title: string;
  intro: string;
  materialsTitle: string;
  materials: DiaperChangeMaterial[];
  safetyTitle: string;
  safetyText: string;
  progressLabel: string;
  stepLabel: string;
  stepsTitle: string;
  previous: string;
  next: string;
  restart: string;
  tipsTitle: string;
  tips: string[];
  closingLine: string;
  steps: DiaperChangeStep[];
};

export type HygieneGuideCopy = {
  title: string;
  intro: string;
  navigationLabel: string;
  contexts: {
    key: HygieneContextKey;
    label: string;
    description: string;
  }[];
  diaperGuide: DiaperChangeGuideCopy;
  careTitle: string;
  careIntro: string;
  definitionLabel: string;
  objectiveLabel: string;
  materialsLabel: string;
  stepsLabel: string;
  remindersLabel: string;
  bathGuide: BathGuideCopy;
  topics: CareGuideTopic[];
};

export const HYGIENE_GUIDE: Record<"fr" | "ar", HygieneGuideCopy> = {
  fr: {
    title: "Hygiène de bébé",
    intro: "Des gestes simples pour prendre soin de bébé, à votre rythme et en douceur.",
    navigationLabel: "Les rubriques du module Hygiène",
    contexts: [
      {
        key: "diaper",
        label: "Change",
        description: "Un guide illustré pour changer bébé en douceur et en sécurité.",
      },
      {
        key: "care",
        label: "Soins",
        description: "Le nez, le cordon ombilical et l’érythème fessier.",
      },
      {
        key: "sitzBath",
        label: "Bain de bébé",
        description: "Le bain de bébé, expliqué pas à pas et en toute sécurité.",
      },
    ],
    diaperGuide: {
      title: "Changer la couche, pas à pas",
      intro: "Une routine simple et douce. Prépare tout avant de commencer et garde bébé sous surveillance du début à la fin.",
      materialsTitle: "À préparer à portée de main",
      materials: [
        {
          label: "Une couche propre",
          image: "/images/hygiene/diaper-guide/materials/clean-diaper.jpg",
          imageAlt: "Illustration d’une couche propre",
        },
        {
          label: "Linge doux ou compresse",
          image: "/images/hygiene/diaper-guide/materials/soft-wipes.jpg",
          imageAlt: "Illustration de papier doux sur un rouleau",
        },
        {
          label: "Une serviette propre",
          image: "/images/hygiene/diaper-guide/materials/soft-towel.jpg",
          imageAlt: "Illustration d’une serviette bleue propre",
        },
        {
          label: "Un peu d’eau tiède, si besoin",
          image: "/images/hygiene/diaper-guide/materials/wash-basin.jpg",
          imageAlt: "Illustration d’une petite bassine d’eau",
        },
        {
          label: "Un nettoyant doux, si nécessaire",
          image: "/images/hygiene/diaper-guide/materials/gentle-cleanser.jpg",
          imageAlt: "Illustration d’un flacon de nettoyant doux",
        },
      ],
      safetyTitle: "Sécurité avant tout",
      safetyText: "Installe bébé sur une surface propre et stable. Garde toujours une main sur lui et ne le laisse jamais seul, même quelques secondes. Si tu dois t’éloigner, prends bébé avec toi.",
      progressLabel: "Progression du guide",
      stepLabel: "Étape",
      stepsTitle: "Le change en 8 étapes",
      previous: "Précédente",
      next: "Suivante",
      restart: "Revoir le début",
      tipsTitle: "Les bons gestes",
      tips: [
        "Nettoie de l’avant vers l’arrière, surtout pour une petite fille.",
        "Pour un garçon, nettoie doucement l’extérieur sans forcer le décalottage.",
        "Sèche les plis en tamponnant. Utilise une crème protectrice seulement si elle est conseillée.",
      ],
      closingLine: "Tout préparer à portée de main rend le change plus serein.",
      steps: [
        {
          title: "Prépare le nécessaire",
          text: "Lave-toi les mains. Pose couche propre, linge doux et vêtements à portée de main. Vérifie que le plan de change est stable.",
          image: "/images/hygiene/diaper-guide/steps/step-01.jpg",
          imageAlt: "Bébé installé sur un matelas à langer",
        },
        {
          title: "Installe bébé et ouvre la couche",
          text: "Allonge bébé sur le dos et déshabille seulement le bas du corps. Ouvre les attaches et replie le devant de la couche vers l’intérieur.",
          image: "/images/hygiene/diaper-guide/steps/step-02.jpg",
          imageAlt: "Un parent ouvre la couche de bébé",
        },
        {
          title: "Retire la couche sale",
          text: "Soulève doucement les jambes en soutenant les chevilles, retire la couche sale et replie-la pour garder les salissures à l’intérieur.",
          image: "/images/hygiene/diaper-guide/steps/step-03.jpg",
          imageAlt: "Bébé sur le matelas avec une couche propre à proximité",
        },
        {
          title: "Nettoie en douceur",
          text: "Utilise de l’eau tiède et un linge propre. Nettoie de l’avant vers l’arrière, surtout chez les filles, sans frotter et en prenant soin des plis.",
          image: "/images/hygiene/diaper-guide/steps/step-04.jpg",
          imageAlt: "Un adulte nettoie doucement bébé avec un linge",
        },
        {
          title: "Rince si besoin et sèche",
          text: "Rince si nécessaire puis sèche en tamponnant, y compris dans les plis. Laisse la peau sécher quelques instants si possible.",
          image: "/images/hygiene/diaper-guide/steps/step-05.jpg",
          imageAlt: "Bébé séché doucement avec une serviette",
        },
        {
          title: "Glisse la couche propre",
          text: "Place la couche propre sous le bassin et remonte-la à la bonne hauteur. Si le cordon ombilical n’est pas cicatrisé, garde la bordure à distance selon les consignes reçues.",
          image: "/images/hygiene/diaper-guide/steps/step-06.jpg",
          imageAlt: "Une couche propre est positionnée sous bébé",
        },
        {
          title: "Ferme sans serrer",
          text: "Rabats le devant et ferme les attaches confortablement. Vérifie que la peau n’est pas pincée et que la couche ne serre pas le ventre.",
          image: "/images/hygiene/diaper-guide/steps/step-07.jpg",
          imageAlt: "Un parent ajuste la couche propre de bébé",
        },
        {
          title: "Termine le change",
          text: "Rhabille bébé, jette la couche sale et lave-toi les mains. Ne quitte pas bébé des yeux pendant toute la durée du change.",
          image: "/images/hygiene/diaper-guide/steps/step-08.jpg",
          imageAlt: "Une maman prend son bébé dans ses bras après le change",
        },
      ],
    },
    careTitle: "Les soins du quotidien",
    careIntro: "Choisissez un soin pour consulter son objectif, le matériel utile et les gestes de base.",
    definitionLabel: "À quoi sert ce soin ?",
    objectiveLabel: "L’objectif",
    materialsLabel: "À préparer",
    stepsLabel: "Les gestes, pas à pas",
    remindersLabel: "À retenir",
    bathGuide: {
      title: "Le bain de bébé, tout en douceur",
      intro: "Un moment de soin et de tendresse. Préparez tout à portée de main et gardez toujours une main sur bébé.",
      temperatureLabel: "Température de l’eau",
      temperature: "Visez 37 à 38 °C et vérifiez avec un thermomètre de bain.",
      stepsLabel: "Le bain, étape par étape",
      safetyTitle: "À ne jamais faire pendant le bain",
      safetyText: "Ne laissez jamais bébé seul dans l’eau, même quelques secondes. Gardez-le à portée de main et ne vous éloignez jamais, même si l’eau est peu profonde.",
      remindersLabel: "Avant de commencer",
      reminders: [
        "Réchauffez la pièce et préparez serviette, couche et vêtements propres.",
        "Gardez savon doux et gant de toilette à portée de main.",
        "Remplissez la baignoire avant d’y installer bébé; ne rajoutez pas d’eau chaude pendant le bain.",
      ],
      closingLine: "Un bain court, calme et toujours surveillé.",
      steps: [
        {
          title: "Préparez tout le nécessaire",
          text: "Chauffez la pièce et posez une serviette, un gant doux et des vêtements propres à portée de main.",
          image: "/images/hygiene/bath-prep.png",
          imageAlt: "Serviettes douces et produits de toilette pour bébé",
        },
        {
          title: "Vérifiez la température",
          text: "L’eau doit être tiède, autour de 37 à 38 °C. Vérifiez avec un thermomètre de bain avant d’installer bébé.",
          image: "/images/hygiene/bath-water.png",
          imageAlt: "Baignoire de bébé et thermomètre affichant 37 degrés",
        },
        {
          title: "Tenez bébé en sécurité",
          text: "Soutenez sa tête et sa nuque avec un bras, et gardez toujours une main sur lui. Installez-le doucement.",
          image: "/images/hygiene/bath-hold.png",
          imageAlt: "Un parent tient son bébé dans ses bras pendant le bain",
        },
        {
          title: "Choisissez un produit doux",
          text: "Utilisez peu de produit, sans parfum et conçu pour les bébés. L’eau seule suffit souvent pour le visage.",
          image: "/images/hygiene/bath-products.png",
          imageAlt: "Produit doux et serviettes propres pour le bain de bébé",
        },
        {
          title: "Lavez doucement et brièvement",
          text: "Lavez sans frotter, en terminant par les zones les plus propres. Rincez doucement et gardez bébé au chaud.",
          image: "/images/hygiene/bath-wash.png",
          imageAlt: "Un parent lave doucement les cheveux de son bébé",
        },
        {
          title: "Séchez et habillez bébé",
          text: "Enveloppez-le aussitôt dans une serviette douce. Séchez en tamponnant, surtout les plis, puis habillez-le.",
          image: "/images/hygiene/bath-wrap.png",
          imageAlt: "Bébé enveloppé dans une serviette rose après son bain",
        },
      ],
    },
    topics: [
      {
        key: "nose",
        label: "Nez encombré",
        summary: "Dégager doucement les sécrétions avec du sérum physiologique.",
        image: "/images/hygiene/care-nose.jpg",
        imageAlt: "Un adulte aide doucement un bébé à nettoyer son nez avec du sérum physiologique",
        definition: "Le lavage nasal aide à fluidifier et à évacuer les sécrétions qui gênent la respiration par le nez.",
        objective: "Améliorer le confort respiratoire et aider bébé à téter ou boire plus facilement.",
        materials: [
          "Dosette de sérum physiologique stérile à 0,9 %.",
          "Mouchoir doux ou compresse propre.",
          "Un dispositif adapté à l’âge, uniquement si un professionnel vous l’a conseillé.",
        ],
        steps: [
          "Lavez-vous soigneusement les mains et préparez le matériel.",
          "Installez bébé en sécurité, la tête tournée sur le côté, sans forcer sa position.",
          "Suivez la méthode montrée par votre professionnel : embout à l’entrée de la narine, geste doux et jamais de pression forte.",
          "Essuyez les sécrétions. Répétez de l’autre côté seulement selon le besoin et la méthode conseillée.",
          "Rassurez bébé et nettoyez le dispositif conformément à sa notice.",
        ],
        reminders: [
          "Utilisez uniquement du sérum physiologique stérile à 0,9 % et ne faites jamais pénétrer l’embout profondément.",
          "Arrêtez si bébé semble très gêné; ne forcez pas le geste et demandez conseil si vous avez un doute.",
          "Une difficulté à respirer, des pauses respiratoires ou des lèvres bleutées nécessitent une aide médicale urgente.",
        ],
        medicalNote: "La fiche illustrée montre une seringue. Pour un nourrisson, demandez à un professionnel de vous montrer le dispositif et la pression adaptés; n’improvisez pas de lavage à forte pression.",
      },
      {
        key: "umbilical",
        label: "Cordon ombilical",
        summary: "Garder le moignon propre, sec et surveiller son évolution.",
        image: "/images/hygiene/care-umbilical.jpg",
        imageAlt: "Nettoyage délicat du cordon ombilical avec une compresse",
        definition: "Le soin du cordon consiste à garder le moignon et la peau autour propres et secs jusqu’à sa chute et sa cicatrisation.",
        objective: "Favoriser une cicatrisation normale et repérer rapidement un signe inhabituel.",
        materials: [
          "Mains propres et compresse propre ou stérile.",
          "Eau propre, ou le produit indiqué par la maternité ou le professionnel qui suit bébé.",
          "Une couche propre, positionnée sous le cordon.",
        ],
        steps: [
          "Lavez-vous les mains et installez bébé sur une surface propre et sûre.",
          "Observez le cordon et la peau autour, sans tirer sur le moignon.",
          "Nettoyez délicatement selon les consignes reçues à la maternité ou auprès de votre professionnel.",
          "Séchez soigneusement en tamponnant avec une compresse propre.",
          "Rabattez le haut de la couche sous le cordon afin de le garder à l’air et au sec.",
        ],
        reminders: [
          "N’utilisez un antiseptique que s’il a été prescrit ou explicitement recommandé pour votre bébé.",
          "Ne tirez pas sur le cordon et gardez-le propre et sec.",
          "Demandez rapidement un avis si la rougeur s’étend, s’il y a du pus, une mauvaise odeur persistante, un saignement inhabituel ou si bébé semble malade.",
        ],
        medicalNote: "Les recommandations de soin du cordon peuvent varier. Suivez en priorité celles de la maternité, de la sage-femme ou du pédiatre de votre bébé.",
      },
      {
        key: "rash",
        label: "Érythème fessier",
        summary: "Nettoyer sans frotter, bien sécher et protéger la peau irritée.",
        image: "/images/hygiene/care-diaper-rash.jpg",
        imageAlt: "Illustration d’une rougeur de la peau sous la couche",
        definition: "L’érythème fessier est une irritation de la peau dans la zone couverte par la couche.",
        objective: "Limiter l’humidité et les frottements pour aider la peau à retrouver son confort.",
        materials: [
          "Eau tiède et linge doux, ou produit de toilette sans parfum.",
          "Serviette propre et douce pour sécher en tamponnant.",
          "Crème barrière sans parfum, par exemple à l’oxyde de zinc, si elle est adaptée ou conseillée.",
        ],
        steps: [
          "Changez la couche dès qu’elle est souillée et lavez-vous les mains.",
          "Nettoyez délicatement la peau à l’eau tiède, sans frotter.",
          "Rincez si nécessaire, puis séchez soigneusement les plis en tamponnant.",
          "Laissez la peau à l’air quelques instants si les conditions le permettent.",
          "Sur conseil d’un professionnel, appliquer localement à l’aide d’une compresse : soit de l’éosine aqueuse, soit une pommade à base d’oxyde de zinc, puis mettre une couche propre.",
        ],
        stepImages: [null, null, null, null, "/images/hygiene/steps/rash-05-06.jpg"],
        reminders: [
          "Changez régulièrement la couche et évitez les lingettes parfumées ou alcoolisées.",
          "N’appliquez pas d’antiseptique ou de médicament sans conseil d’un professionnel.",
          "Demandez un avis si l’irritation s’étend, s’aggrave, suinte, s’accompagne de fièvre ou ne s’améliore pas.",
        ],
        medicalNote: "Une rougeur persistante ou importante mérite un avis médical. La fiche de départ mentionne l’éosine et plusieurs produits : leur usage doit être confirmé par un professionnel.",
      },
    ],
  },
  ar: {
    title: "نظافة الطفل",
    intro: "خطوات بسيطة للعناية بطفلك برفق ووفق وتيرتكما.",
    navigationLabel: "أقسام وحدة النظافة",
    contexts: [
      {
        key: "diaper",
        label: "تغيير الحفاض",
        description: "دليل مصوّر لتغيير الحفاض برفق وأمان.",
      },
      {
        key: "care",
        label: "العناية",
        description: "الأنف والسرة والتهاب منطقة الحفاض.",
      },
      {
        key: "sitzBath",
        label: "حمّام الطفل",
        description: "حمّام الطفل خطوة بخطوة وبطريقة آمنة.",
      },
    ],
    diaperGuide: {
      title: "تغيير الحفاض خطوة بخطوة",
      intro: "روتين بسيط ولطيف. جهّزي كل شيء قبل البدء وراقبي طفلك طوال الوقت.",
      materialsTitle: "جهّزي هذه الأدوات",
      materials: [
        {
          label: "حفاض نظيف",
          image: "/images/hygiene/diaper-guide/materials/clean-diaper.jpg",
          imageAlt: "رسم توضيحي لحفاض نظيف",
        },
        {
          label: "قطعة قماش ناعمة أو شاش",
          image: "/images/hygiene/diaper-guide/materials/soft-wipes.jpg",
          imageAlt: "رسم توضيحي لورق ناعم على لفة",
        },
        {
          label: "منشفة نظيفة",
          image: "/images/hygiene/diaper-guide/materials/soft-towel.jpg",
          imageAlt: "رسم توضيحي لمنشفة زرقاء نظيفة",
        },
        {
          label: "قليل من الماء الدافئ عند الحاجة",
          image: "/images/hygiene/diaper-guide/materials/wash-basin.jpg",
          imageAlt: "رسم توضيحي لحوض صغير من الماء",
        },
        {
          label: "منظف لطيف عند الضرورة",
          image: "/images/hygiene/diaper-guide/materials/gentle-cleanser.jpg",
          imageAlt: "رسم توضيحي لعبوة منظف لطيف",
        },
      ],
      safetyTitle: "السلامة أولًا",
      safetyText: "ضعي طفلك على سطح نظيف وثابت. أبقي يدًا عليه دائمًا ولا تتركيه وحده ولو لثوانٍ. إذا احتجتِ إلى الابتعاد، خذيه معك.",
      progressLabel: "تقدّم الدليل",
      stepLabel: "الخطوة",
      stepsTitle: "تغيير الحفاض في 8 خطوات",
      previous: "السابقة",
      next: "التالية",
      restart: "العودة إلى البداية",
      tipsTitle: "نصائح مهمة",
      tips: [
        "نظّفي من الأمام إلى الخلف، خصوصًا للبنات.",
        "للولد، نظّفي الجزء الخارجي برفق من دون سحب القلفة بالقوة.",
        "جفّفي الثنيات بالتربيت. لا تستخدمي كريمًا واقيًا إلا إذا نُصح به.",
      ],
      closingLine: "تجهيز الأدوات مسبقًا يجعل تغيير الحفاض أهدأ وأسهل.",
      steps: [
        {
          title: "جهّزي الأدوات",
          text: "اغسلي يديكِ وضعي حفاضًا نظيفًا وقطعة قماش ناعمة وملابس قريبة منكِ. تأكدي من ثبات مكان التغيير.",
          image: "/images/hygiene/diaper-guide/steps/step-01.jpg",
          imageAlt: "طفل مستلقٍ على بساط تغيير الحفاض",
        },
        {
          title: "ضعي طفلك وافتحي الحفاض",
          text: "أرقدي طفلك على ظهره واخلعي ملابس الجزء السفلي فقط. افتحي الحفاض واطوي مقدمته إلى الداخل.",
          image: "/images/hygiene/diaper-guide/steps/step-02.jpg",
          imageAlt: "أحد الوالدين يفتح حفاض الطفل",
        },
        {
          title: "أزيلي الحفاض المتسخ",
          text: "ارفعي ساقي طفلك برفق مع إسناد كاحليه، ثم أزيلي الحفاض واطويه إلى الداخل حتى تبقى الأوساخ فيه.",
          image: "/images/hygiene/diaper-guide/steps/step-03.jpg",
          imageAlt: "طفل على بساط وبالقرب منه حفاض نظيف",
        },
        {
          title: "نظّفي برفق",
          text: "استخدمي ماءً دافئًا وقطعة قماش نظيفة. نظّفي من الأمام إلى الخلف، خصوصًا للبنات، واعتني بالثنيات من دون فرك.",
          image: "/images/hygiene/diaper-guide/steps/step-04.jpg",
          imageAlt: "شخص ينظف الطفل برفق بقطعة قماش",
        },
        {
          title: "اشطفي عند الحاجة وجفّفي",
          text: "اشطفي عند الحاجة ثم جفّفي بالتربيت، بما في ذلك الثنيات. اتركي الجلد يجف قليلًا إن أمكن.",
          image: "/images/hygiene/diaper-guide/steps/step-05.jpg",
          imageAlt: "تجفيف الطفل برفق بمنشفة",
        },
        {
          title: "ضعي الحفاض النظيف",
          text: "مرّري الحفاض النظيف تحت المقعدة ثم ارفعيه إلى مكانه. إذا لم يلتئم موضع السرة، أبعدي حافة الحفاض عنه وفق الإرشادات التي تلقيتها.",
          image: "/images/hygiene/diaper-guide/steps/step-06.jpg",
          imageAlt: "وضع حفاض نظيف تحت الطفل",
        },
        {
          title: "أغلقيه من دون شد",
          text: "ارفعي مقدمة الحفاض وأغلقي اللاصقين براحة. تأكدي من عدم انحشار الجلد ومن أن الحفاض لا يضغط على البطن.",
          image: "/images/hygiene/diaper-guide/steps/step-07.jpg",
          imageAlt: "أحد الوالدين يضبط حفاض الطفل",
        },
        {
          title: "أنهي التغيير",
          text: "ألبسي طفلك وتخلّصي من الحفاض المتسخ ثم اغسلي يديكِ. لا تتركي طفلك وحده طوال عملية التغيير.",
          image: "/images/hygiene/diaper-guide/steps/step-08.jpg",
          imageAlt: "أم تحمل طفلها بعد تغيير الحفاض",
        },
      ],
    },
    careTitle: "العناية اليومية",
    careIntro: "اختاري نوع العناية للاطلاع على هدفها والأدوات اللازمة والخطوات الأساسية.",
    definitionLabel: "ما فائدة هذه العناية؟",
    objectiveLabel: "الهدف",
    materialsLabel: "ما الذي نحتاجه؟",
    stepsLabel: "الخطوات بالتتابع",
    remindersLabel: "تذكّري",
    bathGuide: {
      title: "حمّام الطفل بلطف وطمأنينة",
      intro: "لحظة للعناية والحنان. جهّزي كل شيء في متناول يدك وأبقي يدًا على طفلك طوال الوقت.",
      temperatureLabel: "درجة حرارة الماء",
      temperature: "اجعليها بين 37 و38 درجة مئوية، وتحققي منها بميزان حرارة مخصص للاستحمام.",
      stepsLabel: "خطوات الحمّام",
      safetyTitle: "ممنوعات أثناء الحمّام",
      safetyText: "لا تتركي طفلك وحده في الماء أبدًا، ولو لثوانٍ. أبقيه في متناول يدك ولا تبتعدي عنه حتى لو كان الماء قليلًا.",
      remindersLabel: "قبل البدء",
      reminders: [
        "دفّئي الغرفة وجهّزي منشفة وحفاضًا وملابس نظيفة.",
        "ضعي الصابون اللطيف وقطعة القماش الناعمة في متناول يدك.",
        "املئي الحوض قبل وضع طفلك فيه، ولا تضيفي ماءً ساخنًا أثناء الحمّام.",
      ],
      closingLine: "حمّام قصير وهادئ مع مراقبة مستمرة.",
      steps: [
        {
          title: "جهّزي كل ما تحتاجينه",
          text: "دفّئي الغرفة وضعي منشفة وقطعة قماش ناعمة وملابس نظيفة في متناول يدك.",
          image: "/images/hygiene/bath-prep.png",
          imageAlt: "مناشف ناعمة ومنتجات للعناية بالطفل",
        },
        {
          title: "تحققي من حرارة الماء",
          text: "ينبغي أن يكون الماء دافئًا، بدرجة 37 إلى 38 مئوية تقريبًا. تحققي بميزان حرارة قبل وضع طفلك في الحوض.",
          image: "/images/hygiene/bath-water.png",
          imageAlt: "حوض استحمام للطفل وميزان حرارة يعرض 37 درجة",
        },
        {
          title: "أمسكي طفلك بأمان",
          text: "أسندي رأسه ورقبته بذراعك وأبقي يدك عليه دائمًا. ضعيه في الماء برفق.",
          image: "/images/hygiene/bath-hold.png",
          imageAlt: "أم تحمل طفلها بين ذراعيها أثناء الاستحمام",
        },
        {
          title: "اختاري مستحضرًا لطيفًا",
          text: "استخدمي كمية قليلة من مستحضر خالٍ من العطر ومخصص للأطفال. وغالبًا يكفي الماء لتنظيف الوجه.",
          image: "/images/hygiene/bath-products.png",
          imageAlt: "مستحضر لطيف ومناشف نظيفة لحمّام الطفل",
        },
        {
          title: "اغسلي بلطف وبسرعة",
          text: "اغسلي من دون فرك، وابدئي بالمناطق الأنظف. اشطفي برفق وأبقي طفلك دافئًا.",
          image: "/images/hygiene/bath-wash.png",
          imageAlt: "أم تغسل شعر طفلها بلطف",
        },
        {
          title: "جففي طفلك وألبسيه",
          text: "لفّيه فورًا بمنشفة ناعمة. جففي بالتربيت، خاصة ثنيات الجلد، ثم ألبسيه.",
          image: "/images/hygiene/bath-wrap.png",
          imageAlt: "طفل ملفوف بمنشفة وردية بعد الاستحمام",
        },
      ],
    },
    topics: [
      {
        key: "nose",
        label: "انسداد الأنف",
        summary: "تنظيف الإفرازات بلطف باستخدام المحلول الملحي.",
        image: "/images/hygiene/care-nose.jpg",
        imageAlt: "شخص يساعد طفلًا بلطف على تنظيف أنفه بالمحلول الملحي",
        definition: "يساعد تنظيف الأنف على تليين الإفرازات وإخراجها عندما تعيق تنفس الطفل من أنفه.",
        objective: "تحسين راحة التنفس ومساعدة الطفل على الرضاعة أو الشرب بسهولة أكبر.",
        materials: [
          "جرعة أحادية من محلول ملحي معقم بتركيز 0.9٪.",
          "منديل ناعم أو قطعة شاش نظيفة.",
          "أداة مناسبة لعمر الطفل، فقط إذا أوصى بها مختص.",
        ],
        steps: [
          "اغسلي يديك جيدًا وجهّزي الأدوات.",
          "ضعي طفلك في مكان آمن، وأديري رأسه إلى الجانب من دون إجباره على وضعية معينة.",
          "اتبعي الطريقة التي شرحها المختص: ضعي طرف الأداة عند مدخل فتحة الأنف برفق، ومن دون ضغط قوي.",
          "امسحي الإفرازات. كرري للجهة الأخرى عند الحاجة ووفق الطريقة التي أوصى بها المختص.",
          "طمئني طفلك ونظفي الأداة حسب تعليماتها.",
        ],
        reminders: [
          "استخدمي محلولًا ملحيًا معقمًا بتركيز 0.9٪ فقط، ولا تدخلي طرف الأداة عميقًا في الأنف.",
          "توقفي إذا بدا على طفلك انزعاج شديد؛ لا تجبريه، واستشيري مختصًا عند الشك.",
          "صعوبة التنفس أو توقفه للحظات أو ازرقاق الشفتين يستدعي مساعدة طبية عاجلة.",
        ],
        medicalNote: "تُظهر البطاقة المصوّرة استعمال محقنة. اطلبي من مختص أن يشرح لك الأداة والضغط المناسبين للرضيع؛ لا تستخدمي ضغطًا قويًا من تلقاء نفسك.",
      },
      {
        key: "umbilical",
        label: "العناية بالسرة",
        summary: "الحفاظ على بقايا الحبل السري نظيفة وجافة ومراقبتها.",
        image: "/images/hygiene/care-umbilical.jpg",
        imageAlt: "تنظيف لطيف لمنطقة السرة بقطعة شاش",
        definition: "تهدف العناية بالسرة إلى إبقاء بقايا الحبل السري والجلد المحيط بها نظيفين وجافين حتى تسقط وتلتئم المنطقة.",
        objective: "مساعدة السرة على الالتئام وملاحظة أي علامة غير معتادة مبكرًا.",
        materials: [
          "يدان نظيفتان وقطعة شاش نظيفة أو معقمة.",
          "ماء نظيف، أو المستحضر الذي أوصت به القابلة أو الجهة الطبية المتابعة.",
          "حفاض نظيف يوضع أسفل السرة.",
        ],
        steps: [
          "اغسلي يديك وضعي طفلك على سطح نظيف وآمن.",
          "تفقدي السرة والجلد حولها من دون شد بقايا الحبل.",
          "نظفي المنطقة برفق وفق التعليمات التي تلقيتها من قسم الولادة أو المختص.",
          "جففيها بالتربيت بقطعة شاش نظيفة.",
          "اطوي طرف الحفاض إلى الأسفل ليبقى الحبل السري مكشوفًا وجافًا.",
        ],
        reminders: [
          "لا تستخدمي مطهرًا إلا إذا وصفه الطبيب أو أوصى به بوضوح لطفلك.",
          "لا تشدي بقايا الحبل السري، وحافظي على نظافتها وجفافها.",
          "اطلبي المشورة سريعًا إذا امتد الاحمرار أو ظهر قيح أو رائحة كريهة مستمرة أو نزف غير معتاد أو بدا طفلك مريضًا.",
        ],
        medicalNote: "قد تختلف تعليمات العناية بالسرة. اتبعي أولًا إرشادات قسم الولادة أو القابلة أو طبيب الأطفال المتابع.",
      },
      {
        key: "rash",
        label: "التهاب منطقة الحفاض",
        summary: "تنظيف البشرة بلطف وتجفيفها وحمايتها من التهيّج.",
        image: "/images/hygiene/care-diaper-rash.jpg",
        imageAlt: "رسم توضيحي لاحمرار الجلد تحت الحفاض",
        definition: "التهاب منطقة الحفاض هو تهيّج يصيب الجلد في المنطقة التي يغطيها الحفاض.",
        objective: "تقليل الرطوبة والاحتكاك لمساعدة البشرة على استعادة راحتها.",
        materials: [
          "ماء فاتر وقطعة قماش ناعمة، أو مستحضر تنظيف خالٍ من العطر.",
          "منشفة نظيفة وناعمة للتجفيف بالتربيت.",
          "كريم حاجز خالٍ من العطر، مثل كريم أكسيد الزنك، إذا كان مناسبًا أو موصى به.",
        ],
        steps: [
          "غيّري الحفاض فور اتساخه واغسلي يديك.",
          "نظفي البشرة بلطف بالماء الفاتر من دون فرك.",
          "اشطفي عند الحاجة، ثم جففي ثنيات الجلد بالتربيت.",
          "اتركي البشرة معرضة للهواء قليلًا إذا سمحت الظروف.",
          "بناءً على نصيحة مختص، يُوضع موضعيًا بقطعة شاش إما الإيوزين المائي أو مرهم يحتوي على أكسيد الزنك، ثم يُلبس الطفل حفاضًا نظيفًا.",
        ],
        stepImages: [null, null, null, null, "/images/hygiene/steps/rash-05-06.jpg"],
        reminders: [
          "غيّري الحفاض بانتظام وتجنبي المناديل المعطرة أو المحتوية على الكحول.",
          "لا تضعي مطهرًا أو دواءً من دون استشارة مختص.",
          "استشيري مختصًا إذا امتد التهيّج أو ازداد أو ظهر معه إفراز أو حمى أو لم يتحسن.",
        ],
        medicalNote: "يستحق الاحمرار الشديد أو المستمر استشارة طبية. تذكر البطاقة الأصلية الإيوزين ومستحضرات أخرى؛ يجب تأكيد استخدامها مع مختص.",
      },
    ],
  },
};
