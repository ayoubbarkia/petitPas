import { getTranslations, setRequestLocale } from "next-intl/server";
import { Baby, Heart } from "lucide-react";
import { requireUser } from "@/lib/auth";
import { Link } from "@/i18n/navigation";
import BabyProfileForm from "@/components/BabyProfileForm";

export default async function BabyProfilePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const user = await requireUser(locale);
  const t = await getTranslations("babyProfileForm");
  const baby = user.babies[0];
  const initialData = baby
    ? {
        name: baby.name,
        nickname: baby.nickname ?? "",
        birthDate: baby.birthDate.toISOString().slice(0, 10),
        sex: baby.sex,
      }
    : null;

  return (
    <main className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
      <Link
        href="/dashboard"
        className="inline-flex min-h-10 items-center rounded-full px-3 text-sm font-bold text-sapin transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-sapin"
      >
        ← {t("back")}
      </Link>

      <section className="mt-4 overflow-hidden rounded-[1.75rem] border border-sapin/10 bg-white shadow-doux">
        <div className="bg-gradient-to-br from-aqua-soft via-white to-rose-soft/60 p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-white text-sapin shadow-sm">
              <Baby size={30} strokeWidth={1.7} aria-hidden="true" />
            </span>
            <div>
              <p className="flex items-center gap-2 text-sm font-bold text-sapin/75">
                <Heart size={15} className="fill-rose text-rose" aria-hidden="true" />
                {t("eyebrow")}
              </p>
              <h1 className="mt-1 font-serif text-2xl font-semibold text-sapin sm:text-3xl">{t("title")}</h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-encre/70 sm:text-base">{t("description")}</p>
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-8">
          <BabyProfileForm initialData={initialData} />
        </div>
      </section>
    </main>
  );
}
