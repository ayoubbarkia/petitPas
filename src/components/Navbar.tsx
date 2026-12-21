import { useTranslations } from "next-intl";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import LanguageSwitcher from "./LanguageSwitcher";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const t = useTranslations("nav");
  const b = useTranslations("brand");
  return (
    <header className="sticky top-0 z-30 border-b border-sapin/10 bg-creme/90 backdrop-blur">
      <nav className="relative mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2 font-serif text-xl font-semibold text-sapin sm:text-2xl">
          <Image
            src="/images/logo.png"
            alt=""
            width={48}
            height={48}
            sizes="(max-width: 640px) 40px, 48px"
            className="size-10 object-contain sm:size-12"
            priority
          />
          <span>{b("name")}</span>
        </Link>

        <div className="hidden items-center gap-7 text-base font-semibold lg:flex">
          <Link href="/#features" className="hover:text-sapin">{t("features")}</Link>
          <Link href="/#how" className="hover:text-sapin">{t("how")}</Link>
          <Link href="/#benefits" className="hover:text-sapin">{t("benefits")}</Link>
          <Link href="/#faq" className="hover:text-sapin">{t("faq")}</Link>
        </div>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <Link href="/login" className="hidden px-3 py-2 text-base font-semibold lg:block">{t("login")}</Link>
          <Link href="/register" className="bouton hidden !min-h-11 !px-5 !py-2 text-base sm:inline-flex">{t("register")}</Link>
          <MobileMenu />
        </div>
      </nav>
    </header>
  );
}
