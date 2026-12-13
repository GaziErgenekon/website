import ContactSection from "../components/contact/ContactSection";
import useDocumentMeta from "../hooks/useDocumentMeta";
import { useLanguage } from "../i18n/LanguageContext";

const Iletisim = () => {
  const { t } = useLanguage();
  useDocumentMeta(t("meta.contactTitle"), t("meta.contactDesc"));

  return (
    <div className="pt-28 sm:pt-36 pb-20">
      <div className="container px-4 mx-auto max-w-5xl">
        <div className="text-center mb-10 sm:mb-14 space-y-4">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold pb-4 sec-title text-gradient-br from-foreground to-foreground/20">
            {t("contact.heading")}
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
          <p className="text-base sm:text-xl text-foreground/60 max-w-3xl mx-auto font-light leading-relaxed">
            {t("contact.subtitle")}
          </p>
        </div>
      </div>

      <ContactSection showForm showHeading={false} />
    </div>
  );
};

export default Iletisim;
