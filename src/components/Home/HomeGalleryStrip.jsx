import { useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaSearchPlus } from "react-icons/fa";
import { homeGalleryImages } from "../../constants";
import { useLanguage } from "../../i18n/LanguageContext";
import LightboxGallery from "../common/LightboxGallery";
import Button from "../ui/Button";

const HomeGalleryStrip = () => {
  const { t, tx } = useLanguage();
  const [lightbox, setLightbox] = useState({ images: [], index: null });

  const images = homeGalleryImages.map((image) => image.src);

  return (
    <section id="gallery" className="container my-12 scroll-mt-28 sm:my-16">
      <LightboxGallery
        images={lightbox.images}
        selectedIndex={lightbox.index}
        onClose={() => setLightbox({ images: [], index: null })}
        onIndexChange={(index) =>
          setLightbox((current) => ({ ...current, index }))
        }
      />

      <div className="mb-8 text-center sm:mb-12">
        <h3 className="sec-title text-3xl font-semibold text-gradient-br from-foreground to-foreground/20 sm:text-4xl">
          {t("gallery.homeTitle")}
        </h3>
        <p className="mt-3 text-sm text-secondary sm:text-base">
          {t("gallery.homeSubtitle")}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {homeGalleryImages.map((image, index) => (
          <button
            key={`${image.src}-${index}`}
            type="button"
            onClick={() => setLightbox({ images, index })}
            className="group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-xl border border-secondary/10 bg-secondary/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:aspect-square"
          >
            <img
              src={image.src}
              alt={tx(image.alt) || t("gallery.heading")}
              loading="lazy"
              decoding="async"
              className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-black/60 via-transparent to-transparent p-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            >
              <span className="flex-center size-7 rounded-full bg-black/50 text-white">
                <FaSearchPlus className="text-xs" />
              </span>
            </span>
          </button>
        ))}
      </div>

      <div className="mt-8 flex justify-center">
        <Button asChild variant="outline" colorMode="primary">
          <Link to="/galeri">
            {t("gallery.viewAll")}
            <FaArrowRight aria-hidden="true" className="text-sm" />
          </Link>
        </Button>
      </div>
    </section>
  );
};

export default HomeGalleryStrip;
