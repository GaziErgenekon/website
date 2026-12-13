import { useEffect, useState } from "react";
import { FaMapMarkedAlt } from "react-icons/fa";
import { mapData } from "../../constants";
import { useLanguage } from "../../i18n/LanguageContext";

const STORAGE_KEY = "ergenekon-map-provider";
const DEFAULT_PROVIDER = "osm";

const getStoredProvider = () => {
  if (typeof window === "undefined") return DEFAULT_PROVIDER;

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === "google" || saved === "osm" ? saved : DEFAULT_PROVIDER;
  } catch {
    return DEFAULT_PROVIDER;
  }
};

const MapToggle = () => {
  const { t, tx } = useLanguage();
  const [provider, setProvider] = useState(getStoredProvider);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, provider);
    } catch {
      // Gizli mod / depolama engeli: seçim yalnızca bu oturumda geçerli olur.
    }
  }, [provider]);

  const options = [
    { id: "google", label: t("contact.mapGoogle"), src: mapData.google },
    { id: "osm", label: t("contact.mapOSM"), src: mapData.osm },
  ];

  return (
    <div className="relative w-full h-[320px] sm:h-[400px] md:h-[450px] rounded-2xl overflow-hidden border border-secondary/20">
      {options.map((option) => (
        <iframe
          key={option.id}
          src={option.src}
          title={option.label}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className={`dark-map-filter absolute inset-0 w-full h-full border-0 transition-opacity duration-500 ${
            provider === option.id
              ? "opacity-100"
              : "opacity-0 pointer-events-none"
          }`}
        />
      ))}

      <div className="absolute inset-x-3 top-3 z-10 flex flex-col gap-2 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:items-start">
        <a
          href={mapData.osmLink}
          target="_blank"
          rel="noopener noreferrer"
          className="order-2 sm:order-1 justify-self-start flex max-w-full items-center gap-2 rounded-lg border border-secondary/20 bg-background/90 px-3 py-2 text-xs sm:text-sm font-medium text-foreground/80 shadow-lg backdrop-blur-sm transition-colors hover:border-primary/50 hover:text-foreground"
        >
          <FaMapMarkedAlt className="shrink-0 text-primary" />
          <span className="min-w-0">{tx(mapData.label)}</span>
          <span className="shrink-0 text-primary">
            ↗ {t("contact.mapOpen")}
          </span>
        </a>

        <div
          role="group"
          aria-label={`${t("contact.mapGoogle")} / ${t("contact.mapOSM")}`}
          className="order-1 sm:order-2 justify-self-center inline-flex items-center gap-1 rounded-full border border-secondary/20 bg-background/90 p-1 shadow-lg backdrop-blur-sm"
        >
          {options.map((option) => {
            const isActive = provider === option.id;

            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setProvider(option.id)}
                className={`rounded-full px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-semibold transition-colors ${
                  isActive
                    ? "bg-primary text-white"
                    : "text-foreground/60 hover:text-foreground"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <span className="hidden sm:block" aria-hidden="true" />
      </div>
    </div>
  );
};

export default MapToggle;
