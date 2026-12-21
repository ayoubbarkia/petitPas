export type BreastfeedingLocale = "fr" | "ar";

type InfoSection = {
  title: string;
  icon: "baby" | "heart" | "check" | "clock" | "pump" | "milk" | "hands" | "help";
  image: string;
  imageAlt: string;
  groups?: { title: string; items: string[] }[];
  items?: string[];
  rows?: { label: string; value: string }[];
  warning?: string;
};

type BreastfeedingContent = {
  home: {
    title: string;
    subtitle: string;
    maternalTitle: string;
    maternalDescription: string;
    artificialTitle: string;
    artificialDescription: string;
    infoLink: string;
    positionsLink: string;
    discover: string;
  };
  navigation: {
    dashboard: string;
    module: string;
    overview: string;
    maternal: string;
    information: string;
    positions: string;
    artificial: string;
    previous: string;
    next: string;
    sectionProgress: string;
  };
  afterFeed: {
    stepLabel: string;
    title: string;
    intro: string;
    steps: { title: string; text: string; image: string; imageAlt: string }[];
    warningTitle: string;
    warningIntro: string;
    warningSigns: { title: string; text: string; image: string; imageAlt: string }[];
    emergencyTitle: string;
    emergencyText: string;
  };
  maternalInfo: {
    title: string;
    subtitle: string;
    sections: InfoSection[];
    closingNote: string;
  };
  positions: {
    title: string;
    subtitle: string;
    positions: { title: string; image: string; imageAlt: string; advice: string[] }[];
    keyPointsTitle: string;
    keyPoints: string[];
    comfortTitle: string;
    comfortTips: string[];
    closingNote: string;
  };
  bottle: {
    title: string;
    subtitle: string;
    moduleTitles: [string, string, string, string];
    materialsTitle: string;
    materials: string[];
    preparationTitle: string;
    preparationSteps: string[];
    installationTitle: string;
    installationSteps: string[];
    administrationTitle: string;
    administrationSteps: string[];
    monitoringTitle: string;
    monitoringSubtitle: string;
    monitoringItems: string[];
    importantTitle: string;
    warning: string;
    educationTitle: string;
    educationIntro: string;
    educationItems: string[];
    referencesTitle: string;
    references: string[];
    stepLabel: string;
  };
};

