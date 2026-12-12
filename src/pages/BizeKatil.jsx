import React from "react";
import useDocumentMeta from "../hooks/useDocumentMeta";
import Button from "../components/ui/Button";
import { useLanguage } from "../i18n/LanguageContext";

const FORM_URL = "https://linktr.ee/gazisiber";

const BizeKatil = () => {
  const { t } = useLanguage();
  useDocumentMeta(t("meta.joinTitle"), t("meta.joinDesc"));

  return (
    <div className="container mt-28 sm:mt-40 pb-20">
      <div className="text-center mb-10 sm:mb-16 space-y-4">
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold pb-4 sec-title text-gradient-br from-foreground to-foreground/20">
          {t("join.heading")}
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
        <p className="text-base sm:text-xl text-foreground/60 max-w-3xl mx-auto font-light leading-relaxed">
          {t("join.subtitle")}
        </p>
      </div>

      <div className="max-w-2xl mx-auto">
        <div className="rounded-2xl border border-secondary/15 bg-foreground/[0.02] p-6 sm:p-10 text-center">
          <p className="text-foreground/70 text-base sm:text-lg leading-relaxed">
            {t("join.ctaText")}
          </p>

          <Button
            asChild
            variant="default"
            colorMode="primary"
            size="lg"
            className="mt-6 rounded-full px-8"
          >
            <a href={FORM_URL} target="_blank" rel="noopener noreferrer">
              {t("join.openForm")} ↗
            </a>
          </Button>

          <p className="text-center text-sm text-foreground/50 mt-4">
            {t("join.newTab")}
          </p>
        </div>
      </div>
    </div>
  );
};

export default BizeKatil;
