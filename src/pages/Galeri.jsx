import GalleryCategories from "../components/gallery/GalleryCategories";
import { galleryCategories } from "../constants";
import useDocumentMeta from "../hooks/useDocumentMeta";
import { useLanguage } from "../i18n/LanguageContext";

const Galeri = () => {
  const { t } = useLanguage();
  useDocumentMeta(t("meta.galleryTitle"), t("meta.galleryDesc"));

  return (
    <div className="pb-20 pt-28 sm:pt-36">
      <section className="container">
        <header className="text-center">
          <h1 className="sec-title text-3xl font-semibold text-gradient-br from-foreground to-foreground/20 sm:text-4xl">
            {t("gallery.heading")}
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-secondary sm:text-base">
            {t("gallery.subtitle")}
          </p>
        </header>

        <GalleryCategories categories={galleryCategories} />
      </section>
    </div>
  );
};

export default Galeri;