export const BREASTFEEDING_GUIDE: Record<BreastfeedingLocale, BreastfeedingContent> = {
  fr: {
    home: {
      title: "L’allaitement, à votre rythme",
      subtitle: "Un espace doux et pratique pour découvrir l’allaitement maternel et l’alimentation du nourrisson au biberon.",
      maternalTitle: "Allaitement maternel",
      maternalDescription: "Repères, conseils pratiques et positions pour un allaitement confortable.",
      artificialTitle: "Allaitement artificiel",
      artificialDescription: "Les étapes illustrées pour préparer et donner le biberon en toute sécurité.",
      infoLink: "Informations sur l’allaitement",
      positionsLink: "Positions d’allaitement",
      discover: "Découvrir",
    },
    navigation: {
      dashboard: "Tableau de bord",
      module: "Allaitement",
      overview: "Accueil allaitement",
      maternal: "Allaitement maternel",
      information: "Informations",
      positions: "Positions",
      artificial: "Allaitement artificiel",
      previous: "Précédent",
      next: "Suivant",
      sectionProgress: "Étape {current} sur {total}",
    },
    afterFeed: {
      stepLabel: "Étape finale",
      title: "Après la tétée",
      intro: "Ces gestes doux conviennent après une tétée au sein comme après un biberon.",
      steps: [
        {
          title: "Garder bébé vertical",
          text: "Installez bébé contre votre épaule et soutenez sa tête et son cou.",
          image: "/images/breastfeeding/after-feed-upright.jpg",
          imageAlt: "Parent tenant son bébé verticalement contre son épaule",
        },
        {
          title: "L’aider à faire son rot",
          text: "S’il semble en avoir besoin, tapotez ou frottez doucement son dos. Certains bébés ne font pas de rot à chaque repas : ne le forcez pas.",
          image: "/images/breastfeeding/after-feed-burp.jpg",
          imageAlt: "Adulte qui tapote doucement le dos d’un bébé",
        },
        {
          title: "Vérifier son confort",
          text: "Essuyez délicatement sa bouche et observez son confort. S’il régurgite, gardez-le vertical quelques minutes lorsqu’il est éveillé et surveillé.",
          image: "/images/breastfeeding/after-feed-wipe.jpg",
          imageAlt: "Parent qui essuie doucement la bouche de son bébé",
        },
        {
          title: "Pour dormir : sur le dos",
          text: "S’il s’endort, couchez-le sur le dos dans son propre lit, sur un matelas ferme et plat, sans oreiller ni objets mous.",
          image: "/images/sleep/safe-crib.jpg",
          imageAlt: "Illustration d’un lit de bébé vide et sécurisé",
        },
      ],
      warningTitle: "Signes d’alerte à surveiller",
      warningIntro: "Repérez ces signes. Une difficulté à respirer, des lèvres bleutées ou un étouffement important nécessitent une aide urgente.",
      warningSigns: [
        {
          title: "Toux soudaine pendant la tétée",
          text: "Si elle persiste ou s’accompagne d’une gêne respiratoire, interrompez la tétée et demandez rapidement de l’aide.",
          image: "/images/breastfeeding/alert-cough.jpg",
          imageAlt: "Illustration d’un bébé qui tousse pendant la tétée",
        },
        {
          title: "Étouffement ou difficulté à respirer",
          text: "Une gêne importante ou qui s’aggrave nécessite une aide urgente.",
          image: "/images/breastfeeding/alert-choking.jpg",
          imageAlt: "Illustration d’un bébé en difficulté respiratoire",
        },
        {
          title: "Lèvres ou visage bleutés",
          text: "Une coloration bleutée peut signaler un manque d’oxygène et constitue une urgence.",
          image: "/images/breastfeeding/alert-blue-lips.jpg",
          imageAlt: "Illustration de lèvres bleutées",
        },
        {
          title: "Pause respiratoire ou bébé très mou",
          text: "Une absence de réaction ou un relâchement inhabituel nécessite une aide immédiate.",
          image: "/images/breastfeeding/alert-unresponsive.jpg",
          imageAlt: "Illustration d’un bébé qui ne réagit pas normalement",
        },
        {
          title: "Difficulté à respirer ou à pleurer",
          text: "Si bébé peine à respirer ou ne peut pas pleurer normalement, demandez immédiatement de l’aide.",
          image: "/images/breastfeeding/alert-breathing.jpg",
          imageAlt: "Illustration d’un bébé en détresse",
        },
      ],
      emergencyTitle: "En cas d’urgence",
      emergencyText: "Appelez immédiatement les services d’urgence locaux si bébé a du mal à respirer, devient bleu, s’étouffe ou ne réagit plus. Suivez les instructions du service d’urgence.",
    },
    maternalInfo: {
      title: "Informations sur l’allaitement maternel",
      subtitle: "Les repères essentiels présentés dans votre fiche d’allaitement.",
      sections: [
        {
          title: "Pourquoi allaiter ?",
          icon: "baby",
          image: "/images/breastfeeding/mother-breastfeeding.jpg",
          imageAlt: "Une mère qui allaite son bébé",
          groups: [
            {
              title: "Pour bébé",
              items: [
                "Nutrition adaptée et facile à digérer.",
                "Protection contre certaines infections (diarrhées, infections respiratoires...).",
                "Favorise la croissance et le développement.",
              ],
            },
            {
              title: "Pour la maman",
              items: [
                "Aide l’utérus à reprendre sa taille après l’accouchement.",
                "Diminue le risque de cancer du sein et de l’ovaire.",
                "Favorise le lien mère-enfant.",
              ],
            },
          ],
        },
        {
          title: "Les recommandations",
          icon: "check",
          image: "/images/breastfeeding/baby-resting.jpg",
          imageAlt: "Illustration d’un bébé",
          items: [
            "Débuter si possible dans la première heure après la naissance.",
            "Allaitement exclusif pendant les 6 premiers mois : lait maternel uniquement, sans eau ni autres aliments.",
            "À partir de 6 mois : aliments complémentaires adaptés et poursuite de l’allaitement jusqu’à 2 ans ou plus.",
            "Allaiter à la demande, jour et nuit.",
          ],
        },
        {
          title: "Comment bien mettre bébé au sein ?",
          icon: "heart",
          image: "/images/breastfeeding/baby-latch.jpg",
          imageAlt: "Illustration de la bouche du bébé au sein",
          items: [
            "Bébé a la bouche bien grande ouverte.",
            "Son menton touche le sein.",
            "Ses lèvres sont tournées vers l’extérieur.",
            "Il prend le mamelon et une grande partie de l’aréole.",
            "Si vous ressentez une douleur persistante, demandez conseil à un professionnel de santé.",
          ],
        },
        {
          title: "À quelle fréquence allaiter ?",
          icon: "clock",
          image: "/images/breastfeeding/feeding-clock.jpg",
          imageAlt: "Une horloge représentant le rythme des tétées",
          groups: [
            {
              title: "À la demande de bébé (8 à 12 tétées ou plus par 24 h)",
              items: [
                "Les nouveau-nés tètent souvent, parfois toutes les 1 à 3 heures, y compris la nuit.",
                "Ne pas attendre les pleurs.",
                "Des couches bien mouillées (au moins 6 par jour) et une bonne prise de poids sont les signes d’un allaitement réussi.",
              ],
            },
          ],
        },
        {
          title: "Tire-lait : comment faire ?",
          icon: "pump",
          image: "/images/breastfeeding/breast-pump.jpg",
          imageAlt: "Un tire-lait",
          items: [
            "Laver les mains et nettoyer les pièces du tire-lait.",
            "Bien positionner l’entonnoir sur le sein.",
            "Utiliser une aspiration confortable, pas douloureuse.",
            "Exprimer le lait régulièrement (si besoin).",
            "Nettoyer et stériliser le matériel après chaque utilisation.",
          ],
        },
        {
          title: "Conservation du lait maternel",
          icon: "milk",
          image: "/images/breastfeeding/milk-storage.jpg",
          imageAlt: "Un biberon et des contenants de conservation du lait au réfrigérateur",
          rows: [
            { label: "À température ambiante (≤ 25 °C)", value: "Jusqu’à 4 heures" },
            { label: "Au réfrigérateur (≤ 4 °C)", value: "Jusqu’à 4 jours" },
            { label: "Au congélateur (≤ −18 °C)", value: "6 mois recommandés (jusqu’à 12 mois acceptés)" },
            { label: "Lait décongelé au réfrigérateur", value: "À utiliser dans les 24 h" },
            { label: "Lait réchauffé ou ramené à température ambiante", value: "À utiliser dans les 2 h" },
            { label: "Reste de lait après une tétée", value: "À utiliser dans les 2 h puis à jeter" },
          ],
          warning: "Ne jamais réchauffer au micro-ondes et ne jamais recongeler un lait décongelé.",
        },
        {
          title: "Bonnes pratiques",
          icon: "hands",
          image: "/images/breastfeeding/handwashing.jpg",
          imageAlt: "Des mains lavées sous l’eau",
          items: [
            "Se laver les mains avant chaque expression ou manipulation du lait.",
            "Utiliser des contenants propres, et bien les étiqueter avec la date.",
            "Conserver le lait au fond du réfrigérateur ou du congélateur.",
            "Décongeler au réfrigérateur ou dans de l’eau tiède.",
          ],
        },
        {
          title: "Quand demander de l’aide ?",
          icon: "help",
          image: "/images/breastfeeding/mother-concerned.jpg",
          imageAlt: "Une mère qui console son bébé",
          items: [
            "Douleur persistante, crevasses importantes, sein rouge et douloureux avec fièvre.",
            "Bébé très somnolent ou qui tète peu, peu de couches mouillées ou perte de poids importante.",
            "Mastite (sein rouge, chaud, douloureux).",
            "Difficultés d’allaitement persistantes.",
          ],
        },
      ],
      closingNote: "Diversification alimentaire : elle peut débuter à partir de 4 mois révolus, et au plus tard vers 6 mois, selon les recommandations du professionnel de santé. Le lait maternel reste important et l’allaitement peut continuer.",
    },
    positions: {
      title: "Les positions d’allaitement",
      subtitle: "Chaque maman trouve la position qui lui convient !",
      positions: [
        {
          title: "Madone classique",
          image: "/images/breastfeeding/position-classic.jpg",
          imageAlt: "Illustration de la position de la madone classique",
          advice: [
            "Bébé face à vous.",
            "Son corps bien collé contre votre ventre.",
            "Sa tête dans le creux de votre bras.",
            "Son nez face au sein.",
          ],
        },
        {
          title: "Madone inversée",
          image: "/images/breastfeeding/position-cross-cradle.jpg",
          imageAlt: "Illustration de la position de la madone inversée",
          advice: [
            "Soutenez la tête du bébé avec la main (bras opposé au sein utilisé).",
            "Son corps bien aligné et contre vous.",
            "Sa bouche grande ouverte (mamelon et aréole).",
            "Son menton collé au sein, le nez dégagé.",
          ],
        },
        {
          title: "Ballon de rugby",
          image: "/images/breastfeeding/position-rugby.jpg",
          imageAlt: "Illustration de la position du ballon de rugby",
          advice: [
            "Bébé sous votre bras.",
            "Son corps le long de votre flanc.",
            "Sa tête dans votre main.",
            "Son nez face au sein.",
          ],
        },
        {
          title: "Allongée sur le côté",
          image: "/images/breastfeeding/position-side-lying.jpg",
          imageAlt: "Illustration de l’allaitement allongée sur le côté",
          advice: [
            "Vous et bébé sur le même côté.",
            "Bébé face à vous, ventre contre ventre.",
            "Sa tête, son corps et ses hanches bien alignés.",
          ],
        },
        {
          title: "À califourchon",
          image: "/images/breastfeeding/position-koala.jpg",
          imageAlt: "Illustration de bébé assis à califourchon sur sa maman",
          advice: [
            "Bébé assis sur votre ventre, une jambe de chaque côté de votre taille.",
            "Son dos bien soutenu et sa tête face au sein.",
            "Vous pouvez le soutenir avec vos mains.",
          ],
        },
      ],
      keyPointsTitle: "Les points clés d’une bonne tétée",
      keyPoints: [
        "Bouche grande ouverte (menton collé au sein).",
        "Lèvres retournées vers l’extérieur.",
        "Nez dégagé pour respirer facilement.",
        "Ventre contre ventre.",
        "Bonne position de la mère et du bébé.",
      ],
      comfortTitle: "Conseils supplémentaires",
      comfortTips: [
        "Utilisez un coussin pour plus de confort.",
        "Assurez-vous que votre bébé est bien au sein, pas seulement au mamelon.",
        "Restez détendue et prenez votre temps.",
        "Buvez de l’eau et adoptez une alimentation équilibrée.",
      ],
      closingNote: "Un bon positionnement, c’est un allaitement plus facile et un bébé bien nourri !",
    },
    bottle: {
      title: "Alimentation du nourrisson au biberon",
      subtitle: "Les étapes et précautions de la fiche de préparation et d’administration du biberon.",
      moduleTitles: [
        "Matériel nécessaire",
        "Préparation et administration du biberon",
        "Surveillance et éducation des mamans",
        "Après le repas",
      ],
      materialsTitle: "Matériel nécessaire",
      materials: [
        "Biberon identifié, contenant le lait prévu.",
        "Tétine adaptée à l’âge et au lait du bébé.",
        "Dispositif de réchauffage (si besoin).",
        "Bavoir ou serviette propre.",
        "Solution hydroalcoolique.",
      ],
      preparationTitle: "1. Préparer",
      preparationSteps: [
        "Se laver les mains.",
        "Identifier le nourrisson et vérifier la correspondance avec le biberon.",
        "Vérifier l’étiquette : nom, type de lait, quantité, date et heure de préparation selon l’organisation du service.",
        "Réaliser la friction hydroalcoolique des mains.",
        "Préparer le matériel à portée de main.",
        "Faire chauffer le biberon.",
        "Installer le bavoir ou la serviette.",
        "Vérifier le degré de température du lait : déposer quelques gouttes sur la face interne de l’avant-bras.",
        "Le lait doit être tiède et s’écouler goutte à goutte après inclinaison.",
      ],
      installationTitle: "2. Installer le nourrisson",
      installationSteps: [
        "Prendre le nourrisson dans les bras en position semi-assise.",
        "Soutenir sa tête et sa nuque dans l’axe du corps.",
        "Garder le visage dégagé et légèrement orienté vers le soignant.",
      ],
      administrationTitle: "3. Donner le biberon",
      administrationSteps: [
        "Effleurer doucement la lèvre supérieure avec la tétine.",
        "Introduire délicatement la tétine lorsque la bouche est grande ouverte.",
        "Laisser le nourrisson téter à son rythme.",
      ],
      monitoringTitle: "Surveillance",
      monitoringSubtitle: "Pendant et après la tétée, surveiller :",
      monitoringItems: [
        "Succion-déglutition-respiration.",
        "Coloration et état général.",
        "Quantité de lait consommée.",
        "Régurgitations ou vomissements.",
        "Tout signe de difficulté respiratoire.",
        "Comportement et signes de satiété.",
      ],
      importantTitle: "Important",
      warning: "NB : Ne jamais alimenter un nourrisson complètement couché à plat et ne jamais laisser un biberon à la bouche sans surveillance.",
      educationTitle: "Éducation des mamans",
      educationIntro: "Montrer à la maman :",
      educationItems: [
        "Comment tenir le nourrisson semi-redressé, soutenir sa tête.",
        "Maintenir le lait à bonne température.",
        "Respecter les signes de satiété.",
      ],
      referencesTitle: "Références utiles",
      references: [
        "Centres de santé et pédiatres.",
        "Consultations de suivi.",
        "Conseils d’une sage-femme.",
      ],
      stepLabel: "Étape",
    },
  },
  ar: {
    home: {
      title: "الرضاعة على راحتك",
      subtitle: "مساحة لطيفة وعملية للتعرّف على الرضاعة الطبيعية وتغذية الرضيع بالزجاجة.",
      maternalTitle: "الرضاعة الطبيعية",
      maternalDescription: "إرشادات ونصائح عملية ووضعيات لرضاعة مريحة.",
      artificialTitle: "الرضاعة الاصطناعية",
      artificialDescription: "خطوات تحضير الزجاجة وإطعام الرضيع بأمان.",
      infoLink: "معلومات عن الرضاعة الطبيعية",
      positionsLink: "وضعيات الرضاعة",
      discover: "اكتشفي",
    },
    navigation: {
      dashboard: "لوحة المتابعة",
      module: "الرضاعة",
      overview: "الرئيسية",
      maternal: "الرضاعة الطبيعية",
      information: "معلومات",
      positions: "الوضعيات",
      artificial: "الرضاعة الاصطناعية",
      previous: "السابق",
      next: "التالي",
      sectionProgress: "الخطوة {current} من {total}",
    },
    afterFeed: {
      stepLabel: "الخطوة الأخيرة",
      title: "بعد الرضعة",
      intro: "هذه الخطوات اللطيفة مناسبة بعد الرضاعة الطبيعية أو الرضاعة بالزجاجة.",
      steps: [
        {
          title: "احملي الطفل بوضعية مستقيمة",
          text: "ضعي الطفل على كتفك مع إسناد رأسه ورقبته.",
          image: "/images/breastfeeding/after-feed-upright.jpg",
          imageAlt: "أحد الوالدين يحمل طفله بوضعية مستقيمة على الكتف",
        },
        {
          title: "ساعديه على التجشؤ",
          text: "إذا بدا أنه يحتاج إلى ذلك، ربّتي أو افركي ظهره برفق. لا يتجشأ بعض الأطفال بعد كل رضعة؛ لا تجبريه.",
          image: "/images/breastfeeding/after-feed-burp.jpg",
          imageAlt: "شخص يربّت برفق على ظهر طفل",
        },
        {
          title: "تحققي من راحته",
          text: "امسحي فمه بلطف ولاحظي مدى راحته. إذا قلس، أبقيه مستقيمًا لبضع دقائق أثناء يقظته وتحت المراقبة.",
          image: "/images/breastfeeding/after-feed-wipe.jpg",
          imageAlt: "أحد الوالدين يمسح فم طفله برفق",
        },
        {
          title: "عند النوم: على الظهر",
          text: "إذا نام الطفل، فضعيه على ظهره في سريره الخاص على مرتبة ثابتة ومسطحة، دون وسادة أو أغراض لينة.",
          image: "/images/sleep/safe-crib.jpg",
          imageAlt: "رسم توضيحي لسرير طفل آمن وخالٍ من الأغراض",
        },
      ],
      warningTitle: "علامات تستدعي الانتباه",
      warningIntro: "انتبهي إلى العلامات التالية. صعوبة التنفس أو ازرقاق الشفتين أو الاختناق الشديد تستدعي مساعدة عاجلة.",
      warningSigns: [
        {
          title: "سعال مفاجئ أثناء الرضعة",
          text: "إذا استمر السعال أو ترافق مع صعوبة في التنفس، أوقفي الرضعة واطلبي المساعدة بسرعة.",
          image: "/images/breastfeeding/alert-cough.jpg",
          imageAlt: "رسم لطفل يسعل أثناء الرضعة",
        },
        {
          title: "اختناق أو صعوبة في التنفس",
          text: "الصعوبة الشديدة أو المتفاقمة في التنفس تستدعي مساعدة عاجلة.",
          image: "/images/breastfeeding/alert-choking.jpg",
          imageAlt: "رسم لطفل يواجه صعوبة في التنفس",
        },
        {
          title: "ازرقاق الشفتين أو الوجه",
          text: "قد يشير اللون الأزرق إلى نقص الأكسجين ويُعد حالة طارئة.",
          image: "/images/breastfeeding/alert-blue-lips.jpg",
          imageAlt: "رسم توضيحي لشفتين بلون مائل إلى الأزرق",
        },
        {
          title: "توقف التنفس أو ارتخاء الطفل",
          text: "عدم استجابة الطفل أو ارتخاؤه بشكل غير معتاد يستدعي مساعدة فورية.",
          image: "/images/breastfeeding/alert-unresponsive.jpg",
          imageAlt: "رسم لطفل لا يستجيب كالمعتاد",
        },
        {
          title: "صعوبة التنفس أو البكاء",
          text: "إذا واجه الطفل صعوبة في التنفس أو لم يستطع البكاء كالمعتاد، فاطلبي المساعدة فورًا.",
          image: "/images/breastfeeding/alert-breathing.jpg",
          imageAlt: "رسم لطفل يبدو عليه الضيق",
        },
      ],
      emergencyTitle: "في حالة الطوارئ",
      emergencyText: "اتصلي فورًا بخدمات الطوارئ المحلية إذا واجه الطفل صعوبة في التنفس أو ازرقّ أو اختنق أو لم يعد يستجيب. اتبعي تعليمات موظفي الطوارئ.",
    },
    maternalInfo: {
      title: "معلومات عن الرضاعة الطبيعية",
      subtitle: "إرشادات أساسية كما وردت في نشرة الرضاعة.",
      sections: [
        {
          title: "لماذا نرضع طبيعيًا؟",
          icon: "baby",
          image: "/images/breastfeeding/mother-breastfeeding.jpg",
          imageAlt: "أم ترضع طفلها",
          groups: [
            {
              title: "للطفل",
              items: [
                "غذاء مناسب وسهل الهضم.",
                "يساعد على الحماية من بعض الالتهابات (الإسهال والتهابات الجهاز التنفسي...).",
                "يعزز النمو والتطور.",
              ],
            },
            {
              title: "للأم",
              items: [
                "يساعد الرحم على العودة إلى حجمه بعد الولادة.",
                "يقلل خطر الإصابة بسرطان الثدي والمبيض.",
                "يعزز الترابط بين الأم والطفل.",
              ],
            },
          ],
        },
        {
          title: "التوصيات",
          icon: "check",
          image: "/images/breastfeeding/baby-resting.jpg",
          imageAlt: "رسم توضيحي لطفل رضيع",
          items: [
            "البدء، إن أمكن، خلال الساعة الأولى بعد الولادة.",
            "الرضاعة الطبيعية الحصرية خلال الأشهر 6 الأولى: حليب الأم فقط، دون ماء أو أطعمة أخرى.",
            "ابتداءً من عمر 6 أشهر: أطعمة تكميلية مناسبة مع مواصلة الرضاعة حتى عمر سنتين أو أكثر.",
            "إرضاع الطفل عند الطلب، ليلًا ونهارًا.",
          ],
        },
        {
          title: "كيف تضعين الطفل على الثدي بشكل صحيح؟",
          icon: "heart",
          image: "/images/breastfeeding/baby-latch.jpg",
          imageAlt: "رسم توضيحي لفم الطفل على الثدي",
          items: [
            "يفتح الطفل فمه جيدًا.",
            "تلامس ذقنه الثدي.",
            "تكون شفتاه مقلوبتين إلى الخارج.",
            "يمسك الحلمة وجزءًا كبيرًا من الهالة.",
            "إذا شعرت بألم مستمر، فاستشيري مختصًا صحيًا.",
          ],
        },
        {
          title: "كم مرة تتم الرضاعة؟",
          icon: "clock",
          image: "/images/breastfeeding/feeding-clock.jpg",
          imageAlt: "ساعة توضح مواعيد الرضعات",
          groups: [
            {
              title: "حسب طلب الطفل (8 إلى 12 رضعة أو أكثر خلال 24 ساعة)",
              items: [
                "يرضع حديثو الولادة كثيرًا، وأحيانًا كل 1 إلى 3 ساعات، بما في ذلك الليل.",
                "لا تنتظري حتى يبكي الطفل.",
                "الحفاضات المبللة جيدًا (6 يوميًا على الأقل) وزيادة الوزن بشكل جيد من علامات نجاح الرضاعة.",
              ],
            },
          ],
        },
        {
          title: "شفاط الحليب: كيف أستخدمه؟",
          icon: "pump",
          image: "/images/breastfeeding/breast-pump.jpg",
          imageAlt: "شفاط حليب",
          items: [
            "اغسلي يديك ونظفي أجزاء شفاط الحليب.",
            "ضعي قمع الشفاط في المكان الصحيح على الثدي.",
            "استخدمي قوة شفط مريحة وغير مؤلمة.",
            "أفرغي الحليب بانتظام (عند الحاجة).",
            "نظفي الأدوات وعقميها بعد كل استخدام.",
          ],
        },
        {
          title: "حفظ حليب الأم",
          icon: "milk",
          image: "/images/breastfeeding/milk-storage.jpg",
          imageAlt: "زجاجة وحاويات لحفظ الحليب في الثلاجة",
          rows: [
            { label: "في درجة حرارة الغرفة (≤ 25 °C)", value: "حتى 4 ساعات" },
            { label: "في الثلاجة (≤ 4 °C)", value: "حتى 4 أيام" },
            { label: "في المجمّد (≤ −18 °C)", value: "يوصى بـ 6 أشهر (ويُقبل حتى 12 شهرًا)" },
            { label: "الحليب المذاب في الثلاجة", value: "يُستخدم خلال 24 ساعة" },
            { label: "الحليب الدافئ أو الذي عاد إلى حرارة الغرفة", value: "يُستخدم خلال ساعتين" },
            { label: "ما تبقى من الحليب بعد الرضعة", value: "يُستخدم خلال ساعتين ثم يُرمى" },
          ],
          warning: "لا تسخني الحليب أبدًا في الميكروويف، ولا تعيدي تجميد الحليب بعد إذابته.",
        },
        {
          title: "ممارسات سليمة",
          icon: "hands",
          image: "/images/breastfeeding/handwashing.jpg",
          imageAlt: "يدان تُغسلان بالماء",
          items: [
            "اغسلي يديك قبل شفط الحليب أو التعامل معه في كل مرة.",
            "استخدمي أوعية نظيفة واكتبي عليها التاريخ بوضوح.",
            "احفظي الحليب في الجزء الخلفي من الثلاجة أو المجمّد.",
            "أذيبي الحليب في الثلاجة أو في ماء فاتر.",
          ],
        },
        {
          title: "متى تطلبين المساعدة؟",
          icon: "help",
          image: "/images/breastfeeding/mother-concerned.jpg",
          imageAlt: "أم تهدئ طفلها",
          items: [
            "ألم مستمر، تشققات شديدة، أو ثدي أحمر ومؤلم مع حمى.",
            "إذا كان الطفل شديد النعاس أو يرضع قليلًا، أو قلّت الحفاضات المبللة، أو حدث فقدان كبير للوزن.",
            "التهاب الثدي (احمرار الثدي وسخونته وألمه).",
            "صعوبات مستمرة في الرضاعة.",
          ],
        },
      ],
      closingNote: "يمكن بدء التغذية التكميلية بعد إتمام 4 أشهر، وبحد أقصى قرب 6 أشهر، وفق توصيات مختص الصحة. يظل حليب الأم مهمًا ويمكن مواصلة الرضاعة.",
    },
    positions: {
      title: "وضعيات الرضاعة الطبيعية",
      subtitle: "لكل أم الوضعية التي تناسبها!",
      positions: [
        {
          title: "وضعية المهد التقليدية",
          image: "/images/breastfeeding/position-classic.jpg",
          imageAlt: "رسم توضيحي لوضعية المهد التقليدية",
          advice: [
            "يكون الطفل مقابلًا لك.",
            "يكون جسمه ملاصقًا لبطنك.",
            "يستقر رأسه في ثنية ذراعك.",
            "يكون أنفه مقابل الثدي.",
          ],
        },
        {
          title: "وضعية المهد المعكوسة",
          image: "/images/breastfeeding/position-cross-cradle.jpg",
          imageAlt: "رسم توضيحي لوضعية المهد المعكوسة",
          advice: [
            "اسندي رأس الطفل بيدك (باستخدام الذراع المقابلة للثدي المستخدم).",
            "اجعلي جسمه بمحاذاة جسمك وملاصقًا لك.",
            "يكون فمه مفتوحًا جيدًا (الحلمة والهالة).",
            "يكون ذقنه ملاصقًا للثدي وأنفه غير مغطى.",
          ],
        },
        {
          title: "وضعية كرة الركبي",
          image: "/images/breastfeeding/position-rugby.jpg",
          imageAlt: "رسم توضيحي لوضعية كرة الركبي",
          advice: [
            "ضعي الطفل تحت ذراعك.",
            "يمتد جسمه بمحاذاة جانبك.",
            "احملي رأسه بيدك.",
            "يكون أنفه مقابل الثدي.",
          ],
        },
        {
          title: "الاستلقاء على الجانب",
          image: "/images/breastfeeding/position-side-lying.jpg",
          imageAlt: "رسم توضيحي للرضاعة أثناء الاستلقاء على الجانب",
          advice: [
            "استلقي أنت والطفل على الجانب نفسه.",
            "يكون الطفل مقابلًا لك، بطنه إلى بطنك.",
            "اجعلي رأسه وجسمه ووركيه بمحاذاة واحدة.",
          ],
        },
        {
          title: "وضعية الجلوس على الفخذين",
          image: "/images/breastfeeding/position-koala.jpg",
          imageAlt: "رسم توضيحي للطفل جالسًا على بطن أمه",
          advice: [
            "يجلس الطفل على بطنك، وساق على كل جانب من خصرك.",
            "اسندي ظهره جيدًا واجعلي رأسه مقابل الثدي.",
            "يمكنك إسناده بيديك.",
          ],
        },
      ],
      keyPointsTitle: "نقاط أساسية لرضعة ناجحة",
      keyPoints: [
        "الفم مفتوح جيدًا (والذقن ملاصق للثدي).",
        "الشفتان مقلوبتان إلى الخارج.",
        "الأنف غير مغطى ليتنفس الطفل بسهولة.",
        "البطن مقابل البطن.",
        "وضعية مناسبة للأم والطفل.",
      ],
      comfortTitle: "نصائح إضافية",
      comfortTips: [
        "استخدمي وسادة لمزيد من الراحة.",
        "تأكدي من أن الطفل يمسك الثدي جيدًا، وليس الحلمة وحدها.",
        "استرخي وخذي وقتك.",
        "اشربي الماء واتبعي غذاءً متوازنًا.",
      ],
      closingNote: "الوضعية الجيدة تجعل الرضاعة أسهل والطفل يحصل على غذائه جيدًا!",
    },
    bottle: {
      title: "تغذية الرضيع بالزجاجة",
      subtitle: "خطوات واحتياطات تحضير الزجاجة وإعطائها كما وردت في النشرة.",
      moduleTitles: [
        "الأدوات اللازمة",
        "تحضير الزجاجة وإعطاؤها",
        "مراقبة الرضيع وتوعية الأمهات",
        "بعد الرضعة",
      ],
      materialsTitle: "الأدوات اللازمة",
      materials: [
        "زجاجة محددة الهوية تحتوي على الحليب المقرر.",
        "حلمة مناسبة لعمر الطفل ونوع حليبه.",
        "جهاز لتدفئة الحليب (عند الحاجة).",
        "مريلة أو منشفة نظيفة.",
        "محلول كحولي لتعقيم اليدين.",
      ],
      preparationTitle: "1. التحضير",
      preparationSteps: [
        "اغسلي يديك.",
        "تأكدي من هوية الرضيع ومن تطابقها مع الزجاجة.",
        "تحققي من الملصق: الاسم ونوع الحليب والكمية وتاريخ ووقت التحضير وفق نظام القسم.",
        "عقمي يديك بالمحلول الكحولي.",
        "ضعي الأدوات في متناول اليد.",
        "دفئي الزجاجة.",
        "ضعي المريلة أو المنشفة.",
        "تحققي من حرارة الحليب بوضع بضع قطرات على الجهة الداخلية من الساعد.",
        "يجب أن يكون الحليب فاترًا وأن يسيل على شكل قطرات عند إمالة الزجاجة.",
      ],
      installationTitle: "2. وضع الرضيع",
      installationSteps: [
        "احملي الرضيع بين ذراعيك في وضعية نصف جلوس.",
        "اسندي رأسه ورقبته بمحاذاة جسمه.",
        "أبقي وجهه مكشوفًا وموجهًا قليلًا نحو مقدم الرعاية.",
      ],
      administrationTitle: "3. إعطاء الزجاجة",
      administrationSteps: [
        "لامسي شفته العليا برفق بحلمة الزجاجة.",
        "أدخلي الحلمة برفق عندما يفتح فمه جيدًا.",
        "دعي الرضيع يمص وفق إيقاعه.",
      ],
      monitoringTitle: "المراقبة",
      monitoringSubtitle: "أثناء الرضعة وبعدها، راقبي:",
      monitoringItems: [
        "تناسق المص والبلع والتنفس.",
        "لون البشرة والحالة العامة.",
        "كمية الحليب التي تناولها.",
        "القلس أو القيء.",
        "أي علامة على صعوبة التنفس.",
        "السلوك وعلامات الشبع.",
      ],
      importantTitle: "مهم",
      warning: "ملاحظة: لا تطعمي الرضيع أبدًا وهو مستلقٍ تمامًا على ظهره، ولا تتركي الزجاجة في فمه دون مراقبة.",
      educationTitle: "توعية الأمهات",
      educationIntro: "اشرحي للأم:",
      educationItems: [
        "كيفية حمل الرضيع بوضعية نصف جلوس وإسناد رأسه.",
        "الحفاظ على الحليب في درجة الحرارة المناسبة.",
        "احترام علامات الشبع.",
      ],
      referencesTitle: "مراجع مفيدة",
      references: [
        "المراكز الصحية وأطباء الأطفال.",
        "زيارات المتابعة.",
        "نصائح القابلة.",
      ],
      stepLabel: "الخطوة",
    },
  },
};
