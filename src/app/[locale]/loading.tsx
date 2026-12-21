import { Heart } from "lucide-react";

export default function Loading() {
  return (
    <main
      role="status"
      aria-label="Loading"
      className="grid min-h-[100dvh] place-items-center bg-gradient-to-br from-creme via-white to-aqua-soft px-6"
    >
      <div className="flex flex-col items-center rounded-carte border border-sapin/10 bg-white/80 px-10 py-8 shadow-doux backdrop-blur-sm">
        <span className="relative grid size-16 place-items-center" aria-hidden="true">
          <span className="absolute inset-0 animate-spin rounded-full border-4 border-aqua border-t-sapin motion-reduce:animate-none" />
          <Heart className="size-7 animate-pulse text-sapin motion-reduce:animate-none" />
        </span>
        <span className="mt-3 font-serif text-lg font-semibold text-sapin">Petit Pas</span>
        <span className="sr-only">Loading…</span>
      </div>
    </main>
  );
}
