"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Baby,
  Bell,
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  X,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { Link, usePathname } from "@/i18n/navigation";
import { FEATURES } from "@/data/features";
import { APP_MODULE_HREFS } from "@/lib/app-modules";
import LanguageSwitcher from "@/components/LanguageSwitcher";

type AppShellProps = {
  account: { name: string; email: string };
  logoutAction: (formData: FormData) => void | Promise<void>;
  children: ReactNode;
};

type SidebarProps = {
  collapsed: boolean;
  mobile?: boolean;
  onToggle?: () => void;
  onNavigate?: () => void;
  onClose?: () => void;
  pathname: string;
};

function Sidebar({
  collapsed,
  mobile = false,
  onToggle,
  onNavigate,
  onClose,
  pathname,
}: SidebarProps) {
  const t = useTranslations("dashboard");
  const featureNames = useTranslations("features");
  const brand = useTranslations("brand");
  const locale = useLocale();
  const isRtl = locale === "ar";

  return (
    <div className="flex h-full flex-col">
      <div className={`flex h-20 items-center justify-between ${collapsed ? "px-3" : "px-5"}`}>
        <Link
          href="/dashboard"
          onClick={onNavigate}
          className="flex min-w-0 items-center gap-3 text-sapin"
          aria-label={brand("name")}
        >
          <span className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-2xl bg-white shadow-sm">
            <Image
              src="/images/logo.png"
              alt=""
              width={48}
              height={48}
              sizes="48px"
              className="size-12 object-contain"
            />
          </span>
          {!collapsed && <span className="truncate font-serif text-lg font-bold">{brand("name")}</span>}
        </Link>
        {mobile ? (
          <button
            type="button"
            onClick={onClose}
            className="grid size-10 place-items-center rounded-xl text-sapin transition hover:bg-menthe-soft"
            aria-label={t("closeSidebar")}
          >
            <X size={20} aria-hidden="true" />
          </button>
        ) : (
          onToggle && (
            <button
              type="button"
              onClick={onToggle}
              className="grid size-9 place-items-center rounded-xl text-sapin transition hover:bg-menthe-soft"
              aria-label={collapsed ? t("expandSidebar") : t("collapseSidebar")}
              title={collapsed ? t("expandSidebar") : t("collapseSidebar")}
            >
              {collapsed ? <PanelLeftOpen size={19} aria-hidden="true" /> : <PanelLeftClose size={19} aria-hidden="true" />}
            </button>
          )
        )}
      </div>

      <nav className="flex-1 overflow-y-auto px-3 pb-5" aria-label={t("navigation")}>
        {!collapsed && (
          <p className="px-3 pb-2 pt-3 text-xs font-bold uppercase tracking-[0.14em] text-encre/50">
            {t("navigation")}
          </p>
        )}
        <Link
          href="/dashboard"
          onClick={onNavigate}
          aria-current={pathname === "/dashboard" ? "page" : undefined}
          title={collapsed ? t("dashboardLink") : undefined}
          className={`mb-1 flex min-h-11 items-center gap-3 rounded-xl px-3 font-semibold transition ${
            pathname === "/dashboard" ? "bg-sapin text-white shadow-doux" : "text-encre/80 hover:bg-menthe-soft"
          } ${collapsed ? "justify-center" : ""}`}
        >
          <LayoutDashboard size={19} aria-hidden="true" />
          {!collapsed && <span>{t("dashboardLink")}</span>}
        </Link>
        <Link
          href="/baby-profile"
          onClick={onNavigate}
          aria-current={pathname === "/baby-profile" ? "page" : undefined}
          title={collapsed ? t("babyProfile") : undefined}
          className={`mb-1 flex min-h-11 items-center gap-3 rounded-xl px-3 font-semibold transition ${
            pathname === "/baby-profile" ? "bg-sapin text-white shadow-doux" : "text-encre/80 hover:bg-menthe-soft"
          } ${collapsed ? "justify-center" : ""}`}
        >
          <Baby size={19} aria-hidden="true" />
          {!collapsed && <span>{t("babyProfile")}</span>}
        </Link>

        {!collapsed && (
          <p className="px-3 pb-2 pt-6 text-xs font-bold uppercase tracking-[0.14em] text-encre/50">
            {t("modules")}
          </p>
        )}
        <ul className="space-y-1">
          {FEATURES.map((feature) => {
            const href = APP_MODULE_HREFS[feature.key];
            const active = pathname === href || pathname.startsWith(`${href}/`);
            const Icon = feature.Icon;
            const label = featureNames(feature.key);

            return (
              <li key={feature.key}>
                <Link
                  href={href}
                  onClick={onNavigate}
                  aria-current={active ? "page" : undefined}
                  title={collapsed ? label : undefined}
                  className={`flex min-h-11 items-center gap-3 rounded-xl px-3 font-medium transition ${
                    active ? "bg-aqua-soft text-sapin" : "text-encre/75 hover:bg-menthe-soft"
                  } ${collapsed ? "justify-center" : ""}`}
                >
                  <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
                  {!collapsed && <span className="min-w-0 flex-1 truncate">{label}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {!collapsed && (
        <div className="border-t border-sapin/10 p-4">
          <p className="font-serif font-semibold text-sapin">{brand("name")}</p>
          <p className="mt-1 text-xs leading-5 text-encre/60">{brand("tagline")}</p>
        </div>
      )}
    </div>
  );
}

export default function AppShell({ account, logoutAction, children }: AppShellProps) {
  const t = useTranslations("dashboard");
  const nav = useTranslations("nav");
  const brand = useTranslations("brand");
  const featureNames = useTranslations("features");
  const pathname = usePathname();
  const locale = useLocale();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openPanel, setOpenPanel] = useState<"notifications" | "profile" | "settings" | null>(null);
  const actionAreaRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileOpen && !openPanel) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setOpenPanel(null);
        if (mobileOpen) mobileTriggerRef.current?.focus();
        return;
      }

      if (!mobileOpen || event.key !== "Tab" || !mobileMenuRef.current) return;
      const focusable = mobileMenuRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !actionAreaRef.current?.contains(event.target)) {
        setOpenPanel(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [mobileOpen, openPanel]);

  useEffect(() => {
    if (mobileOpen) {
      mobileMenuRef.current?.querySelector<HTMLElement>('a[href], button:not([disabled])')?.focus();
    }
  }, [mobileOpen]);

  const isRtl = locale === "ar";
  const ToggleIcon = isRtl ? (collapsed ? ChevronLeft : ChevronRight) : (collapsed ? ChevronRight : ChevronLeft);
  const breadcrumbHoverBackground = "hover:bg-menthe-soft";
  const currentPageLabel = (() => {
    if (pathname === "/dashboard") return null;
    if (pathname === "/baby-profile") return t("babyProfile");
    if (pathname === "/hygiene/vetements") return featureNames("clothing");
    if (pathname === "/hygiene") return featureNames("hygiene");

    const module = Object.entries(APP_MODULE_HREFS).find(
      ([, href]) => pathname === href || pathname.startsWith(`${href}/`),
    );
    if (module) {
      const featureLabel = featureNames(module[0] as keyof typeof APP_MODULE_HREFS);
      return pathname.endsWith("/progress")
        ? `${featureLabel} · ${locale === "ar" ? "التقدم" : "progression"}`
        : featureLabel;
    }

    return pathname.slice(1).split("/").filter(Boolean).map((part) => {
      try {
        return decodeURIComponent(part).replace(/-/g, " ");
      } catch {
        return part.replace(/-/g, " ");
      }
    }).join(" · ");
  })();

  return (
    <div className="flex min-h-screen bg-ciel-soft/40 text-encre">
      <aside
        className={`sticky top-0 hidden h-screen shrink-0 border-e border-sapin/10 bg-white/90 transition-[width] duration-200 lg:block ${
          collapsed ? "w-32" : "w-72"
        }`}
      >
        <Sidebar
          collapsed={collapsed}
          onToggle={() => setCollapsed((value) => !value)}
          pathname={pathname}
        />
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-encre/35 backdrop-blur-[2px]"
            aria-label={t("closeSidebar")}
            onClick={() => setMobileOpen(false)}
          />
          <div
            ref={mobileMenuRef}
            role="dialog"
            aria-modal="true"
            aria-label={t("navigation")}
            className="absolute inset-y-0 start-0 w-[min(19rem,88vw)] bg-white shadow-2xl"
          >
            <Sidebar
              collapsed={false}
              mobile
              onNavigate={() => setMobileOpen(false)}
              onClose={() => setMobileOpen(false)}
              pathname={pathname}
            />
          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-sapin/10 bg-menthe-soft/85 px-4 shadow-sm backdrop-blur-lg sm:px-6 lg:h-20 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              ref={mobileTriggerRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              className="grid size-10 shrink-0 place-items-center rounded-xl border border-sapin/15 bg-white text-sapin transition hover:bg-menthe-soft lg:hidden"
              aria-label={t("openSidebar")}
              aria-expanded={mobileOpen}
            >
              <Menu size={20} aria-hidden="true" />
            </button>
            <Link href="/dashboard" className="truncate font-serif text-lg font-bold text-sapin lg:hidden">
              <span className="flex items-center gap-2">
                <Image
                  src="/images/logo.png"
                  alt=""
                  width={38}
                  height={38}
                  sizes="38px"
                  className="size-9 object-contain"
                />
                {brand("name")}
              </span>
            </Link>
            <nav aria-label={locale === "ar" ? "مسار التنقل" : "Fil d’Ariane"} className="hidden min-w-0 items-center gap-2 text-sm lg:flex">
              <Link
                href="/dashboard"
                className={`-mx-2 truncate rounded-lg px-2 py-1 font-semibold text-sapin transition-colors ${breadcrumbHoverBackground} hover:text-sapin-dark`}
              >
                {brand("name")}
              </Link>
              <ToggleIcon size={15} aria-hidden="true" />
              {currentPageLabel ? (
                <>
                  <Link
                    href="/dashboard"
                    className={`-mx-1 shrink-0 rounded-lg px-1 py-1 text-sapin transition-colors ${breadcrumbHoverBackground} hover:text-sapin-dark`}
                  >
                    {t("dashboardLink")}
                  </Link>
                  <ToggleIcon size={15} aria-hidden="true" />
                  <span className="truncate font-bold text-sapin" aria-current="page">
                    {currentPageLabel}
                  </span>
                </>
              ) : (
                <span className="truncate font-bold text-sapin" aria-current="page">
                  {t("dashboardLink")}
                </span>
              )}
            </nav>
          </div>

          <div ref={actionAreaRef} className="relative flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setOpenPanel((panel) => panel === "notifications" ? null : "notifications")}
              className={`grid size-10 place-items-center rounded-xl transition hover:bg-white ${
                openPanel === "notifications" ? "bg-white text-sapin shadow-doux" : "text-encre/70"
              }`}
              aria-label={t("notifications")}
              aria-expanded={openPanel === "notifications"}
              aria-haspopup="dialog"
            >
              <Bell size={19} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setOpenPanel((panel) => panel === "profile" ? null : "profile")}
              className={`grid size-10 place-items-center rounded-xl transition hover:bg-white ${
                openPanel === "profile" ? "bg-white text-sapin shadow-doux" : "text-encre/70"
              }`}
              aria-label={t("profile")}
              aria-expanded={openPanel === "profile"}
              aria-haspopup="dialog"
            >
              <span className="grid size-8 place-items-center rounded-full bg-aqua-soft text-sapin">
                <span className="text-sm font-bold" aria-hidden="true">{account.name.slice(0, 1).toUpperCase()}</span>
              </span>
            </button>
            <button
              type="button"
              onClick={() => setOpenPanel((panel) => panel === "settings" ? null : "settings")}
              className={`grid size-10 place-items-center rounded-xl transition hover:bg-white ${
                openPanel === "settings" ? "bg-white text-sapin shadow-doux" : "text-encre/70"
              }`}
              aria-label={t("settings")}
              aria-expanded={openPanel === "settings"}
              aria-haspopup="dialog"
            >
              <Settings size={19} aria-hidden="true" />
            </button>

            {openPanel && (
              <section
                role="dialog"
                aria-label={t(openPanel)}
                className="absolute end-0 top-full z-50 mt-3 w-[min(21rem,calc(100vw-2rem))] rounded-2xl border border-sapin/10 bg-white p-5 shadow-xl"
              >
                {openPanel === "notifications" && (
                  <>
                    <h2 className="font-serif text-lg font-bold text-sapin">{t("notifications")}</h2>
                    <p className="mt-2 text-sm leading-6 text-encre/70">{t("notificationsPreview")}</p>
                  </>
                )}
                {openPanel === "profile" && (
                  <>
                    <h2 className="font-serif text-lg font-bold text-sapin">{t("profile")}</h2>
                    <p className="mt-3 font-semibold">{account.name}</p>
                    <p className="break-all text-sm text-encre/60">{account.email}</p>
                    <form action={logoutAction} className="mt-4 border-t border-sapin/10 pt-4">
                      <button type="submit" className="text-sm font-bold text-sapin hover:underline">
                        {nav("logout")}
                      </button>
                    </form>
                  </>
                )}
                {openPanel === "settings" && (
                  <>
                    <h2 className="font-serif text-lg font-bold text-sapin">{t("settings")}</h2>
                    <div className="mt-4 flex items-center justify-between gap-4">
                      <span className="text-sm font-semibold">{t("language")}</span>
                      <LanguageSwitcher />
                    </div>
                  </>
                )}
              </section>
            )}
          </div>
        </header>

        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
