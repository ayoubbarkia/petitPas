import Image from "next/image";
import {
  Activity,
  AlertTriangle,
  Baby,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  ExternalLink,
  HeartPulse,
  ShieldCheck,
  UsersRound,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import {
  TUNISIA_VACCINATION_CALENDAR,
  TUNISIA_VACCINATION_SOURCES,
  VACCINATION_GUIDANCE_SOURCES,
  type LocalizedText,
} from "@/data/vaccination-calendar";
import { getMilestoneDateRange } from "@/lib/vaccination-dates";
import { getLatinDigitLocale } from "@/lib/format";

type VaccinationGuideProps = {
  locale: "fr" | "ar";
  babyName: string | null;
  birthDate: Date | null;
  ageMonths: number | null;
  ageDays: number | null;
  ageLabel: string | null;
};

const COPY = {
  fr: {
    back: "Retour au tableau de bord",
    eyebrow: "Le calendrier national tunisien",
    title: "Les vaccins, au bon moment",
    intro: "Des repères simples pour suivre les grandes étapes de vaccination de bébé, de la naissance à 18 mois.",
    guideLabel: "Guide pratique",
    progressLink: "Suivi des vaccins",
    country: "Tunisie · 0–18 mois",
    personalizedTitle: "Le bon repère, au bon âge",
    personalizedIntro: "Une vue adaptée à l’âge de bébé, avec les prochaines étapes du calendrier tunisien.",
    rangeFrom: "À partir du",
    rangeUntil: "jusqu’au",
    age: "Âge de bébé",
    forBaby: "Un repère personnalisé pour",
    current: "Repère à son âge",
    upcoming: "Prochaine étape du calendrier",
    monthPoint: "Âge prévu",
    scheduled: "Vaccins prévus au calendrier",
    beyond: "Cette fiche couvre les repères jusqu’à 18 mois. Pour les rappels suivants, consulte le carnet de santé et le calendrier officiel.",
    seeCalendar: "Voir tout le calendrier",
    calendarTitle: "Le calendrier, étape par étape",
    calendarIntro: "Les périodes sont des repères du calendrier calculés depuis la naissance, pas des limites médicales. Les coches vertes indiquent les vaccins prévus, pas les doses déjà administrées.",
    profileTitle: "Personnaliser les repères de bébé",
    profileIntro: "Ajoute son profil pour afficher l’étape correspondant à son âge.",
    addProfile: "Ajouter le profil de bébé",
    whyTitle: "Pourquoi vacciner ?",
    whyIntro: "La vaccination aide à protéger chaque enfant et réduit la circulation de maladies évitables.",
    whyItems: [
      {
        title: "Protéger bébé",
        body: "Aide à prévenir certaines infections graves et leurs complications.",
      },
      {
        title: "Réduire la transmission",
        body: "Diminue le risque de transmettre certaines maladies aux autres.",
      },
      {
        title: "Protéger les plus fragiles",
        body: "Une meilleure couverture vaccinale contribue à la protection collective.",
      },
    ],
    safetyTitle: "Avant et après la vaccination",
    contraindicationsTitle: "Vraies contre-indications — rares",
    contraindicationsIntro: "Elles dépendent du vaccin : fais vérifier la situation par un professionnel avant la dose.",
    contraindicationPoints: [
      "Réaction anaphylactique après une dose antérieure du même vaccin ou à l’un de ses composants.",
      "Immunodépression sévère : certains vaccins vivants, notamment BCG, VPO (polio oral) et RR (rougeole-rubéole), peuvent être contre-indiqués.",
      "Encéphalopathie inexpliquée dans les 7 jours suivant un vaccin contenant la coqueluche : la valence coquelucheuse peut être contre-indiquée; le médecin décide d’une éventuelle alternative DT selon les recommandations tunisiennes.",
    ],
    precautionsTitle: "Précautions : report temporaire possible",
    precautionPoints: [
      "Une maladie aiguë modérée ou sévère, avec ou sans fièvre, peut justifier un report jusqu’à amélioration.",
      "Un trouble neurologique évolutif doit être évalué par un professionnel avant la vaccination.",
    ],
    notAlwaysReasonTitle: "Fausses contre-indications (ne pas repousser automatiquement)",
    notAlwaysReasonPoints: [
      "Rhume, toux ou diarrhée légère sans altération importante de l’état général.",
      "Antibiotiques seuls : ils n’empêchent généralement pas les vaccins courants; la maladie et le vaccin comptent.",
      "Eczéma, asthme, allergie non grave ou antécédents familiaux : pas automatiquement des contre-indications.",
      "Prématurité ou petit poids : pas de report automatique; le professionnel applique l’âge chronologique et les règles spécifiques, notamment à la naissance.",
      "Allaitement : n’empêche généralement pas la vaccination de bébé.",
    ],
    reactionsTitle: "MAPI — manifestations après vaccination",
    aefiNote: "Un événement apparu après une dose n’est pas automatiquement causé par le vaccin; son lien doit être évalué.",
    commonEffectsTitle: "Souvent légères et passagères",
    commonEffects: [
      "Locales : douleur, rougeur ou induration au point d’injection.",
      "Générales : fièvre modérée, irritabilité ou somnolence.",
      "Elles sont généralement brèves; demande un avis si la fièvre est élevée, persiste ou t’inquiète.",
    ],
    rareEffectsTitle: "Manifestations rares à faire évaluer",
    rareEffects: [
      "Réaction anaphylactique : rare, elle survient généralement dans les minutes suivant la dose.",
      "Convulsion ou trouble neurologique important : évaluation médicale urgente.",
      "Après le BCG, abcès local ou ganglion suppuré : contacte rapidement un professionnel.",
    ],
    careTitle: "Que faire pour les réactions légères ?",
    carePoints: [
      "Rassure bébé et propose son alimentation habituelle.",
      "Une compresse propre et fraîche sur le point d’injection peut soulager.",
      "Paracétamol pédiatrique uniquement si conseillé, à la dose adaptée à l’âge et au poids; pas en prévention sans consigne.",
      "Demande un avis médical si la fièvre est élevée, persiste ou t’inquiète.",
    ],
    urgentEffectsTitle: "Quand demander de l’aide en urgence ?",
    urgentEffects: "Difficulté à respirer, gonflement du visage ou de la gorge, convulsion ou perte de connaissance : contacte immédiatement les services d’urgence.",
    recommendationsTitle: "Nos recommandations",
    recommendations: [
      "Respecte les dates du calendrier et apporte le carnet de santé.",
      "Signale les allergies, réactions sévères antérieures, maladies en cours et traitements.",
      "Suis les consignes données par le centre après chaque dose.",
      "Note la date et le nom du vaccin dans le carnet.",
    ],
    sourcesTitle: "Sources officielles",
    sourceBase: "Calendrier national de vaccination",
    sourceUpdate: "Mise à jour ministérielle applicable depuis le 2 janvier 2026",
    sourceWho: "Pourquoi vacciner ? (OMS)",
    sourceContraindications: "Contre-indications et précautions (CDC)",
    sourceSideEffects: "Effets secondaires possibles (CDC)",
    medicalNote: "Ces repères généraux ne remplacent pas le carnet de santé ni l’avis d’un professionnel, notamment en cas de dose manquée ou de situation particulière.",
    ministry: "Ministère de la Santé tunisien",
    updateDocument: "Consulter la circulaire (PDF)",
  },
  ar: {
    back: "العودة إلى لوحة المعلومات",
    eyebrow: "الروزنامة الوطنية التونسية",
    title: "لقاحات طفلك في وقتها",
    intro: "مواعيد واضحة لمتابعة أهم مراحل تلقيح طفلك، من الولادة إلى عمر 18 شهرًا.",
    guideLabel: "دليل عملي",
    progressLink: "متابعة التلقيح",
    country: "تونس · من الولادة إلى 18 شهرًا",
    personalizedTitle: "الموعد المناسب حسب عمر طفلك",
    personalizedIntro: "مواعيد مخصصة لعمر طفلك، وفق الروزنامة التونسية.",
    rangeFrom: "ابتداءً من",
    rangeUntil: "إلى",
    age: "عمر الطفل",
    forBaby: "موعد مخصّص لـ",
    current: "المرحلة المناسبة لعمره",
    upcoming: "المرحلة القادمة في الروزنامة",
    monthPoint: "العمر المحدد",
    scheduled: "اللقاحات المقررة في الروزنامة",
    beyond: "تغطي هذه الصفحة المواعيد حتى عمر 18 شهرًا. للمواعيد اللاحقة، يُرجى مراجعة دفتر الصحة والروزنامة الرسمية.",
    seeCalendar: "عرض الروزنامة كاملة",
    calendarTitle: "الروزنامة، مرحلة بمرحلة",
    calendarIntro: "الفترات إرشادية ومحسوبة من تاريخ الميلاد، وليست حدودًا طبية. تشير علامة الصح الخضراء إلى اللقاحات المقررة، لا إلى الجرعات التي أُعطيت.",
    profileTitle: "خصصي المواعيد لطفلك",
    profileIntro: "أضيفي ملفه الشخصي لعرض المرحلة المناسبة لعمره.",
    addProfile: "إضافة ملف الطفل",
    whyTitle: "لماذا نلقّح؟",
    whyIntro: "يساعد التلقيح على حماية كل طفل والحد من انتشار الأمراض التي يمكن الوقاية منها.",
    whyItems: [
      {
        title: "حماية الطفل",
        body: "يساعد على الوقاية من بعض الأمراض الخطيرة ومضاعفاتها.",
      },
      {
        title: "الحد من انتقال العدوى",
        body: "يقلل احتمال انتقال بعض الأمراض إلى الآخرين.",
      },
      {
        title: "حماية الفئات الأكثر عرضة",
        body: "تساهم التغطية الجيدة بالتلقيح في حماية المجتمع.",
      },
    ],
    safetyTitle: "قبل التلقيح وبعده",
    contraindicationsTitle: "موانع حقيقية — نادرة",
    contraindicationsIntro: "تختلف حسب اللقاح؛ اطلبي من مختص التحقق من الحالة قبل الجرعة.",
    contraindicationPoints: [
      "تأق أو صدمة تحسسية بعد جرعة سابقة من اللقاح نفسه أو تجاه أحد مكوناته.",
      "ضعف مناعة شديد: قد يمنع بعض اللقاحات الحية مثل BCG وVPO وRR، حسب الحالة والتوصيات التونسية.",
      "اعتلال دماغي غير مفسر خلال 7 أيام بعد لقاح يحتوي على السعال الديكي: قد يمنع مكوّن السعال الديكي؛ يقرر الطبيب وحده إمكانية استعمال DT وفق التوصيات التونسية.",
    ],
    precautionsTitle: "احتياطات: قد يستدعي الأمر تأجيلًا مؤقتًا",
    precautionPoints: [
      "قد يستدعي المرض الحاد المتوسط أو الشديد، مع الحمى أو دونها، تأجيل الجرعة حتى التحسن.",
      "يجب تقييم الاضطراب العصبي المتطور من مختص قبل التلقيح.",
    ],
    notAlwaysReasonTitle: "موانع غير صحيحة غالبًا (لا تؤجلي تلقائيًا)",
    notAlwaysReasonPoints: [
      "الزكام أو السعال أو الإسهال الخفيف دون تدهور واضح في الحالة العامة.",
      "المضاد الحيوي وحده لا يمنع عادةً اللقاحات الروتينية؛ تُقيّم الحالة ونوع اللقاح.",
      "الأكزيما أو الربو أو الحساسية غير الشديدة أو وجود حساسية في العائلة لا تمنع التلقيح تلقائيًا.",
      "الخداج أو انخفاض الوزن لا يستدعيان التأجيل تلقائيًا؛ يحدد المختص التوقيت حسب العمر الزمني والقواعد الخاصة، خاصة عند الولادة.",
      "الرضاعة الطبيعية لا تمنع عادةً تلقيح الطفل.",
    ],
    reactionsTitle: "مظاهر غير مرغوبة بعد التلقيح (MAPI)",
    aefiNote: "ظهور عرض بعد الجرعة لا يثبت وحده أن اللقاح سببه؛ يجب تقييم العلاقة من مختص.",
    commonEffectsTitle: "غالبًا خفيفة ومؤقتة",
    commonEffects: [
      "موضعية: ألم أو احمرار أو تصلّب في موضع الحقن.",
      "عامة: حمّى معتدلة أو تهيّج أو نعاس.",
      "تكون غالبًا قصيرة؛ استشيري مختصًا إذا اشتدت الحمى أو استمرت أو أقلقتك.",
    ],
    rareEffectsTitle: "مظاهر نادرة تستوجب التقييم",
    rareEffects: [
      "التأق نادر، ويظهر عادةً خلال دقائق بعد الجرعة.",
      "تشنّج أو اضطراب عصبي شديد: يستوجب تقييمًا طبيًا عاجلًا.",
      "بعد لقاح BCG، يجب عرض الخراج الموضعي أو العقدة القيحية على مختص بسرعة.",
    ],
    careTitle: "ماذا نفعل عند ظهور أعراض خفيفة؟",
    carePoints: [
      "طمئني طفلك وقدّمي له غذاءه المعتاد.",
      "يمكن أن تساعد كمادة نظيفة وباردة على موضع الحقن.",
      "لا يُعطى باراسيتامول للأطفال إلا بتوصية وبجرعة تناسب العمر والوزن؛ لا تعطيه وقائيًا دون تعليمات.",
      "استشيري مختصًا إذا كانت الحمى شديدة أو مستمرة أو أثارت قلقك.",
    ],
    urgentEffectsTitle: "متى نطلب المساعدة العاجلة؟",
    urgentEffects: "صعوبة التنفس، تورّم الوجه أو الحلق، تشنّج أو فقدان الوعي: اتصلي بخدمات الطوارئ فورًا.",
    recommendationsTitle: "نصائحنا",
    recommendations: [
      "التزمي بمواعيد الروزنامة وأحضري دفتر الصحة.",
      "أخبري الفريق عن الحساسية أو التفاعلات الشديدة السابقة أو المرض الحالي أو الأدوية.",
      "اتبعي إرشادات المركز بعد كل جرعة.",
      "سجّلي تاريخ الجرعة واسم اللقاح في الدفتر.",
    ],
    sourcesTitle: "مصادر رسمية",
    sourceBase: "الروزنامة الوطنية للتلقيح",
    sourceUpdate: "التحديث الوزاري المعتمد منذ 2 جانفي 2026",
    sourceWho: "لماذا نلقّح؟ (منظمة الصحة العالمية)",
    sourceContraindications: "موانع التلقيح والاحتياطات (CDC)",
    sourceSideEffects: "الآثار الجانبية المحتملة (CDC)",
    medicalNote: "هذه المعلومات العامة لا تعوّض دفتر الصحة أو استشارة مختص، خصوصًا عند تفويت جرعة أو وجود حالة صحية خاصة.",
    ministry: "وزارة الصحة التونسية",
    updateDocument: "الاطلاع على المنشور (PDF)",
  },
} as const;

function text(value: LocalizedText, locale: "fr" | "ar") {
  return value[locale];
}

export default function VaccinationGuide({
  locale,
  babyName,
  birthDate,
  ageMonths,
  ageDays,
  ageLabel,
}: VaccinationGuideProps) {
  const copy = COPY[locale];
  const isArabic = locale === "ar";
  const BackIcon = isArabic ? ChevronRight : ChevronLeft;
  const dateFormatter = new Intl.DateTimeFormat(getLatinDigitLocale(locale), {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  const formatMilestoneRange = (index: number) => {
    if (!birthDate) return null;
    const milestone = TUNISIA_VACCINATION_CALENDAR[index];
    if (!milestone) return null;
    const range = getMilestoneDateRange(
      birthDate,
      milestone.ageMonths,
      TUNISIA_VACCINATION_CALENDAR[index + 1]?.ageMonths,
    );
    return `${copy.rangeFrom} ${dateFormatter.format(range.startDate)}${
      range.endDate ? ` ${copy.rangeUntil} ${dateFormatter.format(range.endDate)}` : ""
    }`;
  };

  const currentMilestone =
    ageMonths !== null
      ? TUNISIA_VACCINATION_CALENDAR.find(
          (milestone) =>
            milestone.ageMonths === ageMonths &&
            (milestone.ageMonths !== 0 || (ageDays !== null && ageDays <= 1)),
        ) ?? null
      : null;
  const nextMilestone =
    ageMonths === null
      ? null
      : TUNISIA_VACCINATION_CALENDAR.find((milestone) => milestone.ageMonths > ageMonths) ?? null;
  const featuredMilestone = currentMilestone ?? nextMilestone;
  const featuredIndex = featuredMilestone
    ? TUNISIA_VACCINATION_CALENDAR.findIndex(
        (milestone) => milestone.ageMonths === featuredMilestone.ageMonths,
      )
    : -1;
  const reasonIcons = [ShieldCheck, HeartPulse, UsersRound];
  const sources = [
    { href: TUNISIA_VACCINATION_SOURCES.nationalCalendar, label: `${copy.sourceBase} · ${copy.ministry}` },
    { href: TUNISIA_VACCINATION_SOURCES.latestUpdate, label: copy.sourceUpdate },
    { href: TUNISIA_VACCINATION_SOURCES.updateDocument, label: copy.updateDocument },
    { href: VACCINATION_GUIDANCE_SOURCES.whoImmunization, label: copy.sourceWho },
    { href: VACCINATION_GUIDANCE_SOURCES.cdcContraindications, label: copy.sourceContraindications },
    { href: VACCINATION_GUIDANCE_SOURCES.cdcSideEffects, label: copy.sourceSideEffects },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-sm font-bold text-sapin underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sapin"
          >
            <BackIcon size={17} aria-hidden="true" />
            {copy.back}
          </Link>
          <h1 className="mt-3 font-serif text-3xl font-semibold text-sapin sm:text-4xl">{copy.title}</h1>
          <p className="mt-2 max-w-2xl leading-7 text-encre/70">{copy.intro}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/modules/vaccines/progress"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-sapin/15 bg-white px-4 py-2 text-sm font-bold text-sapin shadow-sm transition hover:bg-aqua-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapin"
          >
            <ClipboardCheck size={18} aria-hidden="true" />
            {copy.progressLink}
          </Link>
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-aqua-soft px-4 py-2 text-sm font-bold text-sapin">
            <Baby size={18} aria-hidden="true" />
            {copy.guideLabel}
          </span>
        </div>
      </header>

      <main className="mt-7 space-y-8">
        <section
          aria-labelledby="personalized-title"
          className="relative isolate grid overflow-hidden rounded-[2rem] border border-sapin/10 bg-gradient-to-br from-white via-white to-aqua-soft shadow-doux lg:grid-cols-[1.1fr_0.9fr]"
        >
          <div className="relative z-10 p-5 sm:p-8 lg:p-10">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-sapin shadow-sm">
              <ShieldCheck size={15} aria-hidden="true" />
              {copy.country}
            </span>
            <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-sapin/70">{copy.eyebrow}</p>
            <h2 id="personalized-title" className="mt-2 max-w-xl font-serif text-2xl font-semibold leading-tight text-sapin sm:text-3xl">
              {copy.personalizedTitle}
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-7 text-encre/75">{copy.personalizedIntro}</p>

            {babyName ? (
              <div className="mt-6 rounded-3xl border border-sapin/10 bg-white/90 p-5 shadow-sm sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2 text-sm font-semibold text-encre/75">
                    <Baby size={18} className="shrink-0 text-sapin" aria-hidden="true" />
                    <span className="truncate">{copy.forBaby} <span className="text-sapin">{babyName}</span></span>
                  </div>
                  {ageLabel && (
                    <span className="rounded-full bg-aqua-soft px-3 py-1 text-xs font-bold text-sapin">
                      {copy.age}: {ageLabel}
                    </span>
                  )}
                </div>

                {featuredMilestone ? (
                  <>
                    <div className="mt-5 flex flex-wrap items-end justify-between gap-3">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wide text-emerald-700">
                          {currentMilestone ? copy.current : copy.upcoming}
                        </p>
                        <h2 className="mt-1 font-serif text-2xl font-semibold text-sapin">
                          {text(featuredMilestone.ageLabel, locale)}
                        </h2>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800">
                        <CalendarDays size={14} aria-hidden="true" />
                        {copy.monthPoint}
                      </span>
                    </div>
                    {featuredIndex >= 0 && formatMilestoneRange(featuredIndex) && (
                      <p className="mt-2 text-sm font-semibold text-sapin/80">
                        {formatMilestoneRange(featuredIndex)}
                      </p>
                    )}
                    <p className="mt-4 text-xs font-semibold text-encre/60">{copy.scheduled}</p>
                    <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                      {featuredMilestone.vaccines.map((vaccine) => (
                        <li key={vaccine.key} className="flex items-start gap-2 rounded-xl bg-emerald-50/80 px-3 py-2.5 text-sm font-medium leading-5 text-encre">
                          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-emerald-600 text-white">
                            <Check size={13} strokeWidth={3} aria-hidden="true" />
                          </span>
                          {text(vaccine.label, locale)}
                        </li>
                      ))}
                    </ul>
                    {featuredMilestone.note && (
                      <p className="mt-3 text-xs leading-5 text-encre/65">{text(featuredMilestone.note, locale)}</p>
                    )}
                  </>
                ) : (
                  <p className="mt-4 rounded-2xl bg-aqua-soft/70 p-4 text-sm leading-6 text-encre/75">{copy.beyond}</p>
                )}
              </div>
            ) : (
              <div className="mt-6 rounded-3xl border border-sapin/10 bg-white/90 p-5 shadow-sm sm:p-6">
                <h2 className="font-serif text-xl font-semibold text-sapin">{copy.profileTitle}</h2>
                <p className="mt-2 text-sm leading-6 text-encre/70">{copy.profileIntro}</p>
                <Link
                  href="/baby-profile"
                  className="mt-4 inline-flex min-h-11 items-center justify-center rounded-full bg-sapin px-5 text-sm font-bold text-white transition hover:bg-sapin-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapin"
                >
                  {copy.addProfile}
                </Link>
              </div>
            )}

            <a
              href="#vaccination-calendar"
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full px-1 text-sm font-bold text-sapin underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapin"
            >
              {copy.seeCalendar}
              <ChevronDown size={16} aria-hidden="true" />
            </a>
          </div>

          <div className="relative flex min-h-56 items-center justify-center overflow-hidden bg-aqua/45 px-8 pt-2 lg:min-h-full lg:px-5">
            <div className="absolute -end-10 -top-14 size-56 rounded-full bg-white/60 blur-2xl" aria-hidden="true" />
            <Image
              src="/images/vaccination/baby-vaccine.webp"
              alt=""
              width={420}
              height={410}
              priority
              className="relative z-10 h-auto max-h-[20rem] w-full max-w-[22rem] object-contain mix-blend-multiply"
            />
            <div className="absolute bottom-5 end-5 z-20 grid size-14 place-items-center rounded-2xl border border-white/80 bg-white/90 text-sapin shadow-md sm:bottom-8 sm:end-8">
              <Image
                src="/images/vaccination/vaccine-shield.webp"
                alt=""
                width={48}
                height={48}
                className="size-11 object-contain"
              />
            </div>
          </div>
        </section>

        <section id="vaccination-calendar" aria-labelledby="calendar-title" className="scroll-mt-6">
          <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-sapin/70">{copy.eyebrow}</p>
              <h2 id="calendar-title" className="mt-1 font-serif text-2xl font-semibold text-sapin sm:text-3xl">
                {copy.calendarTitle}
              </h2>
              <p className="mt-2 text-sm leading-6 text-encre/70">{copy.calendarIntro}</p>
            </div>
            <Image
              src="/images/vaccination/vaccine-teddy.webp"
              alt=""
              width={92}
              height={92}
              className="hidden size-20 shrink-0 object-contain sm:block"
            />
          </div>

          <ol className="space-y-3">
            {TUNISIA_VACCINATION_CALENDAR.map((milestone, index) => {
              const isCurrent = currentMilestone?.ageMonths === milestone.ageMonths;
              return (
                <li
                  key={milestone.ageMonths}
                  aria-current={isCurrent ? "step" : undefined}
                  className={`overflow-hidden rounded-3xl border p-4 shadow-sm transition-colors sm:p-5 ${
                    isCurrent
                      ? "border-emerald-300 bg-emerald-50/70"
                      : index % 2 === 0
                        ? "border-sapin/10 bg-white"
                        : "border-sapin/10 bg-aqua-soft/35"
                  }`}
                >
                  <div className={`flex flex-col gap-4 md:flex-row md:items-center ${index % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
                    <div className="flex items-center gap-3 md:w-[13rem] md:shrink-0">
                      <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white text-sapin shadow-sm">
                        <CalendarDays size={22} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-encre/55">{copy.monthPoint}</p>
                        <h3 className="font-serif text-xl font-semibold text-sapin">{text(milestone.ageLabel, locale)}</h3>
                        {birthDate && (
                          <p className="mt-1 text-xs font-semibold text-sapin/75">
                            {formatMilestoneRange(index)}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="h-px bg-sapin/10 md:hidden" aria-hidden="true" />
                    <div className="min-w-0 flex-1">
                      <ul className="grid gap-2 sm:grid-cols-2">
                        {milestone.vaccines.map((vaccine) => (
                          <li key={vaccine.key} className="flex items-start gap-2 text-sm leading-5 text-encre/85">
                            <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-700">
                              <Check size={13} strokeWidth={3} aria-hidden="true" />
                            </span>
                            <span>{text(vaccine.label, locale)}</span>
                          </li>
                        ))}
                      </ul>
                      {milestone.note && (
                        <p className="mt-3 rounded-xl bg-white/75 px-3 py-2 text-xs leading-5 text-encre/65">
                          {text(milestone.note, locale)}
                        </p>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        <section aria-labelledby="why-vaccinate-title">
          <div className="max-w-3xl">
            <h2 id="why-vaccinate-title" className="font-serif text-2xl font-semibold text-sapin sm:text-3xl">
              {copy.whyTitle}
            </h2>
            <p className="mt-2 text-sm leading-6 text-encre/70">{copy.whyIntro}</p>
          </div>
          <ul className="mt-5 grid gap-4 md:grid-cols-3">
            {copy.whyItems.map((item, index) => {
              const Icon = reasonIcons[index];
              return (
                <li key={item.title} className="rounded-3xl border border-sapin/10 bg-white p-5 shadow-sm">
                  <span className="grid size-11 place-items-center rounded-2xl bg-aqua-soft text-sapin">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-sapin">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-encre/70">{item.body}</p>
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby="vaccine-safety-title">
          <h2 id="vaccine-safety-title" className="font-serif text-2xl font-semibold text-sapin sm:text-3xl">
            {copy.safetyTitle}
          </h2>
          <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_1.05fr]">
            <div className="space-y-4">
              <article className="rounded-3xl border border-rose/20 bg-rose-soft/30 p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <Image
                    src="/images/vaccination/vaccine-no.webp"
                    alt=""
                    width={120}
                    height={110}
                    className="size-12 shrink-0 object-contain mix-blend-multiply"
                  />
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-sapin">{copy.contraindicationsTitle}</h3>
                    <p className="mt-2 text-sm leading-6 text-encre/75">{copy.contraindicationsIntro}</p>
                  </div>
                </div>
                <ul className="mt-4 space-y-3">
                  {copy.contraindicationPoints.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm leading-6 text-encre/80">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-rose" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>

              <article className="rounded-3xl border border-amber-200 bg-amber-50/75 p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <Image
                    src="/images/vaccination/vaccine-alert.webp"
                    alt=""
                    width={220}
                    height={210}
                    className="size-12 shrink-0 object-contain mix-blend-multiply"
                  />
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-sapin">{copy.precautionsTitle}</h3>
                    <ul className="mt-3 space-y-3">
                      {copy.precautionPoints.map((point) => (
                        <li key={point} className="flex items-start gap-2 text-sm leading-6 text-encre/80">
                          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-amber-700" aria-hidden="true" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>

              <article className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-5 sm:p-6">
                <div className="flex items-start gap-2">
                  <Image
                    src="/images/vaccination/check.webp"
                    alt=""
                    width={40}
                    height={40}
                    className="mt-0.5 size-9 shrink-0 object-contain"
                  />
                  <div>
                    <h3 className="font-semibold text-sapin">{copy.notAlwaysReasonTitle}</h3>
                    <ul className="mt-3 space-y-3">
                      {copy.notAlwaysReasonPoints.map((point) => (
                        <li key={point} className="flex items-start gap-2 text-sm leading-6 text-encre/80">
                          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-emerald-700" aria-hidden="true" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </div>

            <article className="rounded-3xl border border-sapin/10 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-2xl bg-aqua-soft text-sapin">
                  <Activity size={21} aria-hidden="true" />
                </span>
                <h3 className="font-serif text-lg font-semibold text-sapin">{copy.reactionsTitle}</h3>
              </div>
              <p className="mt-2 text-xs leading-5 text-encre/60">{copy.aefiNote}</p>

              <div className="mt-4 rounded-2xl bg-aqua-soft/50 p-4">
                <h4 className="font-semibold text-sapin">{copy.commonEffectsTitle}</h4>
                <ul className="mt-2 space-y-2">
                  {copy.commonEffects.map((effect) => (
                    <li key={effect} className="flex items-start gap-2 text-sm leading-6 text-encre/75">
                      <Check size={16} className="mt-1 shrink-0 text-emerald-700" aria-hidden="true" />
                      {effect}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 rounded-2xl border border-rose/20 bg-rose-soft/30 p-4">
                <h4 className="flex items-center gap-2 font-semibold text-sapin">
                  <AlertTriangle size={17} className="shrink-0 text-rose" aria-hidden="true" />
                  {copy.rareEffectsTitle}
                </h4>
                <ul className="mt-2 space-y-2">
                  {copy.rareEffects.map((effect) => (
                    <li key={effect} className="flex items-start gap-2 text-sm leading-6 text-encre/80">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-rose" aria-hidden="true" />
                      {effect}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 rounded-2xl border border-aqua/30 bg-aqua-soft/35 p-4">
                <h4 className="font-semibold text-sapin">{copy.careTitle}</h4>
                <ul className="mt-2 space-y-2">
                  {copy.carePoints.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm leading-6 text-encre/75">
                      <Check size={15} className="mt-1 shrink-0 text-sapin" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 rounded-2xl border border-rose/25 bg-rose-soft/40 p-4">
                <h4 className="flex items-center gap-2 font-semibold text-sapin">
                  <AlertTriangle size={17} className="shrink-0 text-rose" aria-hidden="true" />
                  {copy.urgentEffectsTitle}
                </h4>
                <p className="mt-2 text-sm leading-6 text-encre/80">{copy.urgentEffects}</p>
              </div>
            </article>
          </div>
        </section>

        <section aria-labelledby="vaccination-recommendations-title" className="rounded-3xl border border-sapin/10 bg-gradient-to-br from-white to-menthe-soft/50 p-5 shadow-doux sm:p-6">
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-2xl bg-white text-sapin shadow-sm">
              <ClipboardCheck size={22} aria-hidden="true" />
            </span>
            <h2 id="vaccination-recommendations-title" className="font-serif text-xl font-semibold text-sapin sm:text-2xl">
              {copy.recommendationsTitle}
            </h2>
          </div>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {copy.recommendations.map((recommendation) => (
              <li key={recommendation} className="flex items-start gap-2 rounded-2xl bg-white/80 p-4 text-sm leading-6 text-encre/80">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-emerald-600 text-white">
                  <Check size={13} strokeWidth={3} aria-hidden="true" />
                </span>
                {recommendation}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="vaccination-sources-title" className="rounded-3xl border border-sapin/10 bg-white p-5 shadow-doux sm:p-6">
          <div className="flex items-start gap-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-aqua-soft text-sapin">
              <ShieldCheck size={22} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h2 id="vaccination-sources-title" className="font-serif text-xl font-semibold text-sapin">
                {copy.sourcesTitle}
              </h2>
              <p className="mt-2 text-sm leading-6 text-encre/70">{copy.medicalNote}</p>
            </div>
          </div>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {sources.map((source) => (
              <li key={source.href}>
                <a
                  href={source.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-12 items-center justify-between gap-3 rounded-2xl bg-aqua-soft/55 px-4 py-3 text-sm font-semibold text-sapin transition hover:bg-aqua-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapin"
                >
                  <span>{source.label}</span>
                  <ExternalLink size={16} className="shrink-0" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
