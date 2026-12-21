// Données partagées (sans "use client") : utilisables côté serveur ET client.
import { Bath, Soup, Baby, Syringe, Shirt, Lightbulb, Moon, type LucideIcon } from "lucide-react";

export interface Feature {
  key: "hygiene" | "breastfeeding" | "feeding" | "clothing" | "sleep" | "vaccines" | "advice";
  Icon: LucideIcon;
  image: string;
  hex: string;
  thumb: string;
}

export const FEATURES: readonly Feature[] = [
  { key: "hygiene", Icon: Bath, image: "/images/modules/hygiene.png", hex: "#BDE8F5", thumb: "bg-ciel-soft" },
  { key: "breastfeeding", Icon: Baby, image: "/images/modules/allaitement.png", hex: "#DCC9F0", thumb: "bg-lilas-soft" },
  { key: "feeding", Icon: Soup, image: "/images/modules/alimentation.png", hex: "#C8EBD8", thumb: "bg-menthe-soft" },
  { key: "clothing", Icon: Shirt, image: "/images/modules/Habillage.png", hex: "#FCEFE8", thumb: "bg-creme" },
  { key: "sleep", Icon: Moon, image: "/images/modules/couchage.png", hex: "#D3EDE8", thumb: "bg-aqua-soft" },
  { key: "vaccines", Icon: Syringe, image: "/images/modules/vaccination.png", hex: "#F6A6C1", thumb: "bg-rose-soft" },
  { key: "advice", Icon: Lightbulb, image: "/images/modules/conseils-personnalises.png", hex: "#A8D0C5", thumb: "bg-menthe-soft" },
];
