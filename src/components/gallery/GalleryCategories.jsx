import { useState } from "react";
import PropTypes from "prop-types";
import { IoIosArrowDown } from "react-icons/io";
import { FaSearchPlus } from "react-icons/fa";
import { useLanguage } from "../../i18n/LanguageContext";
import LightboxGallery from "../common/LightboxGallery";

const GalleryCategories = ({ categories }) => {
  const { t, tx } = useLanguage();
  const [openId, setOpenId] = useState(categories?.[0]?.id ?? null);
  const [lightbox, setLightbox] = useState({ images: [], index: null });

  const toggleCategory = (id) => {
    setOpenId((current) => (current === id ? null : id));
  };

  const openLightbox = (category, index) => {
    setLightbox({
      images: category.images.map((image) => image.src),
      index,
    });
  };

  const closeLightbox = () => {
    setLightbox({ images: [], index: null });
  };

  if (!categories?.length) {
    return (
      <p className="mt-10 rounded-xl border border-dashed border-secondary/15 p-6 text-center text-sm text-secondary">
        {t("gallery.empty")}
      </p>
    );
  }

  return (
    <>
      <LightboxGallery
        images={lightbox.images}
        selectedIndex={lightbox.index}
        onClose={closeLightbox}
        onIndexChange={(index) =>
          setLightbox((current) => ({ ...current, index }))
        }
      />

      <div className="mt-10 sm:mt-12 space-y-4 sm:space-y-5">
        {categories.map((category) => {
          const isOpen = openId === category.id;
          const headerId = `gallery-category-header-${category.id}`;
          const panelId = `gallery-category-panel-${category.id}`;
          const count = category.images?.length ?? 0;

          return (
            <section
              key={category.id}
              className="overflow-hidden rounded-2xl border border-secondary/10 bg-background"
            >
              <h2>
                <button
                  type="button"
                  id={headerId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleCategory(category.id)}
                  className="flex w-full cursor-pointer items-center gap-4 p-4 text-left transition-colors hover:bg-primary/5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary sm:p-6"
                >
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-x-3 gap-y-2">
                      <span className="text-xl font-semibold text-foreground sm:text-2xl">
                        {tx(category.title)}
                      </span>
                      <span className="rounded-full border border-secondary/15 px-3 py-1 text-xs font-medium text-secondary">
                        {count} {t("gallery.count")}
                      </span>
                    </span>

                    {tx(category.description) && (
                      <span className="mt-2 block text-sm text-secondary">
                        {tx(category.description)}
                      </span>
                    )}
                  </span>

                  <span
                    aria-hidden="true"
                    className={`flex-center size-9 shrink-0 rounded-full border border-secondary/15 text-primary transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  >
                    <IoIosArrowDown />
                  </span>
                </button>
              </h2>

              <div
                id={panelId}
                role="region"
                aria-labelledby={headerId}
                hidden={!isOpen}
                className="px-3 pb-3 sm:px-6 sm:pb-6"
              >
                {count ? (
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
                    {category.images.map((image, index) => (
                      <button
                        key={`${image.src}-${index}`}
                        type="button"
                        onClick={() => openLightbox(category, index)}
                        className="group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-xl border border-secondary/10 bg-secondary/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      >
                        <img
                          src={image.src}
                          alt={tx(image.alt) || tx(category.title) || ""}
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
                ) : (
                  <p className="rounded-xl border border-dashed border-secondary/15 p-6 text-center text-sm text-secondary">
                    {t("gallery.empty")}
                  </p>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
};

const translatedText = PropTypes.oneOfType([PropTypes.string, PropTypes.object]);

GalleryCategories.propTypes = {
  categories: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      title: translatedText,
      description: translatedText,
      images: PropTypes.arrayOf(
        PropTypes.shape({
          src: PropTypes.string.isRequired,
          alt: translatedText,
        })
      ),
    })
  ).isRequired,
};

export default GalleryCategories;
