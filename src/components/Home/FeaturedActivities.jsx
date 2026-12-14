import { useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa6";
import { getFeaturedActivities } from "../../constants";
import ActivityCard from "../activities/ActivityCard";
import ActivityModal from "../activities/ActivityModal";
import { useLanguage } from "../../i18n/LanguageContext";

const FeaturedActivities = () => {
  const { t } = useLanguage();
  const [selected, setSelected] = useState(null);
  const featured = getFeaturedActivities(6);

  return (
    <section id="activities" className="w-full scroll-mt-28 py-12 sm:py-16">
      <div className="container">
        <div className="mb-10 text-center sm:mb-12">
          <h2 className="sec-title text-3xl font-bold text-gradient-br from-foreground to-foreground/20 md:text-4xl">
            {t("home.featuredActivities")}
          </h2>
          <p className="mt-3 text-base font-light text-secondary">
            {t("home.featuredActivitiesSubtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featured.map((activity) => (
            <ActivityCard
              key={activity.id}
              activity={activity}
              mode="modal"
              onOpen={setSelected}
            />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            to="/faaliyetler"
            className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-6 py-2.5 text-sm font-semibold text-primary transition-colors hover:border-primary hover:bg-primary/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
          >
            {t("home.activitiesCta")}
            <FaArrowRight className="text-xs" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <ActivityModal activity={selected} onClose={() => setSelected(null)} />
    </section>
  );
};

export default FeaturedActivities;
