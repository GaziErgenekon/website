import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";

const BRAND = "Ergenekon R&D Team";
const SITE = "https://teamergenekon.org";

const setMeta = (key, content, attr = "name") => {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

const setCanonical = (href) => {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
};

const useDocumentMeta = (title, description) => {
  const { t, lang } = useLanguage();
  const { pathname } = useLocation();

  useEffect(() => {
    const defaultTitle = `${BRAND} | ${t("hero.subtitle")}`;
    const fullTitle = title ? `${title} | ${BRAND}` : defaultTitle;
    const desc = description || t("hero.description");
    const url = `${SITE}${pathname === "/" ? "/" : pathname}`;

    document.title = fullTitle;
    setMeta("description", desc);
    setMeta("og:title", fullTitle, "property");
    setMeta("og:description", desc, "property");
    setMeta("og:url", url, "property");
    setMeta("og:locale", lang === "tr" ? "tr_TR" : "en_US", "property");
    setMeta("twitter:title", fullTitle);
    setMeta("twitter:description", desc);
    setCanonical(url);

    return () => {
      document.title = defaultTitle;
    };
  }, [title, description, t, lang, pathname]);
};

export default useDocumentMeta;
