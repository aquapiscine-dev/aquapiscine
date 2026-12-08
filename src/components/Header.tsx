import Link from "next/link";
import Image from "next/image";
import { getCategoryTree } from "@/lib/products";
import { ProduseMenu } from "@/components/ProduseMenu";
import { CartBadge } from "@/components/CartBadge";
import { SearchBar } from "@/components/SearchBar";

const NAV = [
  { href: "/", label: "Acasă" },
  { href: "/produse", label: "Produse", hasDropdown: true },
  { href: "/servicii", label: "Construcție" },
  { href: "/portofoliu", label: "Portofoliu" },
  { href: "/calculatoare", label: "Calculatoare" },
  { href: "/blog", label: "Blog" },
  { href: "/despre-noi", label: "Despre noi" },
  { href: "/contact", label: "Contact" },
];

const PHONES = [
  { label: "VÂNZĂRI", number: "0772 286 246" },
  { label: "TEHNIC", number: "0762 912 415" },
];

export async function Header() {
  let categories: Awaited<ReturnType<typeof getCategoryTree>> = [];
  if (process.env.NEXT_PHASE !== "phase-production-build") {
    try {
      categories = await getCategoryTree();
    } catch {
      // DB indisponibil — randam header fara categorii
    }
  }

  return (
    <header className="sticky top-0 z-50 bg-white">
      {/* TOP BAR — logo | search | auth + cart */}
      <div className="border-b border-grout">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-4">
            {/* Logo */}
            <Link href="/" className="flex items-center shrink-0" aria-label="Aquapiscine — acasă">
              <Image
                src="/logo.webp"
                alt="Aquapiscine"
                width={169}
                height={31}
                priority
                className="h-8 w-auto"
              />
            </Link>

            {/* Search bar — ocupa tot spatiul liber intre logo si zona dreapta */}
            <div className="flex-1 mx-4 lg:mx-8 min-w-0">
              <SearchBar />
            </div>

            {/* Auth + cart — icon deasupra, label dedesubt */}
            <div className="flex items-center gap-5 shrink-0">
              <Link
                href="/cont/login"
                className="hidden md:flex flex-col items-center gap-0.5 text-primary-deep hover:text-primary-dark transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span className="text-[11px] font-medium leading-none">Conectează-te</span>
              </Link>
              <Link
                href="/cont/register"
                className="hidden md:flex flex-col items-center gap-0.5 text-primary-deep hover:text-primary-dark transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                </svg>
                <span className="text-[11px] font-medium leading-none">Înregistrează-te</span>
              </Link>
              <CartBadge />
            </div>
          </div>
        </div>
      </div>

      {/* NAV BAR — dark navy */}
      <nav className="bg-navy text-white">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-11">
            {/* Produse + meniu categorii — click/tap, în afara containerului scrollabil ca să nu fie decupat */}
            <ProduseMenu categories={categories} />

            {/* Nav central — centrat frumos intre Produse si telefoane */}
            <div className="flex-1 flex items-center lg:justify-center gap-1 overflow-x-auto min-w-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {NAV.filter((i) => !i.hasDropdown).map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-white/90 hover:text-white hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Phones — right side */}
            <div className="hidden lg:flex items-center gap-5">
              {PHONES.map((p) => (
                <a
                  key={p.number}
                  href={`tel:+4${p.number.replace(/\s/g, "")}`}
                  className="group flex items-center gap-2.5"
                >
                  <span className="grid h-8 w-8 place-items-center rounded-full border border-white/40 transition-colors group-hover:border-white group-hover:bg-white/10">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </span>
                  <span className="leading-tight">
                    <span className="block text-[10px] font-semibold tracking-widest text-white/50">{p.label}</span>
                    <span className="block text-[13px] font-bold text-white">{p.number}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
