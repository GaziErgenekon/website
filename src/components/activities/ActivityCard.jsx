import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { FaArrowRight, FaAward } from "react-icons/fa6";
import { activityTypes } from "../../constants";
import { useLanguage } from "../../i18n/LanguageContext";

const CARD_CLASS =
  "group flex w-full flex-col overflow-hidden rounded-2xl border border-secondary/10 bg-transparent text-left transition-colors duration-300 hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60";

const ActivityCard = ({ activity, mode = "link", onOpen }) => {
  const { t, tx } = useLanguage();

  if (!activity) return null;

  const badge = activity.award
    ? t("activities.awardBadge")
    : tx(activityTypes[activity.type]) || activity.type;
  const ariaLabel = `${tx(activity.title)} — ${t("activities.open")}`;

  const content = (
    <>
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-foreground/5">
        <img
          src={activity.cover}
          alt={tx(activity.title)}
          loading="lazy"
          decoding="async"
          className={`size-full ${
            activity.imageFit || "object-cover"
          } transition-transform duration-500 group-hover:scale-[1.03]`}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />

        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-background/80 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary backdrop-blur">
          {activity.award && (
            <FaAward className="text-[10px]" aria-hidden="true" />
          )}
          {badge}
        </span>

        {activity.year && (
          <span className="absolute right-3 top-3 rounded-full border border-secondary/20 bg-background/80 px-2.5 py-1 text-xs font-medium text-foreground/80 backdrop-blur">
            {activity.year}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4 sm:p-5">
        <h3 className="line-clamp-2 text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-primary sm:text-xl">
          {tx(activity.title)}
        </h3>

        <p className="line-clamp-3 text-sm leading-relaxed text-secondary">
          {tx(activity.summary)}
        </p>

        <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-primary/80 transition-colors group-hover:text-primary">
          {t("activities.open")}
          <FaArrowRight
            className="text-xs transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </div>
    </>
  );

  if (mode === "modal") {
    return (
      <button
        type="button"
        onClick={() => onOpen?.(activity)}
        aria-label={ariaLabel}
        aria-haspopup="dialog"
        className={CARD_CLASS}
      >
        {content}
      </button>
    );
  }

  return (
    <Link
      to={`/faaliyetler/${activity.slug}`}
      aria-label={ariaLabel}
      className={CARD_CLASS}
    >
      {content}
    </Link>
  );
};

ActivityCard.propTypes = {
  activity: PropTypes.shape({
    slug: PropTypes.string.isRequired,
    type: PropTypes.string,
    award: PropTypes.bool,
    year: PropTypes.string,
    title: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
    summary: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
    cover: PropTypes.string,
    imageFit: PropTypes.string,
  }).isRequired,
  mode: PropTypes.oneOf(["link", "modal"]),
  onOpen: PropTypes.func,
};

export default ActivityCard;
