import { Link, useParams } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa6";
import ActivityDetailContent from "../components/activities/ActivityDetailContent";
import { getActivityBySlug } from "../constants";
import useDocumentMeta from "../hooks/useDocumentMeta";
import { useLanguage } from "../i18n/LanguageContext";

const FaaliyetDetay = () => {
  const { slug } = useParams();
  const { t, tx } = useLanguage();
  const activity = getActivityBySlug(slug);

  useDocumentMeta(
    activity ? tx(activity.title) : t("activities.notFound"),
    activity ? tx(activity.summary) : t("meta.activityDesc"),
  );

  return (
    <div className="pb-16 pt-28 sm:pb-20 sm:pt-36">
      <div className="container">
        {activity ? (
          <>
            <Link
              to="/faaliyetler"
              className="inline-flex items-center gap-2 rounded-full border border-secondary/15 px-4 py-2 text-sm font-semibold text-secondary transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
            >
              <FaArrowLeft className="text-xs" aria-hidden="true" />
              {t("activities.back")}
            </Link>

            <div className="mt-6 sm:mt-8">
              <ActivityDetailContent activity={activity} />
            </div>
          </>
        ) : (
          <div className="mx-auto max-w-2xl rounded-2xl border border-secondary/10 bg-foreground/[0.02] px-6 py-12 text-center sm:px-10 sm:py-16">
            <h1 className="sec-title text-3xl font-bold text-gradient-br from-foreground to-foreground/20 sm:text-4xl">
              {t("activities.notFound")}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-secondary sm:text-base">
              {t("activities.notFoundText")}
            </p>
            <Link
              to="/faaliyetler"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <FaArrowLeft className="text-xs" aria-hidden="true" />
              {t("activities.back")}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default FaaliyetDetay;
