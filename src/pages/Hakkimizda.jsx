import React from "react";
import AboutUs from "../components/Home/AboutUs";
import useDocumentMeta from "../hooks/useDocumentMeta";
import { useLanguage } from "../i18n/LanguageContext";

const Hakkimizda = () => {
  const { t } = useLanguage();
  useDocumentMeta(t("meta.aboutTitle"), t("meta.aboutDesc"));

  return (
    <div className="pt-28 sm:pt-32">
      <AboutUs />
    </div>
  );
};

export default Hakkimizda;
