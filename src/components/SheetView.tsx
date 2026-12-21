import type { ContentBlock, ContentSheet } from "@/types/content";

const TONES = { info: "bg-ciel-soft", warning: "bg-rose-soft", remember: "bg-menthe-soft" } as const;

function Block({ b }: { b: ContentBlock }) {
  switch (b.type) {
    case "paragraph":
      return <p>{b.text}</p>;
    case "steps":
      return (
        <div>
          {b.title && <h3 className="mb-2 font-bold">{b.title}</h3>}
          <ol className="space-y-2">
            {b.items.map((s, i) => (
              <li key={i} className="flex gap-3">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-ciel font-bold">{i + 1}</span>
                <span>{s.text}</span>
              </li>
            ))}
          </ol>
        </div>
      );
    case "items":
      return (
        <div>
          {b.title && <h3 className="mb-2 font-bold">{b.title}</h3>}
          <ul className="grid gap-2 sm:grid-cols-2">
            {b.items.map((it) => (
              <li key={it.label} className="rounded-xl bg-lilas-soft px-4 py-3">
                <span className="font-semibold">{it.label}</span>
                {it.note && <span className="block text-sm">{it.note}</span>}
              </li>
            ))}
          </ul>
        </div>
      );
    case "callout":
      return (
        <aside className={`${TONES[b.tone]} rounded-xl p-4`}>
          {b.title && <p className="mb-1 font-extrabold">{b.title}</p>}
          <ul className="list-inside list-disc space-y-1">{b.items.map((i) => <li key={i}>{i}</li>)}</ul>
        </aside>
      );
  }
}

export default function SheetView({ sheet }: { sheet: ContentSheet }) {
  return (
    <section className="carte space-y-4">
      <h2 className="text-xl font-extrabold">{sheet.title}</h2>
      {sheet.blocks.map((b, i) => <Block key={i} b={b} />)}
    </section>
  );
}
