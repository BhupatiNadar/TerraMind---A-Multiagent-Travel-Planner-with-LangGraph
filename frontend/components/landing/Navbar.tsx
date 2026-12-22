
import Link from "next/link";
import Image from "next/image";

const links = [
  { href: "/", label: "Home" },
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#about", label: "About" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#0B1220]/90 px-5 backdrop-blur-xl sm:px-8">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-[120px] max-w-7xl items-center justify-between"
      >
        {/* Large Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center"
        >
          <Image
            src="/logo.png"
            alt="TerraMind"
            width={500}
            height={300}
            priority
            unoptimized
            className="h-[100px] w-[260px] max-w-none object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-10 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[17px] font-semibold text-slate-300/90 transition-colors duration-200 hover:text-cyan-300"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-7 md:flex">
          <Link
            href="/login"
            className="text-[17px] font-semibold text-slate-200 transition-colors hover:text-cyan-300"
          >
            Log in
          </Link>

          <Link
            href="/signup"
            className="inline-flex items-center gap-3 rounded-full bg-cyan-300 px-8 py-4 text-[16px] font-bold text-[#07131B] shadow-lg shadow-cyan-300/10 transition duration-200 hover:-translate-y-1 hover:bg-cyan-200 hover:shadow-cyan-300/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200"
          >
            Get started
            <span aria-hidden="true" className="text-lg">↗</span>
          </Link>
        </div>

        {/* Mobile Navigation */}
        <details className="group relative md:hidden">
          <summary className="flex h-12 w-12 cursor-pointer list-none items-center justify-center rounded-xl border border-white/10 text-slate-100 transition hover:border-cyan-300/40 hover:bg-white/[0.06] [&::-webkit-details-marker]:hidden">
            <span className="sr-only">Open navigation menu</span>

            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-7 w-7"
              aria-hidden="true"
            >
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </summary>

          {/* Mobile Dropdown */}
          <div className="absolute right-0 top-16 w-[min(21rem,calc(100vw-2rem))] rounded-2xl border border-white/10 bg-[#111C2E] p-4 shadow-2xl shadow-black/40">
            <div className="flex flex-col gap-1">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-xl px-5 py-4 text-base font-semibold text-slate-200 transition hover:bg-white/[0.06] hover:text-cyan-300"
                >
                  {link.label}
                </Link>
              ))}

              <div className="my-3 border-t border-white/10" />

              <Link
                href="/login"
                className="rounded-xl px-5 py-4 text-base font-semibold text-slate-200 transition hover:bg-white/[0.06] hover:text-cyan-300"
              >
                Log in
              </Link>

              <Link
                href="/signup"
                className="m-1 rounded-xl bg-cyan-300 px-5 py-4 text-center text-base font-bold text-[#07131B] transition hover:bg-cyan-200"
              >
                Get started ↗
              </Link>
            </div>
          </div>
        </details>
      </nav>
    </header>
  );
}
