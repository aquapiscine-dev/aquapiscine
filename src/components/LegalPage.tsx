import { readFileSync } from "fs";
import { join } from "path";

export function LegalPage({ slug, title, intro }: { slug: string; title: string; intro?: string }) {
  const html = readFileSync(join(process.cwd(), "content", "legal", `${slug}.html`), "utf-8");
  return (
    <div className="depth-bg min-h-screen">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">{title}</h1>
        {intro && <p className="mt-3 text-slate max-w-2xl">{intro}</p>}
        <div className="legal-content mt-10" dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </div>
  );
}
