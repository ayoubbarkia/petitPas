import { notFound } from "next/navigation";
import {
  AlertTriangle,
  Baby,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleDot,
  ClipboardCheck,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import {
  TUNISIA_VACCINATION_CALENDAR,
  TUNISIA_VACCINATION_SOURCES,
} from "@/data/vaccination-calendar";
import CalendarReminderButton from "@/components/CalendarReminderButton";
import VaccineAppointmentForm from "@/components/VaccineAppointmentForm";
import VaccineReminderSettings from "@/components/VaccineReminderSettings";
import VaccineDoseForm from "@/components/VaccineDoseForm";
import { getLatinDigitLocale } from "@/lib/format";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import {
  getDoseTimingStatus,
  getDateKeyInTimeZone,
  getEarliestEligibleDoseDate,
  getMilestoneDateRange,
  getMilestoneDueDate,
  toDateKey,
  type DoseTimingStatus,
} from "@/lib/vaccination-dates";

const COPY = {
  fr: {
    back: "Retour au guide vaccinal",
    title: "Le parcours vaccinal de bébé",
    intro: "Un suivi simple des étapes prévues et des doses réellement enregistrées dans le carnet.",
    emptyTitle: "Ajoute le profil de bébé",
    emptyBody: "Son profil permet de calculer les périodes du calendrier.",
    addProfile: "Ajouter son profil",
    progress: "Progression du calendrier",
    dosesRecorded: "doses enregistrées",
    current: "Repère à suivre",
    overdue: "Dose passée à vérifier",
    today: "Prévu aujourd’hui",
    upcoming: "Prochaine étape",
    allDone: "Toutes les doses de ce calendrier sont enregistrées",
    rangeFrom: "À partir du",
    rangeUntil: "jusqu’au",
    appointmentDate: "Rendez-vous planifié",
    tunisiaTime: "heure de Tunisie",
    earliestDate: "Date minimale selon l’intervalle validé",
    statusDone: "Enregistré",
    statusUpcoming: "À venir",
    statusRecommended: "Période recommandée",
    statusTolerated: "Retard toléré",
    statusLateReview: "Retard à vérifier",
    statusExceeded: "Retard dépassé",
    doses: "Doses prévues",
    recordedOn: "Administré le",
    dateLabel: "Date réelle d’administration",
    appointmentInput: "Date du prochain rendez-vous",
    appointmentTimeInput: "Heure du rendez-vous (Tunisie)",
    appointmentTimeMissing: "Ajoute l’heure exacte dans le formulaire pour activer les rappels automatiques.",
    appointmentDescription: "Saisis la date et l’heure du rendez-vous données par le centre de santé. Elles servent aux rappels 48 h et 24 h avant, sans modifier le calendrier médical.",
    appointmentSave: "Planifier le rappel",
    appointmentUpdate: "Modifier le rendez-vous",
    appointmentRemove: "Effacer",
    appointmentConfirmRemove: "Effacer le rendez-vous planifié ?",
    appointmentSaved: "Rendez-vous enregistré.",
    appointmentPastDate: "Choisis une date et une heure futures.",
    appointmentNotNextDose: "Cette dose n’est plus la prochaine à planifier. Actualise la page.",
    appointmentReminderUnavailable: "Le rendez-vous est aujourd’hui ou déjà passé. Modifie-le pour recevoir les rappels automatiques.",
    save: "Enregistrer",
    update: "Modifier",
    remove: "Retirer",
    confirmRemove: "Retirer cette dose du suivi ?",
    saving: "Enregistrement…",
    saved: "Suivi mis à jour.",
    invalidDate: "Choisis une date valide.",
    futureDate: "La date ne peut pas être dans le futur.",
    invalidVaccine: "Cette dose ne figure pas dans le calendrier.",
    babyMissing: "Ajoute d’abord le profil de bébé.",
    invalidRequest: "La demande n’a pas pu être traitée. Réessaie.",
    missedNotice: "Une dose d’une étape passée n’est pas enregistrée. Vérifie le carnet de santé et demande au centre de santé de confirmer la date de rattrapage adaptée.",
    reminderTitle: "Ajouter un rappel au calendrier",
    reminderBody: "Télécharge un événement pour la prochaine étape. L’alarme est réglée 24 h avant; importe le fichier dans ton calendrier et vérifie que ses notifications sont activées.",
    reminderButton: "Télécharger le rappel calendrier",
    calendarFile: "rappel-vaccin-petit-pas.ics",
    reminderSaved: "Le fichier ajoute un événement dans ton calendrier. Les envois par e-mail ou notification téléphone se règlent ci-dessous.",
    todayReminder: "L’étape est prévue aujourd’hui : un rappel 24 h avant n’est plus possible.",
    noFutureReminder: "Aucune prochaine dose future n’est à planifier dans ce calendrier.",
    scheduleTitle: "Les étapes du calendrier",
    scheduleIntro: "Coche une dose uniquement après l’avoir confirmée dans le carnet de santé. Tu peux modifier ou retirer une date enregistrée.",
    healthNote: "Les périodes affichées sont des repères calculés depuis la date de naissance et les âges du calendrier, pas des limites médicales. En cas de dose manquée, demande conseil à un professionnel.",
    dateCalculationTitle: "Comment la période du calendrier est calculée",
    dateCalculation: "Le début est calculé en ajoutant l’âge du jalon, en mois calendaires, à la date de naissance. La fin est la veille du jalon suivant. Exemple : naissance le 31 janvier, jalon à 2 mois le 31 mars et jalon suivant à 3 mois le 30 avril : la période affichée va du 31 mars au 29 avril. Pour la dernière étape (18 mois), aucune fin n’est calculée. Cette période est un repère de calendrier seulement : elle ne constitue pas une limite médicale ni une règle de rattrapage.",
    latePolicyNotice: "Les sources tunisiennes consultées ne publient pas de marge de retard ou d’intervalle minimal par vaccin. Après le jalon prévu, le suivi indique « retard à vérifier » : cela n’annule pas une dose et ne signifie jamais qu’il faut recommencer. Demande au centre de santé le calendrier de rattrapage adapté.",
    officialSources: "Sources tunisiennes vérifiées",
    officialUpdateSource: "Mise à jour ministérielle Hépatite A (2025)",
    dosePolicySource: "Règle de rattrapage · source officielle",
    remindersTitle: "Rappels automatiques",
    remindersDescription: "Choisis les canaux souhaités. Pour un rendez-vous enregistré avec sa date et son heure, Petit Pas enverra des rappels 48 h et 24 h avant (heure de Tunisie).",
    emailChannel: "E-mail",
    pushChannel: "Notification téléphone / navigateur",
    enable: "Activer",
    disable: "Désactiver",
    working: "Mise à jour…",
    unavailable: "Ce navigateur ne permet pas les notifications push.",
    denied: "Autorisation de notification refusée dans le navigateur.",
    failed: "Impossible de mettre à jour le réglage. Réessaie.",
    preferenceSaved: "Préférence enregistrée.",
    schedule: "Les rappels automatiques nécessitent la configuration du planificateur externe en production.",
    emailUnavailable: "L’envoi e-mail n’est pas configuré sur le serveur (SMTP).",
    pushUnavailable: "Le push n’est pas configuré sur le serveur (clés VAPID).",
  },
  ar: {
    back: "العودة إلى دليل التلقيح",
    title: "مسار تلقيح طفلك",
    intro: "تابعي المراحل المقررة والجرعات التي سجّلتِها فعليًا في دفتر الصحة.",
    emptyTitle: "أضيفي ملف الطفل",
    emptyBody: "يساعد ملفه على حساب الفترات الواردة في الروزنامة.",
    addProfile: "إضافة ملف الطفل",
    progress: "التقدم في الروزنامة",
    dosesRecorded: "جرعات مسجلة",
    current: "الموعد الذي ينبغي متابعته",
    overdue: "جرعة سابقة للتحقق",
    today: "موعدها اليوم",
    upcoming: "المرحلة القادمة",
    allDone: "تم تسجيل جميع جرعات هذه الروزنامة",
    rangeFrom: "ابتداءً من",
    rangeUntil: "إلى",
    appointmentDate: "الموعد المخطط",
    tunisiaTime: "بتوقيت تونس",
    earliestDate: "أقرب موعد وفق الفاصل المعتمد",
    statusDone: "مسجلة",
    statusUpcoming: "قادمة",
    statusRecommended: "الفترة الموصى بها",
    statusTolerated: "تأخر مسموح به",
    statusLateReview: "تأخر يحتاج إلى مراجعة",
    statusExceeded: "تجاوز التأخير الحد المسموح",
    doses: "الجرعات المقررة",
    recordedOn: "أُعطيت بتاريخ",
    dateLabel: "تاريخ إعطاء الجرعة",
    appointmentInput: "تاريخ الموعد القادم",
    appointmentTimeInput: "وقت الموعد (توقيت تونس)",
    appointmentTimeMissing: "أضيفي وقت الموعد المحدد في الاستمارة لتفعيل التذكيرات التلقائية.",
    appointmentDescription: "أدخلي تاريخ ووقت الموعد المحدد من المركز الصحي. يُستخدمان لإرسال تذكيرين قبل 48 و24 ساعة، ولا يغيّران الروزنامة الطبية.",
    appointmentSave: "تخطيط التذكير",
    appointmentUpdate: "تعديل الموعد",
    appointmentRemove: "مسح",
    appointmentConfirmRemove: "هل تريدين مسح الموعد المخطط؟",
    appointmentSaved: "تم حفظ الموعد.",
    appointmentPastDate: "اختاري تاريخًا ووقتًا في المستقبل.",
    appointmentNotNextDose: "لم تعد هذه الجرعة التالية للتخطيط. حدّثي الصفحة.",
    appointmentReminderUnavailable: "الموعد اليوم أو مضى بالفعل. عدّليه لاستلام التذكيرات التلقائية.",
    save: "تسجيل",
    update: "تعديل",
    remove: "إزالة",
    confirmRemove: "هل تريدين إزالة هذه الجرعة من المتابعة؟",
    saving: "جارٍ التسجيل…",
    saved: "تم تحديث المتابعة.",
    invalidDate: "اختاري تاريخًا صحيحًا.",
    futureDate: "لا يمكن أن يكون التاريخ في المستقبل.",
    invalidVaccine: "هذه الجرعة غير موجودة في الروزنامة.",
    babyMissing: "أضيفي ملف الطفل أولًا.",
    invalidRequest: "تعذرت معالجة الطلب. حاولي مجددًا.",
    missedNotice: "توجد جرعة من مرحلة سابقة غير مسجلة. تحققي من دفتر الصحة واطلبي من المركز الصحي تأكيد موعد التدارك المناسب.",
    reminderTitle: "إضافة تذكير إلى التقويم",
    reminderBody: "حمّلي موعد المرحلة القادمة. تم ضبط التنبيه قبل 24 ساعة؛ استوردي الملف إلى تطبيق التقويم وتأكدي من تفعيل إشعاراته.",
    reminderButton: "تحميل تذكير التقويم",
    calendarFile: "rappel-vaccin-petit-pas.ics",
    reminderSaved: "يضيف الملف موعدًا إلى تطبيق التقويم. يمكن إعداد إرسال البريد أو إشعارات الهاتف أدناه.",
    todayReminder: "موعد المرحلة اليوم؛ لم يعد ممكنًا ضبط تنبيه قبل 24 ساعة.",
    noFutureReminder: "لا توجد جرعة مستقبلية تالية للتخطيط لها في هذه الروزنامة.",
    scheduleTitle: "مراحل الروزنامة",
    scheduleIntro: "سجّلي الجرعة بعد التأكد منها في دفتر الصحة فقط. يمكنك تعديل التاريخ المسجل أو إزالته.",
    healthNote: "الفترات المعروضة إرشادية ومحسوبة من تاريخ الميلاد وأعمار الروزنامة، وليست حدودًا طبية. عند تفويت جرعة، استشيري مختصًا.",
    dateCalculationTitle: "كيف تُحسب فترة الروزنامة؟",
    dateCalculation: "يُحسب البدء بإضافة عمر المرحلة بالأشهر التقويمية إلى تاريخ الميلاد، وتنتهي الفترة في اليوم السابق للمرحلة التالية. مثال: مولود في 31 جانفي، مرحلة الشهرين تبدأ في 31 مارس والمرحلة التالية في 30 أفريل؛ فتُعرض الفترة من 31 مارس إلى 29 أفريل. لا تُحسب نهاية للمرحلة الأخيرة (18 شهرًا). هذه الفترة مرجع للروزنامة فقط وليست حدًا طبيًا أو قاعدة للتدارك.",
    latePolicyNotice: "المصادر التونسية التي تم التحقق منها لا تحدد هامش تأخير أو فاصلًا أدنى لكل لقاح. بعد المرحلة المحددة تظهر عبارة «تأخر يحتاج إلى مراجعة»؛ وهذا لا يلغي الجرعة ولا يعني إعادة الروزنامة. استشيري المركز الصحي لوضع خطة تدارك مناسبة.",
    officialSources: "المصادر التونسية التي تم التحقق منها",
    officialUpdateSource: "التحديث الوزاري لجدول التهاب الكبد أ (2025)",
    dosePolicySource: "قاعدة التدارك · مصدر رسمي",
    remindersTitle: "تذكيرات تلقائية",
    remindersDescription: "اختاري قنوات التذكير. للموعد المسجل بتاريخه ووقته، يرسل Petit Pas تذكيرين قبل 48 و24 ساعة بتوقيت تونس.",
    emailChannel: "البريد الإلكتروني",
    pushChannel: "إشعار الهاتف أو المتصفح",
    enable: "تفعيل",
    disable: "إيقاف",
    working: "جارٍ التحديث…",
    unavailable: "هذا المتصفح لا يدعم الإشعارات الفورية.",
    denied: "تم رفض إذن الإشعارات في المتصفح.",
    failed: "تعذر تحديث الإعداد. حاولي مجددًا.",
    preferenceSaved: "تم حفظ التفضيل.",
    schedule: "تتطلب التذكيرات التلقائية إعداد خدمة جدولة خارجية في بيئة الإنتاج.",
    emailUnavailable: "إرسال البريد غير مهيأ على الخادم (SMTP).",
    pushUnavailable: "الإشعارات الفورية غير مهيأة على الخادم (مفاتيح VAPID).",
  },
} as const;

export default async function VaccineProgressPage({
  params,
}: {
  params: Promise<{ locale: string; module: string }>;
}) {
  const { locale: requestedLocale, module } = await params;
  if (module !== "vaccines") notFound();

  const locale = requestedLocale === "ar" ? "ar" : "fr";
  const copy = COPY[locale];
  const user = await requireUser(locale);
  const baby = user.babies[0] ?? null;
  const BackIcon = locale === "ar" ? ChevronRight : ChevronLeft;
  const today = new Date();
  const todayText = getDateKeyInTimeZone(today, "Africa/Tunis");
  const todayDate = new Date(`${todayText}T00:00:00.000Z`);
  const dateFormatter = new Intl.DateTimeFormat(getLatinDigitLocale(locale), {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  const formatDateRange = (range: { startDate: Date; endDate: Date | null }) =>
    `${copy.rangeFrom} ${dateFormatter.format(range.startDate)}${
      range.endDate ? ` ${copy.rangeUntil} ${dateFormatter.format(range.endDate)}` : ""
    }`;

  if (!baby) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <Link href="/modules/vaccines" className="inline-flex items-center gap-2 text-sm font-bold text-sapin underline-offset-4 hover:underline">
          <BackIcon size={17} aria-hidden="true" />
          {copy.back}
        </Link>
        <section className="mt-6 rounded-[2rem] border border-sapin/10 bg-white p-6 text-center shadow-doux sm:p-10">
          <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-aqua-soft text-sapin">
            <Baby size={28} aria-hidden="true" />
          </span>
          <h1 className="mt-4 font-serif text-2xl font-semibold text-sapin">{copy.emptyTitle}</h1>
          <p className="mt-2 text-sm leading-6 text-encre/70">{copy.emptyBody}</p>
          <Link href="/baby-profile" className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-sapin px-5 text-sm font-bold text-white hover:bg-sapin-dark">
            {copy.addProfile}
          </Link>
        </section>
      </main>
    );
  }

  const records = await db.vaccination.findMany({
    where: { babyId: baby.id },
    select: { vaccineKey: true, doneAt: true },
  });
  const scheduledKeys = new Set(
    TUNISIA_VACCINATION_CALENDAR.flatMap((milestone) =>
      milestone.vaccines.map((vaccine) => vaccine.key),
    ),
  );
  const completedRecords = records.filter(
    (record): record is typeof record & { doneAt: Date } =>
      record.doneAt !== null && scheduledKeys.has(record.vaccineKey),
  );
  const completedDates = new Map(
    completedRecords.map((record) => [record.vaccineKey, record.doneAt]),
  );
  const timeline = TUNISIA_VACCINATION_CALENDAR.map((milestone, index) => {
    const nextMilestone = TUNISIA_VACCINATION_CALENDAR[index + 1];
    const dateRange = getMilestoneDateRange(
      baby.birthDate,
      milestone.ageMonths,
      nextMilestone?.ageMonths,
    );
    const date = dateRange.startDate;
    const dateText = toDateKey(date);
    const vaccines = milestone.vaccines.map((vaccine) => {
      const administeredAt = completedDates.get(vaccine.key) ?? null;
      const previousDoseDate = vaccine.catchUpPolicy?.minimumInterval
        ? completedDates.get(vaccine.catchUpPolicy.minimumInterval.vaccineKey) ?? null
        : null;
      const eligibleDate = administeredAt
        ? null
        : getEarliestEligibleDoseDate({
            vaccine,
            birthDate: baby.birthDate,
            recommendedAgeMonths: milestone.ageMonths,
            dueDate: date,
            previousDoseDate,
          });
      return {
        ...vaccine,
        administeredAt,
        eligibleDate,
        timingStatus: administeredAt
          ? null
          : getDoseTimingStatus({
              vaccine,
              birthDate: baby.birthDate,
              dueDate: date,
              recommendedAgeMonths: milestone.ageMonths,
              today: todayDate,
              previousDoseDate,
            }),
      };
    });
    return {
      milestone,
      date,
      dateText,
      dateRange,
      vaccines,
      complete: vaccines.every((vaccine) => vaccine.administeredAt !== null),
      hasPending: vaccines.some((vaccine) => vaccine.administeredAt === null),
    };
  });
  const overdue = timeline.find((entry) => entry.dateText < todayText && entry.hasPending) ?? null;
  const dueToday = timeline.find((entry) => entry.dateText === todayText && entry.hasPending) ?? null;
  const firstPendingDose = timeline
    .flatMap((entry) =>
      entry.vaccines
        .filter((vaccine) => vaccine.administeredAt === null)
        .map((vaccine) => ({ entry, vaccine })),
    )[0] ?? null;
  const nextEligibleDose = timeline
    .flatMap((entry) =>
      entry.vaccines.flatMap((vaccine) => {
        const eligibleDate = vaccine.eligibleDate;
        if (
          vaccine.administeredAt !== null ||
          !eligibleDate ||
          toDateKey(eligibleDate) <= todayText ||
          vaccine.timingStatus === "needs-clinical-review" ||
          vaccine.timingStatus === "exceeded-delay"
        ) {
          return [];
        }
        return [{ entry, dueDate: eligibleDate }];
      }),
    )
    .sort((left, right) => left.dueDate.getTime() - right.dueDate.getTime())[0] ?? null;
  const calculatedNextFuture = nextEligibleDose
    ? {
        ...nextEligibleDose.entry,
        date: nextEligibleDose.dueDate,
        dateText: toDateKey(nextEligibleDose.dueDate),
        vaccines: nextEligibleDose.entry.vaccines.filter(
          (vaccine) =>
            vaccine.administeredAt === null &&
            vaccine.eligibleDate !== null &&
            toDateKey(vaccine.eligibleDate) === toDateKey(nextEligibleDose.dueDate),
        ),
      }
    : null;
  const plannedVaccineKey = baby.nextVaccineKey;
  const plannedVaccineDate = baby.nextVaccineDate;
  const plannedAppointment = plannedVaccineKey && plannedVaccineDate
    ? timeline.flatMap((entry) => {
        const vaccine = entry.vaccines.find(
          (item) => item.key === plannedVaccineKey && item.administeredAt === null,
        );
        return vaccine
          ? [{
              ...entry,
              date: plannedVaccineDate,
              dateText: toDateKey(plannedVaccineDate),
              vaccines: [vaccine],
            }]
          : [];
      })[0] ?? null
    : null;
  const nextFuture = plannedAppointment ?? calculatedNextFuture;
  const appointmentVaccine =
    plannedAppointment?.vaccines[0] ?? firstPendingDose?.vaccine ?? null;
  const appointmentSuggestedDate =
    plannedAppointment?.dateText ??
    (!overdue && !dueToday && appointmentVaccine?.eligibleDate
      ? toDateKey(appointmentVaccine.eligibleDate)
      : "");
  const active = plannedAppointment ?? overdue ?? dueToday ?? nextFuture;
  const completedCount = completedDates.size;
  const totalCount = timeline.reduce((count, entry) => count + entry.vaccines.length, 0);
  const percentage = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);
  const reminderAllowed =
    nextFuture !== null &&
    nextFuture.dateText > todayText &&
    (plannedAppointment !== null || (!overdue && !dueToday));
  const localeLabels = {
    date: copy.dateLabel,
    save: copy.save,
    update: copy.update,
    remove: copy.remove,
    confirmRemove: copy.confirmRemove,
    saving: copy.saving,
    saved: copy.saved,
    invalidDate: copy.invalidDate,
    futureDate: copy.futureDate,
    invalidVaccine: copy.invalidVaccine,
    babyMissing: copy.babyMissing,
    invalidRequest: copy.invalidRequest,
  };
  const pendingVaccineNames = nextFuture?.vaccines
    .map((vaccine) => vaccine.label[locale])
    .join(", ");
  const appointmentLabels = {
    date: copy.appointmentInput,
    time: copy.appointmentTimeInput,
    description: copy.appointmentDescription,
    save: copy.appointmentSave,
    update: copy.appointmentUpdate,
    remove: copy.appointmentRemove,
    confirmRemove: copy.appointmentConfirmRemove,
    saving: copy.saving,
    saved: copy.appointmentSaved,
    invalidDate: copy.invalidDate,
    pastDate: copy.appointmentPastDate,
    invalidVaccine: copy.invalidVaccine,
    notNextDose: copy.appointmentNotNextDose,
    babyMissing: copy.babyMissing,
    invalidRequest: copy.invalidRequest,
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link href="/modules/vaccines" className="inline-flex items-center gap-2 text-sm font-bold text-sapin underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sapin">
            <BackIcon size={17} aria-hidden="true" />
            {copy.back}
          </Link>
          <h1 className="mt-3 font-serif text-3xl font-semibold text-sapin sm:text-4xl">{copy.title}</h1>
          <p className="mt-2 max-w-2xl leading-7 text-encre/70">{copy.intro}</p>
        </div>
        <span className="inline-flex w-fit items-center gap-2 rounded-full bg-aqua-soft px-4 py-2 text-sm font-bold text-sapin">
          <Baby size={18} aria-hidden="true" />
          {baby.name}
        </span>
      </header>

      <aside className="mt-5 rounded-2xl border border-sapin/10 bg-white p-4 text-sm leading-6 text-encre/75">
        <h2 className="font-semibold text-sapin">{copy.dateCalculationTitle}</h2>
        <p className="mt-1">{copy.dateCalculation}</p>
        <p className="mt-3 text-xs leading-5 text-encre/65">{copy.latePolicyNotice}</p>
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-sapin">
          <a href={TUNISIA_VACCINATION_SOURCES.nationalCalendar} target="_blank" rel="noreferrer" className="underline underline-offset-2">
            {copy.officialSources} · CNV 2020
          </a>
          <a href={TUNISIA_VACCINATION_SOURCES.latestUpdate} target="_blank" rel="noreferrer" className="underline underline-offset-2">
            {copy.officialUpdateSource}
          </a>
        </div>
      </aside>

      <section aria-label={copy.progress} className="mt-7 rounded-[2rem] border border-sapin/10 bg-gradient-to-br from-white to-aqua-soft/70 p-5 shadow-doux sm:p-7">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-sapin/70">{copy.progress}</p>
            <p className="mt-2 font-serif text-2xl font-semibold text-sapin">
              {completedCount} <span className="text-base font-medium text-encre/60">/ {totalCount} {copy.dosesRecorded}</span>
            </p>
          </div>
          <span className="text-2xl font-bold text-sapin">{percentage}%</span>
        </div>
        <div
          className="mt-4 h-3 overflow-hidden rounded-full bg-sapin/10"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={totalCount}
          aria-valuenow={completedCount}
          aria-label={copy.progress}
        >
          <div className="h-full rounded-full bg-emerald-600 transition-all" style={{ width: `${percentage}%` }} />
        </div>

        {overdue && (
          <p role="status" className="mt-5 flex items-start gap-2 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
            <AlertTriangle size={19} className="mt-0.5 shrink-0" aria-hidden="true" />
            {copy.missedNotice}
          </p>
        )}

        {active ? (
          <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="rounded-2xl border border-white/80 bg-white/80 p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-emerald-800">
                {plannedAppointment
                  ? copy.appointmentDate
                  : overdue
                    ? copy.overdue
                    : dueToday
                      ? copy.today
                      : copy.current}
              </p>
              <h2 className="mt-1 font-serif text-xl font-semibold text-sapin">
                {active.milestone.ageLabel[locale]}
              </h2>
              <p className="mt-1 text-sm text-encre/65">
                {plannedAppointment
                  ? `${copy.appointmentDate}: ${dateFormatter.format(active.date)} · ${
                      baby.nextVaccineTime
                        ? `${baby.nextVaccineTime} (${copy.tunisiaTime})`
                        : copy.appointmentTimeMissing
                    }`
                  : formatDateRange(active.dateRange)}
              </p>
            </div>
            {nextFuture || appointmentVaccine ? (
              <div className="space-y-2 lg:w-80">
                {reminderAllowed && nextFuture && pendingVaccineNames ? (
                  <>
                    <CalendarReminderButton
                      date={nextFuture.dateText}
                      title={`${baby.name} — ${nextFuture.milestone.ageLabel[locale]}`}
                      description={`${pendingVaccineNames}. ${copy.healthNote}`}
                      filename={copy.calendarFile}
                      eventId={`vaccination-${nextFuture.milestone.ageMonths}-${nextFuture.dateText}`}
                      label={copy.reminderButton}
                    />
                    <p className="max-w-sm text-xs leading-5 text-encre/60">{copy.reminderSaved}</p>
                  </>
                ) : (
                  <p className="max-w-sm text-xs leading-5 text-encre/60">
                    {plannedAppointment
                      ? copy.appointmentReminderUnavailable
                      : overdue
                        ? copy.noFutureReminder
                        : copy.todayReminder}
                  </p>
                )}
                {appointmentVaccine && (
                  <VaccineAppointmentForm
                    vaccineKey={appointmentVaccine.key}
                    suggestedDate={appointmentSuggestedDate}
                    scheduledDate={plannedAppointment?.dateText ?? null}
                    scheduledTime={baby.nextVaccineTime}
                    today={todayText}
                    labels={appointmentLabels}
                  />
                )}
              </div>
            ) : null}
          </div>
        ) : (
          <p className="mt-5 flex items-center gap-2 rounded-2xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-900">
            <Check size={18} aria-hidden="true" />
            {copy.allDone}
          </p>
        )}
      </section>

      <VaccineReminderSettings
        email={user.email}
        emailAvailable={Boolean(process.env.SMTP_HOST)}
        schedulerConfigured={process.env.REMINDER_SCHEDULER_ENABLED === "true"}
        emailEnabled={user.vaccineEmailReminders}
        pushEnabled={user.vaccinePushReminders}
        vapidPublicKey={process.env.VAPID_PUBLIC_KEY ?? null}
        labels={{
          title: copy.remindersTitle,
          description: copy.remindersDescription,
          email: copy.emailChannel,
          push: copy.pushChannel,
          enable: copy.enable,
          disable: copy.disable,
          working: copy.working,
          unavailable: copy.unavailable,
          denied: copy.denied,
          failed: copy.failed,
          saved: copy.preferenceSaved,
          schedule: copy.schedule,
          emailUnavailable: copy.emailUnavailable,
          pushUnavailable: copy.pushUnavailable,
        }}
      />

      <section aria-labelledby="vaccine-timeline-title" className="mt-9">
        <div className="mb-5">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-2xl bg-aqua-soft text-sapin">
              <ClipboardCheck size={21} aria-hidden="true" />
            </span>
            <h2 id="vaccine-timeline-title" className="font-serif text-2xl font-semibold text-sapin sm:text-3xl">
              {copy.scheduleTitle}
            </h2>
          </div>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-encre/70">{copy.scheduleIntro}</p>
        </div>

        <ol className="relative space-y-4 before:absolute before:bottom-5 before:start-5 before:top-5 before:w-0.5 before:bg-sapin/15">
          {timeline.map((entry) => {
            const isOverdue = entry.dateText < todayText && entry.hasPending;
            const isToday = entry.dateText === todayText && entry.hasPending;
            const isCurrent = active?.milestone.ageMonths === entry.milestone.ageMonths;
            const timingStatuses = entry.vaccines
              .map((vaccine) => vaccine.timingStatus)
              .filter((status): status is DoseTimingStatus => status !== null);
            const hasTimingStatus = (status: DoseTimingStatus) =>
              timingStatuses.includes(status);
            const status = entry.complete
              ? copy.statusDone
              : hasTimingStatus("exceeded-delay")
                ? copy.statusExceeded
                : hasTimingStatus("needs-clinical-review")
                ? copy.statusLateReview
                : hasTimingStatus("tolerated-delay")
                  ? copy.statusTolerated
                  : isToday
                  ? copy.statusRecommended
                  : copy.statusUpcoming;

            return (
              <li
                key={entry.milestone.ageMonths}
                aria-current={isCurrent ? "step" : undefined}
                className="relative ps-14"
              >
                <span className={`absolute start-0 top-4 grid size-10 place-items-center rounded-full border-4 border-white shadow-sm ${
                  entry.complete
                    ? "bg-emerald-600 text-white"
                    : isOverdue
                      ? "bg-amber-100 text-amber-800"
                      : isCurrent
                        ? "bg-sapin text-white"
                        : "bg-aqua-soft text-sapin"
                }`}>
                  {entry.complete ? <Check size={18} aria-hidden="true" /> : isOverdue ? <AlertTriangle size={17} aria-hidden="true" /> : isCurrent ? <CircleDot size={18} aria-hidden="true" /> : <CalendarDays size={17} aria-hidden="true" />}
                </span>
                <article className={`rounded-3xl border p-4 shadow-sm sm:p-5 ${
                  isCurrent ? "border-sapin/25 bg-aqua-soft/40" : "border-sapin/10 bg-white"
                }`}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-encre/55">{formatDateRange(entry.dateRange)}</p>
                      <h3 className="mt-1 font-serif text-xl font-semibold text-sapin">
                        {entry.milestone.ageLabel[locale]}
                      </h3>
                    </div>
                    <span className={`rounded-full px-3 py-1 text-xs font-bold ${
                      entry.complete
                        ? "bg-emerald-100 text-emerald-800"
                        : isOverdue
                          ? "bg-amber-100 text-amber-900"
                          : isCurrent
                            ? "bg-sapin text-white"
                            : "bg-aqua-soft text-sapin"
                    }`}>
                      {status}
                    </span>
                  </div>
                  <ul className="mt-4 grid gap-3 lg:grid-cols-2">
                    {entry.vaccines.map((vaccine) => (
                      <li key={vaccine.key} className="rounded-2xl border border-sapin/10 bg-white/90 p-3">
                        <div className="flex items-start gap-2">
                          <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${
                            vaccine.administeredAt ? "bg-emerald-100 text-emerald-700" : "bg-sapin/5 text-sapin/45"
                          }`}>
                            {vaccine.administeredAt ? <Check size={13} strokeWidth={3} aria-hidden="true" /> : <CircleDot size={13} aria-hidden="true" />}
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold leading-5 text-encre">{vaccine.label[locale]}</p>
                            {vaccine.timingStatus && (
                              <p className="mt-1 text-xs font-semibold text-sapin/75">
                                {vaccine.timingStatus === "upcoming"
                                  ? copy.statusUpcoming
                                  : vaccine.timingStatus === "recommended"
                                    ? copy.statusRecommended
                                    : vaccine.timingStatus === "tolerated-delay"
                                      ? copy.statusTolerated
                                      : vaccine.timingStatus === "exceeded-delay"
                                        ? copy.statusExceeded
                                        : copy.statusLateReview}
                              </p>
                            )}
                            {vaccine.eligibleDate &&
                              toDateKey(vaccine.eligibleDate) !== entry.dateText && (
                                <p className="mt-1 text-xs text-encre/60">
                                  {copy.earliestDate}: {dateFormatter.format(vaccine.eligibleDate)}
                                </p>
                              )}
                            {vaccine.catchUpPolicy && (
                              <a
                                href={vaccine.catchUpPolicy.source.url}
                                target="_blank"
                                rel="noreferrer"
                                className="mt-1 inline-block text-xs font-semibold text-sapin underline underline-offset-2"
                              >
                                {copy.dosePolicySource}
                              </a>
                            )}
                            {vaccine.administeredAt && (
                              <p className="mt-1 text-xs text-emerald-800">
                                {copy.recordedOn}: {dateFormatter.format(vaccine.administeredAt)}
                              </p>
                            )}
                          </div>
                        </div>
                        <VaccineDoseForm
                          vaccineKey={vaccine.key}
                          administeredAt={vaccine.administeredAt ? toDateKey(vaccine.administeredAt) : null}
                          birthDate={toDateKey(baby.birthDate)}
                          today={todayText}
                          labels={localeLabels}
                        />
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            );
          })}
        </ol>
        <p className="mt-5 rounded-2xl border border-sapin/10 bg-white p-4 text-xs leading-5 text-encre/65">
          {copy.healthNote}
        </p>
      </section>
    </main>
  );
}
