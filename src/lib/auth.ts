import "server-only";
import { cache } from "react";
import { db } from "./db";
import { getSessionUserId } from "./session";
import { redirect } from "@/i18n/navigation";

/** Utilisateur connecté (ou null), mis en cache pour la durée de la requête. */
export const getCurrentUser = cache(async () => {
  const id = await getSessionUserId();
  if (!id) return null;
  return db.user.findUnique({
    where: { id },
    include: { babies: { orderBy: { createdAt: "asc" } } },
  });
});

/** À appeler dans toute page ou layout protégé. */
export async function requireUser(locale: string) {
  const user = await getCurrentUser();
  if (!user) return redirect({ href: "/login", locale });
  return user;
}
