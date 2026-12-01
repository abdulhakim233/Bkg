import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Lenis from "lenis";
import { site } from "../config";
import { t } from "../data/text";

export default function Layout({ children }: { children: ReactNode }) {
  const { pathname, hash } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenisRef.current = lenis;
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(target);
        } else {
          target.scrollIntoView({ behavior: "smooth" });
        }
        return;
      }
    }
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHome = pathname === "/";
  const transparentHeader = isHome && !scrolled && !menuOpen;
  const link = ({ isActive }: { isActive: boolean }) =>
    `pb-1 text-sm font-medium transition-colors hover:text-[#0c1829] ${
      isActive ? "border-b-2 border-red-600 font-semibold text-[#0c1829]" : "text-[#0c1829]/80"
    }`;

  return (
    <>
      <header
        className={`z-40 transition-colors duration-200 ${
          isHome ? "fixed inset-x-0 top-0" : "sticky top-0"
        } ${
          transparentHeader
            ? "bg-transparent"
            : "border-b border-ink/10 bg-paper/90 backdrop-blur"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link to="/" className="flex items-center">
            <img src="/images/logo.png" alt={site.name} className="h-9 w-auto object-contain sm:h-11" />
          </Link>
          <nav className="hidden items-center gap-8 md:flex">
            <NavLink to="/" end className={link}>{t.nav.start}</NavLink>
            <NavLink to="/cars" className={link}>{t.nav.cars}</NavLink>
            <NavLink to="/about" className={link}>{t.nav.about}</NavLink>
            <Link to="/#plant" className="pb-1 text-sm font-medium text-[#0c1829]/80 transition-colors hover:text-[#0c1829]">
              {t.nav.manufacturing}
            </Link>
            <NavLink to="/contact" className={link}>{t.nav.contact}</NavLink>
          </nav>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-[#0c1829] hover:bg-black/5 md:hidden"
          >
            <span className="flex w-5 flex-col gap-1.5">
              <span className="block h-0.5 w-full bg-current" />
              <span className="block h-0.5 w-full bg-current" />
              <span className="block h-0.5 w-full bg-current" />
            </span>
          </button>
        </div>
        {menuOpen && (
          <nav className="flex flex-col gap-3 border-t border-ink/10 bg-paper/95 px-5 py-4 backdrop-blur md:hidden">
            <NavLink to="/" end className={link}>{t.nav.start}</NavLink>
            <NavLink to="/cars" className={link}>{t.nav.cars}</NavLink>
            <NavLink to="/about" className={link}>{t.nav.about}</NavLink>
            <Link to="/#plant" className="pb-1 text-sm font-medium text-[#0c1829]/80">{t.nav.manufacturing}</Link>
            <NavLink to="/contact" className={link}>{t.nav.contact}</NavLink>
          </nav>
        )}
      </header>
      <main>{children}</main>
      <footer className="mt-24 border-t border-ink/10 bg-white/40">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 text-sm text-ink/75 md:grid-cols-12">
          <div className="md:col-span-5">
            <img src="/images/logo.png" alt={site.name} className="h-9 w-auto object-contain" />
            <p className="mt-3 max-w-xs leading-relaxed text-ink/70">
              Automotive and electric mobility division of Belayneh Kindie Group.
            </p>
            <p className="mt-2 font-medium text-ink/80">{site.address}</p>
          </div>
          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-highland">Navigation</p>
            <ul className="mt-3 space-y-2">
              <li><Link to="/" className="hover:text-ink">{t.nav.start}</Link></li>
              <li><Link to="/cars" className="hover:text-ink">{t.nav.cars}</Link></li>
              <li><Link to="/about" className="hover:text-ink">{t.nav.about}</Link></li>
              <li><Link to="/#plant" className="hover:text-ink">{t.nav.manufacturing}</Link></li>
              <li><Link to="/contact" className="hover:text-ink">{t.nav.contact}</Link></li>
            </ul>
          </div>
          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-highland">Contact</p>
            <ul className="mt-3 space-y-1.5">
              {site.phones.map((num) => (
                <li key={num}>
                  <a href={`tel:${num.replace(/\s/g, "")}`} className="hover:text-ink">
                    {num}
                  </a>
                </li>
              ))}
              <li className="pt-1">
                <a href={`mailto:${site.email}`} className="font-medium text-ink hover:text-highland">
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-ink/10 px-5 py-4 text-center text-xs text-ink/55">
          © {new Date().getFullYear()} BKG Motors · Belayneh Kindie Group
        </div>
      </footer>
    </>
  );
}
