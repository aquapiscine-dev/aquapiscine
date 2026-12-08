"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

export function SortSelect({
  basePath,
  params,
  sort,
}: {
  basePath: string;
  params: Record<string, string>;
  sort: string;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <label className="flex items-center gap-2">
      <span className="font-cta text-xs text-slate">Sortează:</span>
      <select
        value={sort}
        disabled={pending}
        onChange={(e) => {
          const qs = new URLSearchParams(params);
          qs.set("sort", e.target.value);
          qs.delete("page");
          startTransition(() => router.push(`${basePath}?${qs.toString()}`));
        }}
        className="h-9 rounded-lg border border-grout bg-white px-2 text-sm focus:outline-none focus:border-primary disabled:opacity-60"
      >
        <option value="noutati">Cele mai noi</option>
        <option value="price-asc">Preț crescător</option>
        <option value="price-desc">Preț descrescător</option>
        <option value="name">Nume A–Z</option>
      </select>
    </label>
  );
}
