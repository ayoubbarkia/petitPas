import type { LocalizedSheets } from "@/types/content";

/**
 * Hygiène > Vêtements — contenu issu de la fiche mémo « Habillage du nourrisson »
 * fournie par le projet. Les images sont à placer dans /public/images/hygiene/.
 */
export const vetements: LocalizedSheets = {
  fr: [
    {
      id: "vetements-adaptes",
      topic: "vetements",
      title: "Les vêtements adaptés",
      blocks: [
        {
          type: "items",
          items: [
            { label: "Body manches longues" },
            { label: "Body manches courtes", note: "selon la saison" },
            { label: "Pyjama avec pieds", note: "léger en été, velours en hiver" },
            { label: "Collants" },
            { label: "Grenouillère" },
          ],
        },
        {
          type: "items",
          title: "Les accessoires indispensables",
          items: [{ label: "Chaussons ou chaussettes" }, { label: "Bonnet ou chapeau" }],
        },
        {
          type: "callout",
          tone: "warning",
          items: [
            "Toujours protéger la tête du bébé les 3 premiers mois (contre le froid et/ou le soleil).",
            "Mettre des chaussettes si la température est < 30 °C.",
          ],
        },
      ],
      source: "Fiche mémo « Habillage du nourrisson » (à compléter avec la source officielle)",
    },
    {
      id: "vetements-technique",
      topic: "vetements",
      title: "La technique d'habillage : pas à pas",
      blocks: [
        {
          type: "steps",
          items: [
            { text: "Préparer les 2 bodies (les manches emboîtées)." },
            { text: "Introduire le pouce et l'index dans la manche, du poignet vers l'emmanchure." },
            { text: "Saisir le poignet de l'enfant entre les deux doigts en emprisonnant sa main." },
            { text: "S'assurer que tous ses doigts sont bien fléchis." },
            { text: "Attirer la main de l'enfant vers l'extérieur et tirer de la main gauche le body vers l'épaule." },
            { text: "Faire de même pour l'autre manche." },
            { text: "Poser la couche et le cache-couche." },
            { text: "Fermer les body manches et mettre le pyjama avec pieds ou une grenouillère." },
            { text: "Sinon, mettre les chaussettes." },
          ],
        },
        {
          type: "callout",
          tone: "remember",
          title: "À retenir !",
          items: [
            "Choisir des vêtements adaptés à la saison et à la température.",
            "Respecter l'ordre d'habillage (body → couche → vêtement).",
            "Veiller au confort et à la sécurité du nourrisson.",
          ],
        },
      ],
      source: "Fiche mémo « Habillage du nourrisson » (à compléter avec la source officielle)",
    },
  ],
  // Traduction arabe : à fournir / valider avant publication.
  ar: [],
};
