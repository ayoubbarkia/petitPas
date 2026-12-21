import { setRequestLocale } from "next-intl/server";
import HygieneGuide from "@/components/HygieneGuide";

export default async function VetementsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ context?: string | string[] }>;
}) {
  const [{ locale }, { context }] = await Promise.all([params, searchParams]);
  setRequestLocale(locale);

  const initialContext = context === "diaper" || context === "sitzBath" ? context : "care";
  return <HygieneGuide initialContext={initialContext} />;
}
