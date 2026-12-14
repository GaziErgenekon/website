import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa6";
import { useLanguage } from "../../i18n/LanguageContext";
import { asset } from "../../libs/utils";
import { highlights } from "../../constants";

const AboutPreview = () => {
  const { t, tx } = useLanguage();

  return (
    <section className="w-full py-12 sm:py-16 bg-background text-foreground">
      <div id="about-us" className="container scroll-mt-28">
        <div className="text-center mb-10 sm:mb-14">
          <h3 className="text-3xl sm:text-4xl font-bold mb-3 sec-title">
            <span className="text-gradient-b from-foreground to-foreground/70">
              {t("about.heading")}
            </span>
          </h3>
          <p className="text-foreground/60 text-base sm:text-lg font-light">
            {t("aboutPage.subtitle")}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
          <div className="space-y-5">
            <h4 className="text-2xl sm:text-3xl font-semibold">
              {t("about.whoTitle")}
            </h4>
            <p className="text-foreground/70 leading-relaxed">
              {t("about.whoText")}
            </p>

            <div className="grid sm:grid-cols-2 gap-3 pt-2">
              {highlights.slice(0, 2).map((item) => (
                <div
                  key={tx(item.title)}
                  className="flex gap-3 rounded-xl border border-secondary/10 bg-foreground/[0.02] p-4"
                >
                  <item.icon className="text-primary mt-1 shrink-0" />
                  <div>
                    <h5 className="font-semibold">{tx(item.title)}</h5>
                    <p className="text-sm text-foreground/60 mt-1 line-clamp-2">
                      {tx(item.desc)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              to="/hakkimizda"
              className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-5 py-2.5 text-sm font-semibold text-primary hover:bg-primary/10 transition-colors"
            >
              {t("home.aboutCta")}
              <FaArrowRight className="text-xs" />
            </Link>
          </div>

          <div>
            <div className="relative rounded-2xl overflow-hidden border border-secondary/15 group">
              <img
                src={asset("/galeri/sergi.JPG")}
                alt={t("about.whatTitle")}
                loading="lazy"
                decoding="async"
                className="w-full h-72 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 hidden sm:block">
                <p className="text-sm text-foreground/80">
                  {t("about.whatText")}
                </p>
              </div>
            </div>
            <p className="sm:hidden mt-3 text-sm leading-relaxed text-foreground/60">
              {t("about.whatText")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
