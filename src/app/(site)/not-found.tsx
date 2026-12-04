export default function NotFound() {
  return (
    <div className="mx-auto max-w-[1600px] px-4 py-24 text-center">
      <div className="tile-legend">Eroare 404</div>
      <h1 className="font-display mt-2 text-4xl font-bold text-ink">Pagina nu a fost găsită</h1>
      <p className="mt-3 text-slate">Poate produsul a fost retras din catalog sau linkul nu mai este valid.</p>
    </div>
  );
}
