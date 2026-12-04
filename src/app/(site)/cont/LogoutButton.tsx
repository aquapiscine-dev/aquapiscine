"use client";

export function LogoutButton() {
  return (
    <button
      type="button"
      onClick={async () => {
        await fetch("/api/client/logout", { method: "POST" });
        window.location.href = "/cont";
      }}
      className="btn-pill px-6 py-2.5 text-sm border border-grout text-ink hover:border-primary"
    >
      Deconectare
    </button>
  );
}
