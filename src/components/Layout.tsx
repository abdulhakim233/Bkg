import { useEffect, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { site } from "../config";
import { t } from "../data/text";

export default function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  const link = ({ isActive }: { isActive: boolean }) => `text-sm font-medium hover:text-highland ${isActive ? "text-highland" : ""}`;
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link to="/" className="display text-2xl">{site.name}</Link>
          <nav className="flex items-center gap-6">
            <NavLink to="/cars" className={link}>{t.nav.cars}</NavLink>
            <NavLink to="/about" className={link}>{t.nav.about}</NavLink>
            <NavLink to="/contact" className="rounded-full bg-ink px-5 py-2 text-sm font-semibold text-paper hover:bg-highland">{t.nav.contact}</NavLink>
          </nav>
        </div>
      </header>
      <main>{children}</main>
      <footer className="mt-24 border-t border-ink/10">
        <div className="mx-auto grid max-w-6xl gap-2 px-5 py-10 text-sm text-ink/70">
          <span className="display text-xl text-ink">{site.name}</span>
          <span>{site.address}</span><span>{site.phone}</span><span>{site.email}</span>
        </div>
      </footer>
    </>
  );
}
