import { setRequestLocale } from "next-intl/server";
import { requireUser } from "@/lib/auth";
import { logoutAction } from "@/lib/actions";
import AppShell from "@/components/AppShell";

// Toutes les pages de ce groupe sont protégées : sans session, redirection vers /login.
export default async function AppLayout({ children, params }: {
  children: React.ReactNode; params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const user = await requireUser(locale);
  return (
    <AppShell
      account={{ name: `${user.firstName} ${user.lastName}`, email: user.email }}
      logoutAction={logoutAction.bind(null, locale)}
    >
      {children}
    </AppShell>
  );
}
