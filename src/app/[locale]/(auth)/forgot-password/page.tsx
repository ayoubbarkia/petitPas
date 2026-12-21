import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import Navbar from "@/components/Navbar";
import ForgotPasswordForm from "@/components/ForgotPasswordForm";

export default function Page({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale(use(params).locale);
  return (
    <>
      <Navbar />
      <main className="flex min-h-[calc(100dvh-4.5rem)]">
        <ForgotPasswordForm />
      </main>
    </>
  );
}