import ParticleBackground from "../common/ParticleBackground";
import Button from "../ui/Button";
import { useLanguage } from "../../i18n/LanguageContext";
import { asset } from "../../libs/utils";

const Hero = () => {
  const { t } = useLanguage();
  const scrollToNext = () => {
    const nextSection = document.querySelector("#about-us");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="hero"
      style={{ backgroundImage: `url(${asset("/hero-bg.jpg")})` }}
      className="relative min-h-svh flex-center pt-24 sm:pt-28 pb-8
                 bg-cover bg-center bg-no-repeat"
    >
      <ParticleBackground />

      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />

      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[300px] 
                    bg-primary/20 blur-[120px] rounded-full animate-pulse-slow"
      />

      <div className="relative text-center">
        <img
          src={asset("/logo-full.png")}
          alt="Ergenekon Logo"
          loading="eager"
          fetchPriority="high"
          className="w-36 xs:w-44 sm:w-64 md:w-80 object-contain mx-auto mb-3 sm:mb-6 animate-pulse-slow hover:scale-110 hover:rotate-3
                             transition-all duration-700 ease-out cursor-pointer
                             drop-shadow-[0_0_30px_rgba(220,38,38,0.5)]
                             hover:drop-shadow-[0_0_50px_rgba(220,38,38,0.9)]"
        />

        <p
          className="font-exo text-white font-bold text-xs sm:text-sm md:text-base tracking-[0.3em] 
                    uppercase mb-3 sm:mb-4 animate-fade-in px-4
                    drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]
                    hover:drop-shadow-[0_0_20px_rgba(255,255,255,0.6)]
                    hover:tracking-[0.4em] transition-all duration-300 cursor-default"
        >
          {t("hero.subtitle")}
        </p>

        <h1
          className="font-orbitron text-2xl sm:text-3xl md:text-4xl lg:text-6xl xl:text-7xl 
                             font-bold text-white mb-4 sm:mb-6 tracking-tight px-4
                             transition-all duration-500 ease-out
                             hover:tracking-widest cursor-default
                             group"
        >
          {t("hero.title").split(" ").map((word, index, arr) => (
            <span
              key={index}
              className={`inline-block transition-all duration-300 ${
                index !== arr.length - 1 ? "mr-3 lg:mr-5" : ""
              } 
                                      ${
                                        index === 0
                                          ? "text-primary drop-shadow-[0_0_20px_rgba(220,38,38,0.8)] hover:drop-shadow-[0_0_35px_rgba(220,38,38,1)]"
                                          : "text-white hover:text-ergenekon-silver"
                                      }`}
            >
              {word}
            </span>
          ))}
        </h1>

        <p
          className="font-exo text-secondary text-sm xs:text-base sm:text-lg md:text-xl max-w-2xl mx-auto
                    mb-6 sm:mb-8 leading-relaxed font-bold px-4
                    hover:text-white transition-colors duration-300"
        >
          {t("hero.description")}
        </p>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4">
          <Button asChild variant="default" colorMode="primary" size="lg">
            <a href="#activities">{t("hero.ctaPrimary")}</a>
          </Button>

          <Button asChild variant="outline" colorMode="primary" size="lg">
            <a href="#contact">{t("hero.ctaSecondary")}</a>
          </Button>
        </div>

      </div>
        <Button
          onClick={scrollToNext}
          variant="elevated"
          colorMode="primary"
          className="absolute bottom-6 right-6 lg:bottom-8 lg:right-8 animate-bounce cursor-pointer z-50 max-lg:!hidden"
          aria-label="Scroll to next section"
        >
          <svg
            className="w-6 h-6 transition-colors duration-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </Button>

      <div
        className="absolute bottom-0 left-0 right-0 h-32 
                    bg-gradient-to-t from-ergenekon-dark to-transparent"
      />
    </section>
  );
};

export default Hero;
