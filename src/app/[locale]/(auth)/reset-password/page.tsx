import { setRequestLocale } from "next-intl/server";
import Navbar from "@/components/Navbar";
import ResetPasswordForm from "@/components/ResetPasswordForm";

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Navbar />
      <main className="flex min-h-[calc(100dvh-4.5rem)]">
        <ResetPasswordForm />
      </main>
    </>
  );
}