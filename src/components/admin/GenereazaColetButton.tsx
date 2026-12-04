"use client";

import { useDocumentInfo } from "@payloadcms/ui";
import { useState } from "react";

export function GenereazaColetButton() {
  const { id } = useDocumentInfo();
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  return (
    <div style={{ marginTop: "0.5rem" }}>
      <button
        type="button"
        disabled={loading || !id}
        onClick={async () => {
          if (!id) return;
          if (!window.confirm("Se va crea comanda la curier (ColetOnline) — curierul poate fi chemat la ridicare. Confirmi?")) return;
          setLoading(true);
          setMsg(null);
          try {
            const res = await fetch("/api/colet/generate", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ id: Number(id) }),
            });
            const data = await res.json();
            setMsg(
              data.ok
                ? { ok: true, text: `Colet creat — AWB: ${data.awb ?? "?"}` }
                : { ok: false, text: data.error ?? "Eroare" },
            );
          } catch {
            setMsg({ ok: false, text: "Eroare de rețea" });
          } finally {
            setLoading(false);
          }
        }}
        style={{
          padding: "0.5rem 1rem",
          borderRadius: "4px",
          border: "1px solid var(--theme-elevation-300)",
          background: "var(--theme-elevation-50)",
          cursor: loading ? "wait" : "pointer",
          fontWeight: 600,
        }}
      >
        {loading ? "Se generează…" : "Generează AWB ColetOnline"}
      </button>
      {msg && (
        <p style={{ marginTop: "0.5rem", fontSize: "0.875rem", color: msg.ok ? "#16a34a" : "#dc2626" }}>
          {msg.text}
        </p>
      )}
    </div>
  );
}
