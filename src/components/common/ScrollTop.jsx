import { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const LEGACY_HASHES = {
  "#achievements": "/faaliyetler",
  "#news": "/faaliyetler",
  "#team": "/ekibimiz",
};

const ScrollTop = () => {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const previousPath = useRef(pathname);

  useEffect(() => {
    if (hash && LEGACY_HASHES[hash] && pathname === "/") {
      navigate(LEGACY_HASHES[hash], { replace: true });
      return;
    }

    if (hash) {
      const id = hash.slice(1);
      let attempts = 0;

      const scrollToHash = () => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (attempts < 20) {
          attempts += 1;
          setTimeout(scrollToHash, 100);
        }
      };

      const timer = setTimeout(scrollToHash, 50);
      previousPath.current = pathname;
      return () => clearTimeout(timer);
    }

    // Aynı sayfada yalnızca hash temizlendiyse (ör. modal/HSS kapanışı)
    // sayfayı yukarı sıçratma; gerçek sayfa değişiminde başa dön.
    if (previousPath.current !== pathname) {
      window.scrollTo({ behavior: "smooth", top: 0 });
    }
    previousPath.current = pathname;
  }, [pathname, hash, navigate]);

  return null;
};

export default ScrollTop;
