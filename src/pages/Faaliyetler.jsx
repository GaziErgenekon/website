import { useMemo, useState } from "react";
import { activities, getActivityYears } from "../constants";
import ActivityCard from "../components/activities/ActivityCard";
import ActivityTimeline from "../components/activities/ActivityTimeline";
import useDocumentMeta from "../hooks/useDocumentMeta";
import { useLanguage } from "../i18n/LanguageContext";

const YEARS = getActivityYears();

const TYPE_FILTERS = [
  { key: "all", label: "activities.all" },
  { key: "achievements", label: "activities.achievements" },
  { key: "eventsSupport", label: "activities.eventsSupport" },
];

const chipClass = (isActive) =>
  `rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 sm:px-4 ${
    isActive
      ? "border-primary bg-primary/20 text-primary"
      : "border-secondary/15 text-secondary hover:border-primary/40 hover:text-foreground"
  }`;

const Faaliyetler = () => {
  const { t } = useLanguage();
  useDocumentMeta(t("meta.activitiesTitle"), t("meta.activitiesDesc"));

  const [typeFilter, setTypeFilter] = useState("all");
  const [yearFilter, setYearFilter] = useState("all");

  const filtered = useMemo(
    () =>
      activities.filter((activity) => {
        const typeMatches =
          typeFilter === "all" ||
          (typeFilter === "achievements"
            ? activity.award || activity.type === "competition"
            : typeFilter === "eventsSupport"
              ? activity.type === "event" || activity.type === "support"
              : activity.type === typeFilter);
        const yearMatches =
          yearFilter === "all" || activity.year === yearFilter;

        return typeMatches && yearMatches;
      }),
    [typeFilter, yearFilter],
  );

  const hasActiveFilter = typeFilter !== "all" || yearFilter !== "all";

  return (
    <div className="pb-16 pt-28 sm:pb-20 sm:pt-36">
      <div className="container">
        <header className="mb-8 text-center sm:mb-10">
          <h1 className="sec-title text-3xl font-bold text-gradient-br from-foreground to-foreground/20 sm:text-4xl md:text-5xl">
            {t("activities.heading")}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm font-light leading-relaxed text-secondary sm:text-base">
            {t("activities.subtitle")}
          </p>
        </header>

        <div className="mb-6 space-y-4 rounded-2xl border border-secondary/10 bg-foreground/[0.02] p-4 sm:mb-8 sm:p-5">
          <div
            role="group"
            aria-label={t("common.filter")}
            className="flex flex-wrap items-center gap-2"
          >
            {TYPE_FILTERS.map((filter) => (
              <button
                key={filter.key}
                type="button"
                onClick={() => setTypeFilter(filter.key)}
                aria-pressed={typeFilter === filter.key}
                className={chipClass(typeFilter === filter.key)}
              >
                {t(filter.label)}
              </button>
            ))}
          </div>

          <div className="h-px w-full bg-secondary/10" />

          <div
            role="group"
            aria-label={t("activities.year")}
            className="flex flex-wrap items-center gap-2"
          >
            <span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-foreground/40">
              {t("activities.year")}
            </span>
            <button
              type="button"
              onClick={() => setYearFilter("all")}
              aria-pressed={yearFilter === "all"}
              className={chipClass(yearFilter === "all")}
            >
              {t("activities.allYears")}
            </button>
            {YEARS.map((year) => (
              <button
                key={year}
                type="button"
                onClick={() => setYearFilter(year)}
                aria-pressed={yearFilter === year}
                className={chipClass(yearFilter === year)}
              >
                {year}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <p aria-live="polite" className="text-sm text-secondary">
            <span className="font-semibold text-foreground">
              {filtered.length}
            </span>{" "}
            {t("activities.results")}
          </p>

          {hasActiveFilter && (
            <button
              type="button"
              onClick={() => {
                setTypeFilter("all");
                setYearFilter("all");
              }}
              className="text-sm font-semibold text-primary transition-colors hover:text-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
            >
              {t("activities.clearFilters")}
            </button>
          )}
        </div>

        {filtered.length > 0 && (
          <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((activity) => (
              <ActivityCard
                key={activity.id}
                activity={activity}
                mode="link"
              />
            ))}
          </div>
        )}

        <section className="mt-14 sm:mt-20">
          <div className="text-center">
            <h2 className="sec-title text-2xl font-bold text-gradient-br from-foreground to-foreground/20 sm:text-3xl">
              {t("activities.timeline")}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm font-light text-secondary sm:text-base">
              {t("activities.timelineSubtitle")}
            </p>
          </div>

          <div className="mt-8 sm:mt-12">
            <ActivityTimeline activities={filtered} />
          </div>
        </section>
      </div>
    </div>
  );
};

export default Faaliyetler;
