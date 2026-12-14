import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { FaAward, FaCalendarDays, FaChevronRight } from "react-icons/fa6";
import { activityTypes } from "../../constants";
import { useLanguage } from "../../i18n/LanguageContext";

const ActivityTimeline = ({ activities = [] }) => {
  const { t, tx } = useLanguage();

  if (!activities.length) {
    return (
      <div className="col-center gap-3 rounded-2xl border border-dashed border-secondary/20 px-6 py-12 text-center">
        <FaCalendarDays
          className="text-3xl text-primary/60"
          aria-hidden="true"
        />
        <p className="text-sm text-secondary sm:text-base">
          {t("activities.empty")}
        </p>
      </div>
    );
  }

  const grouped = activities.reduce((acc, activity) => {
    const year = activity.year || "—";
    (acc[year] = acc[year] || []).push(activity);
    return acc;
  }, {});

  const years = Object.keys(grouped).sort((a, b) => b.localeCompare(a));

  return (
    <div className="relative mx-auto max-w-3xl space-y-10 border-l-2 border-primary/20 pl-6 sm:space-y-12 sm:pl-8">
      {years.map((year) => {
        const items = grouped[year];

        return (
          <div key={year} className="relative">
            <span
              className="absolute -left-[33px] top-1.5 size-4 rounded-full border-4 border-background bg-primary sm:-left-[43px] sm:size-5"
              aria-hidden="true"
            />

            <div className="mb-4 flex items-center gap-3">
              <h3 className="text-2xl font-bold text-foreground">{year}</h3>
              <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                {items.length}
                <span className="sr-only"> {t("activities.results")}</span>
              </span>
            </div>

            <div className="flex flex-col gap-3">
              {items.map((item) => {
                const badge = item.award
                  ? t("activities.awardBadge")
                  : tx(activityTypes[item.type]) || item.type;
                const dateLabel = tx(item.date);

                return (
                  <Link
                    key={item.id}
                    to={`/faaliyetler/${item.slug}`}
                    aria-label={`${tx(item.title)} — ${t("activities.open")}`}
                    className="group flex items-center gap-3 rounded-xl border border-secondary/10 bg-transparent p-3 transition-colors hover:border-primary/40 hover:bg-foreground/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 sm:gap-4"
                  >
                    <div className="flex h-16 w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-secondary/10 bg-foreground/5 sm:h-20 sm:w-28">
                      <img
                        src={item.cover}
                        alt={tx(item.title)}
                        loading="lazy"
                        decoding="async"
                        className={`size-full ${
                          item.imageFit || "object-cover"
                        } transition-transform duration-500 group-hover:scale-105`}
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="mb-1 flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                          {item.award && (
                            <FaAward
                              className="text-[9px]"
                              aria-hidden="true"
                            />
                          )}
                          {badge}
                        </span>
                        {dateLabel && (
                          <span className="text-xs text-foreground/50">
                            {dateLabel}
                          </span>
                        )}
                      </div>

                      <h4 className="line-clamp-2 text-sm font-semibold leading-snug text-foreground transition-colors group-hover:text-primary sm:text-base">
                        {tx(item.title)}
                      </h4>
                    </div>

                    <span className="hidden shrink-0 items-center gap-1 text-xs font-semibold text-primary sm:inline-flex">
                      {t("activities.open")}
                      <FaChevronRight
                        className="transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                    <FaChevronRight
                      className="shrink-0 text-xs text-primary sm:hidden"
                      aria-hidden="true"
                    />
                  </Link>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};

ActivityTimeline.propTypes = {
  activities: PropTypes.array,
};

export default ActivityTimeline;
