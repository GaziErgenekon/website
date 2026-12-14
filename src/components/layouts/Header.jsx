import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import Hamburger from "hamburger-react";
import { IoIosArrowForward } from "react-icons/io";
import useScrollPosition from "../../hooks/useScrollPosition";
import { cn, asset } from "../../libs/utils";
import { useLanguage } from "../../i18n/LanguageContext";
import { navItems } from "../../constants";

const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const { t, lang, toggleLang } = useLanguage();

  const isHome = pathname === "/";

  useScrollPosition((scrollY) => setScrolled(scrollY > 24), false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  const solid = !isHome || scrolled || open;

  const isActive = (to) => {
    if (to === "/iz-birakanlar") return pathname.startsWith("/iz-birakanlar");
    if (to === "/ekibimiz") {
      return (
        pathname.startsWith("/ekibimiz") ||
        pathname.startsWith("/iz-birakanlar")
      );
    }
    if (to === "/") return pathname === "/";
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 z-[999] w-full transition-all duration-300",
        "max-lg:border-b max-lg:border-foreground/10 max-lg:bg-background/95 max-lg:backdrop-blur-md",
        solid
          ? "border-b border-foreground/10 bg-background/95 backdrop-blur-md"
          : "bg-transparent",
      )}
    >
      <div className="container flex-between py-3 sm:py-4">
        <div className="row-center gap-3 font-mono text-2xl font-semibold sm:gap-4">
          <a
            href="https://gazisiber.org/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GaziSiber"
          >
            <img
              src={asset("/logo-removebg-preview.png")}
              alt="GaziSiber"
              className="h-9 sm:h-11"
            />
          </a>
          <Link to="/" aria-label={t("nav.home")}>
            <img
              src={asset("/Ergenekon.png")}
              alt="Ergenekon R&D Team"
              className="h-9 sm:h-11"
            />
          </Link>
        </div>

        <nav className="hidden lg:block" aria-label="Ana menü">
          <ul className="flex items-center gap-4 text-sm font-semibold xl:gap-6 xl:text-base">
            {navItems
              .filter((item) => !item.cta)
              .map((item) => (
                <li key={item.key}>
                  <Link
                    to={item.to}
                    className={cn(
                      "relative py-1 transition-colors duration-200 after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:bg-primary after:transition-all after:duration-300",
                      isActive(item.to)
                        ? "text-primary after:w-full"
                        : "text-foreground/80 hover:text-foreground after:w-0 hover:after:w-full",
                    )}
                  >
                    {t(`nav.${item.key}`)}
                  </Link>
                </li>
              ))}

            <li>
              <button
                type="button"
                onClick={toggleLang}
                aria-label="Dil değiştir / Change language"
                className="inline-flex h-9 items-center rounded-full border border-foreground/10 bg-foreground/5 px-3 text-xs font-bold tracking-wider transition-colors hover:border-primary/40 hover:bg-foreground/10"
              >
                <span
                  className={
                    lang === "tr" ? "text-primary" : "text-foreground/35"
                  }
                >
                  TR
                </span>
                <span className="mx-1.5 text-foreground/20">|</span>
                <span
                  className={
                    lang === "en" ? "text-primary" : "text-foreground/35"
                  }
                >
                  EN
                </span>
              </button>
            </li>

            {navItems
              .filter((item) => item.cta)
              .map((item) => (
                <li key={item.key}>
                  <Link
                    to={item.to}
                    className="inline-flex h-9 items-center rounded-full bg-primary px-5 text-sm font-semibold text-white shadow-[0_0_18px_rgba(220,38,38,0.18)] transition-all hover:bg-primary/90 hover:shadow-[0_0_24px_rgba(220,38,38,0.3)]"
                  >
                    {t(`nav.${item.key}`)}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3 lg:hidden">
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Dil değiştir / Change language"
            className="inline-flex h-8 items-center rounded-full border border-foreground/10 bg-foreground/5 px-2.5 text-[11px] font-bold tracking-wider transition-colors hover:border-primary/40 hover:bg-foreground/10"
          >
            <span className={lang === "tr" ? "text-primary" : "text-foreground/35"}>
              TR
            </span>
            <span className="mx-1 text-foreground/20">|</span>
            <span className={lang === "en" ? "text-primary" : "text-foreground/35"}>
              EN
            </span>
          </button>
          <Hamburger
            toggled={open}
            toggle={setOpen}
            size={22}
            label="Menü"
          />
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-foreground/10 bg-background">
          <div className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto">
            <ul className="container col-start gap-1 py-5 font-semibold">
              {navItems.map((item) => (
                <li key={item.key} className="w-full">
                  <Link
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex-between w-full rounded-lg px-3 py-3 text-lg transition-colors",
                      isActive(item.to)
                        ? "bg-primary/10 text-primary"
                        : "text-foreground/80 hover:bg-foreground/5 hover:text-foreground",
                      item.cta &&
                        "mt-2 bg-primary text-white hover:bg-primary/90 hover:text-white",
                    )}
                  >
                    <span>{t(`nav.${item.key}`)}</span>
                    <IoIosArrowForward className="text-base opacity-50" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
