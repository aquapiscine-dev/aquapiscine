"use client";

import { useEffect, useState } from "react";

type Tab = { id: string; label: string; count: number };

export function ProductTabs({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(tabs[0]?.id ?? "");

  useEffect(() => {
    const sections = tabs
      .map((t) => document.getElementById(t.id.slice(1)))
      .filter(Boolean) as HTMLElement[];
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        }
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [tabs]);

  return (
    <nav className="sticky top-[72px] z-20 mt-10">
      <div className="seg-tabs">
        {tabs.map((t) => (
          <a
            key={t.id}
            href={t.id}
            className={`seg-tab${active === t.id ? " active" : ""}`}
          >
            {t.label}
            {t.count > 0 && <span className="seg-badge">{t.count}</span>}
          </a>
        ))}
      </div>
    </nav>
  );
}
