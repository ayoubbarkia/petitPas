import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import Navbar from "@/components/Navbar";
import AuthForm from "@/components/AuthForm";

export default function Page({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale(use(params).locale);
  return (
    <>
      <Navbar />
      {/* La zone remplit toute la hauteur sous la navbar : plus de bande beige en bas ni sur les côtés */}
      <main className="flex min-h-[calc(100dvh-4.5rem)]">
        <AuthForm mode="register" />
      </main>
    </>
  );
}