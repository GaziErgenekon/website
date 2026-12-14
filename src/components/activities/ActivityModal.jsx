import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { FaArrowRight, FaCalendarDays } from "react-icons/fa6";
import Modal from "../ui/Modal";
import { activityTypes } from "../../constants";
import { useLanguage } from "../../i18n/LanguageContext";

const ActivityModal = ({ activity, onClose }) => {
  const { t, tx } = useLanguage();

  const close = () => onClose?.();
  const badge = activity
    ? activity.award
      ? t("activities.awardBadge")
      : tx(activityTypes[activity.type]) || activity.type
    : "";
  const dateLabel = activity ? tx(activity.date) : "";

  return (
    <Modal
      open={!!activity}
      closeModal={close}
      maxWidth="sm:w-[760px]"
      ariaLabel={activity ? tx(activity.title) : t("activities.heading")}
    >
      <>
        {activity && (
          <div className="space-y-4">
            <div className="relative h-48 w-full overflow-hidden rounded-xl border border-secondary/10 bg-foreground/5 sm:h-64">
              <img
                src={activity.cover}
                alt={tx(activity.title)}
                loading="lazy"
                decoding="async"
                className={`size-full ${activity.imageFit || "object-cover"}`}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
              <span className="absolute left-3 top-3 inline-flex items-center rounded-full border border-primary/30 bg-background/80 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary backdrop-blur">
                {badge}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-secondary">
              <span className="inline-flex items-center gap-1.5">
                <FaCalendarDays className="text-primary" aria-hidden="true" />
                {dateLabel}
                {activity.year &&
                  String(dateLabel) !== String(activity.year) && (
                    <span className="text-foreground/40">
                      · {activity.year}
                    </span>
                  )}
              </span>
              {activity.award && (
                <span className="rounded-full border border-secondary/15 px-2.5 py-0.5 text-xs">
                  {tx(activityTypes[activity.type]) || activity.type}
                </span>
              )}
            </div>

            <h3 className="pr-8 text-xl font-bold leading-snug text-foreground sm:text-2xl">
              {tx(activity.title)}
            </h3>

            <p className="text-sm leading-relaxed text-secondary sm:text-base">
              {tx(activity.summary)}
            </p>

            {activity.gallery?.length > 0 && (
              <div className="grid grid-cols-3 gap-2">
                {activity.gallery.slice(0, 3).map((image, index) => (
                  <div
                    key={`${image}-${index}`}
                    className="aspect-[16/10] overflow-hidden rounded-lg border border-secondary/10 bg-foreground/5"
                  >
                    <img
                      src={image}
                      alt={`${tx(activity.title)} — ${index + 1}`}
                      loading="lazy"
                      decoding="async"
                      className={`size-full ${
                        activity.imageFit || "object-cover"
                      }`}
                    />
                  </div>
                ))}
              </div>
            )}

            <div className="flex justify-end pt-1">
              <Link
                to={`/faaliyetler/${activity.slug}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:w-auto"
              >
                {t("activities.detail")}
                <FaArrowRight className="text-xs" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </>
    </Modal>
  );
};

ActivityModal.propTypes = {
  activity: PropTypes.object,
  onClose: PropTypes.func.isRequired,
};

export default ActivityModal;
