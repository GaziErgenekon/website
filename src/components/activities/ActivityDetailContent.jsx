import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import {
  FaArrowUpRightFromSquare,
  FaAward,
  FaCalendarDays,
  FaChevronRight,
} from "react-icons/fa6";
import GalleryTemplate from "../common/GalleryTemplate";
import {
  activityTypes,
  peopleById,
  projectsBySlug,
} from "../../constants";
import { useLanguage } from "../../i18n/LanguageContext";

const COLOR_VARIANTS = {
  primary: "inset-shadow-primary/30 border-primary/10 from-primary/20",
  secondary: "inset-shadow-secondary/30 border-secondary/10 from-secondary/20",
  third: "inset-shadow-third/30 border-third/10 from-third/20",
  success: "inset-shadow-success/30 border-success/10 from-success/20",
};

const SECTION_TITLE =
  "sec-title mb-6 text-2xl font-semibold text-gradient-br from-foreground to-foreground/20 sm:mb-8 sm:text-3xl";

const getInitials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

// "**vurgu**" -> <strong>vurgu</strong>
const renderRich = (value) =>
  String(value ?? "")
    .split(/\*\*(.+?)\*\*/g)
    .map((part, index) =>
      index % 2 === 1 ? <strong key={index}>{part}</strong> : part,
    );

const ActivityDetailContent = ({ activity }) => {
  const { t, tx } = useLanguage();

  if (!activity) return null;

  const detail = activity.detail;
  const typeLabel = tx(activityTypes[activity.type]) || activity.type;
  const dateLabel = tx(activity.date);
  const people = (activity.people || [])
    .map((id) => peopleById[id])
    .filter(Boolean);
  const projects = (activity.projects || [])
    .map((slug) => projectsBySlug[slug])
    .filter(Boolean);
  const gallery = activity.gallery || [];

  const sourcesBlock =
    activity.sources?.length > 0 ? (
      <section>
        <h2 className={SECTION_TITLE}>
          {tx(detail?.sourcesTitle) || t("activities.sources")}
        </h2>
        <p className="mx-auto -mt-2 mb-6 max-w-2xl text-center text-sm text-secondary sm:mb-8 sm:text-base">
          {tx(detail?.sourcesSubtitle) || t("activities.sourcesSubtitle")}
        </p>

        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
          {activity.sources.map((source) => (
            <a
              key={`${source.url}-${tx(source.title)}`}
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${tx(source.title)} — ${tx(source.label)}`}
              className="group flex flex-col items-center gap-4 rounded-2xl border border-secondary/10 bg-transparent p-5 text-center transition-colors hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 sm:p-6"
            >
              <div className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-full border border-secondary/20 bg-white p-3">
                <img
                  src={source.logo}
                  alt={tx(source.title)}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-contain"
                />
              </div>

              <div>
                <h3 className="text-lg font-semibold text-foreground transition-colors group-hover:text-primary sm:text-xl">
                  {tx(source.title)}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-secondary">
                  {tx(source.desc)}
                </p>
              </div>

              <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                {tx(source.label)}
                <FaArrowUpRightFromSquare
                  className="text-xs"
                  aria-hidden="true"
                />
              </span>
            </a>
          ))}
        </div>
      </section>
    ) : null;

  const galleryBlock =
    gallery.length > 0 ? (
      <section>
        <GalleryTemplate
          headerTitle={tx(detail?.galleryTitle) || t("activities.gallery")}
          imagesArr={gallery}
        />
      </section>
    ) : null;

  return (
    <article className="space-y-12 sm:space-y-16">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl border border-secondary/10 sm:rounded-3xl">
        <div className="absolute inset-0 bg-foreground/5">
          <img
            src={detail?.heroImage || activity.cover}
            alt={tx(activity.title)}
            className={`size-full ${activity.imageFit || "object-cover"}`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/20" />
        </div>

        <div className="relative flex min-h-[340px] flex-col justify-end gap-4 p-5 sm:min-h-[440px] sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            {activity.award && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary backdrop-blur">
                <FaAward className="text-[10px]" aria-hidden="true" />
                {t("activities.awardBadge")}
              </span>
            )}
            <span className="rounded-full border border-secondary/20 bg-background/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-foreground/80 backdrop-blur">
              {typeLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-secondary/15 bg-background/70 px-3 py-1 text-xs text-secondary backdrop-blur">
              <FaCalendarDays aria-hidden="true" />
              {dateLabel}
              {activity.year && String(dateLabel) !== String(activity.year) && (
                <span className="text-foreground/40">· {activity.year}</span>
              )}
            </span>
          </div>

          <h1 className="max-w-4xl text-3xl font-bold leading-tight text-foreground sm:text-4xl md:text-5xl">
            {tx(activity.title)}
          </h1>

          <p className="max-w-3xl text-sm leading-relaxed text-foreground/75 sm:text-base md:text-lg">
            {tx(activity.summary)}
          </p>
        </div>
      </section>

      {detail ? (
        <>
          {/* Öne çıkan mesaj */}
          {(detail.heroTitle || detail.heroDesc) && (
            <section className="rounded-2xl border border-primary/20 bg-radial-[at_50%_0%] from-primary/10 to-transparent p-5 sm:p-8">
              {detail.heroTitle && (
                <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
                  {tx(detail.heroTitle)}
                </h2>
              )}
              {detail.heroDesc && (
                <p className="mt-3 max-w-4xl text-sm leading-relaxed text-secondary sm:text-base">
                  {tx(detail.heroDesc)}
                </p>
              )}
            </section>
          )}

          {/* Hakkında */}
          {detail.aboutTitle && (
            <section>
              <h2 className={SECTION_TITLE}>{tx(detail.aboutTitle)}</h2>
              <div className="grid items-center gap-5 sm:gap-8 md:grid-cols-2">
                <div className="rounded-2xl border border-secondary/10 bg-foreground/[0.02] p-5 sm:p-8">
                  <p className="text-sm leading-relaxed text-foreground/80 sm:text-base">
                    {renderRich(tx(detail.aboutText))}
                  </p>
                </div>

                {detail.aboutLogo && (
                  <div className="flex min-h-[220px] items-center justify-center overflow-hidden rounded-2xl border border-secondary/10 bg-foreground/5 sm:min-h-[300px]">
                    <img
                      src={detail.aboutLogo}
                      alt={tx(detail.aboutTitle)}
                      loading="lazy"
                      decoding="async"
                      className={`size-full object-contain ${
                        detail.aboutLogoClass || "p-8"
                      }`}
                    />
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Proje vurgusu */}
          {detail.projectTitle && (
            <section className="rounded-2xl border border-primary/20 bg-radial-[at_50%_0%] from-primary/15 to-transparent px-5 py-8 text-center sm:px-8 sm:py-12">
              {detail.badge && (
                <span className="inline-block rounded-full bg-primary/20 px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-primary sm:px-6 sm:py-2 sm:text-sm">
                  {tx(detail.badge)}
                </span>
              )}
              <h2 className="mt-4 text-2xl font-bold text-foreground sm:text-3xl md:text-4xl">
                {tx(detail.projectTitle)}
              </h2>
              {detail.projectText && (
                <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-secondary sm:text-base">
                  {renderRich(tx(detail.projectText))}
                </p>
              )}
            </section>
          )}

          {/* İstatistikler */}
          {detail.stats?.length > 0 && (
            <section>
              <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                {detail.stats.map((stat) => (
                  <div
                    key={stat.title}
                    className={`col-center gap-2 rounded-xl border bg-radial-[at_50%_75%] to-100% p-4 inset-shadow-sm sm:p-6 ${
                      COLOR_VARIANTS[stat.color] || COLOR_VARIANTS.primary
                    }`}
                  >
                    <div className="text-2xl font-semibold text-gradient-br from-foreground to-foreground/20 sm:text-3xl xl:text-4xl">
                      {stat.title}
                    </div>
                    <p className="text-center text-sm font-semibold sm:text-lg">
                      {tx(stat.value)}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Video */}
          {detail.video?.embed && (
            <section>
              <h2 className={SECTION_TITLE}>{tx(detail.video.heading)}</h2>
              <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-secondary/10 bg-black">
                <iframe
                  src={detail.video.embed}
                  title={tx(detail.video.title)}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 size-full"
                />
              </div>
            </section>
          )}

          {/* Resmi profil kartı */}
          {detail.profileCard && (
            <section>
              <h2 className={SECTION_TITLE}>
                {tx(detail.profileCard.heading)}
              </h2>
              <p className="mx-auto -mt-2 mb-6 max-w-2xl text-center text-sm text-secondary sm:mb-8 sm:text-base">
                {tx(detail.profileCard.subheading)}
              </p>

              <a
                href={detail.profileCard.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${tx(detail.profileCard.title)} — ${tx(detail.profileCard.button)}`}
                className="group relative block min-h-[320px] overflow-hidden rounded-2xl border border-secondary/10 transition-transform duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 sm:min-h-[380px] sm:hover:-translate-y-1"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-40 blur-sm transition-opacity duration-500 group-hover:opacity-30"
                  style={{
                    backgroundImage: `url('${detail.profileCard.bgImage}')`,
                  }}
                />
                <div className="absolute inset-0 bg-black/70 transition-colors duration-500 group-hover:bg-black/60" />

                <div className="relative z-10 col-center h-full min-h-[320px] gap-4 p-5 text-center sm:min-h-[380px] sm:p-8">
                  <div className="flex size-20 items-center justify-center rounded-full border border-white/20 bg-white/10 p-3 backdrop-blur-md transition-transform duration-300 group-hover:scale-105 sm:size-24">
                    <img
                      src={detail.profileCard.logo}
                      alt={tx(detail.profileCard.title)}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-contain"
                    />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-white transition-colors duration-300 group-hover:text-primary sm:text-2xl md:text-3xl">
                      {tx(detail.profileCard.title)}
                    </h3>
                    <p className="mx-auto max-w-lg text-sm text-gray-300 sm:text-base">
                      {tx(detail.profileCard.desc)}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-primary/20">
                    {tx(detail.profileCard.button)}
                  </span>
                </div>
              </a>
            </section>
          )}

          {sourcesBlock}
          {galleryBlock}
        </>
      ) : (
        <>
          {/* Gövde metni */}
          {activity.body && (
            <section className="mx-auto max-w-4xl rounded-2xl border border-secondary/10 bg-foreground/[0.02] p-5 sm:p-8">
              {String(tx(activity.body))
                .split(/\n{2,}/)
                .filter(Boolean)
                .map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-sm leading-relaxed text-foreground/80 sm:text-base [&:not(:first-child)]:mt-4"
                  >
                    {renderRich(paragraph)}
                  </p>
                ))}
            </section>
          )}

          {galleryBlock}
          {sourcesBlock}
        </>
      )}

      {/* Paydaşlar */}
      {activity.partners?.length > 0 && (
        <section>
          <h2 className={SECTION_TITLE}>{t("activities.partners")}</h2>
          <p className="mx-auto -mt-2 mb-6 max-w-2xl text-center text-sm text-secondary sm:mb-8 sm:text-base">
            {t("activities.partnersSubtitle")}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {activity.partners.map((partner) => (
              <div
                key={partner.name}
                className="rounded-xl border border-secondary/10 bg-foreground/[0.02] px-5 py-3 text-center"
              >
                <p className="font-semibold text-foreground">{partner.name}</p>
                {partner.desc && (
                  <p className="mt-1 text-xs text-secondary">
                    {tx(partner.desc)}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* İlgili kişiler */}
      {people.length > 0 && (
        <section>
          <h2 className={SECTION_TITLE}>{t("activities.relatedPeople")}</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {people.map((person) => {
              const position = person.positions?.[0];
              const href =
                person.status === "alumni"
                  ? `/iz-birakanlar?uye=${person.slug}`
                  : `/ekibimiz?uye=${person.slug}`;

              return (
                <Link
                  key={person.id}
                  to={href}
                  aria-label={`${person.name} — ${t("common.viewProfile")}`}
                  className="group flex items-center gap-3 rounded-xl border border-secondary/10 bg-transparent p-3 transition-colors hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 sm:gap-4"
                >
                  {person.image ? (
                    <img
                      src={person.image}
                      alt={person.name}
                      loading="lazy"
                      decoding="async"
                      className="size-14 shrink-0 rounded-full border border-secondary/20 object-cover sm:size-16"
                    />
                  ) : (
                    <span className="flex size-14 shrink-0 items-center justify-center rounded-full border border-secondary/20 bg-secondary/10 text-sm font-bold text-foreground/50 sm:size-16">
                      {getInitials(person.name)}
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-foreground transition-colors group-hover:text-primary">
                      {person.name}
                    </p>
                    {position?.title && (
                      <p className="truncate text-xs text-secondary sm:text-sm">
                        {tx(position.title)}
                      </p>
                    )}
                  </div>
                  <FaChevronRight
                    className="ml-auto shrink-0 text-xs text-primary"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* İlgili projeler */}
      {projects.length > 0 && (
        <section>
          <h2 className={SECTION_TITLE}>{t("activities.relatedProjects")}</h2>
          <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.slug}
                className="flex flex-col overflow-hidden rounded-2xl border border-secondary/10 bg-transparent transition-colors hover:border-primary/40"
              >
                <div className="flex h-36 items-center justify-center border-b border-secondary/10 bg-foreground/[0.02] p-4 sm:h-44 sm:p-6">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="max-h-full w-auto object-contain"
                  />
                </div>

                <div className="flex flex-1 flex-col gap-2 p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-foreground sm:text-xl">
                      {project.title}
                    </h3>
                    <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                      {tx(project.status)}
                    </span>
                  </div>

                  {project.category && (
                    <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
                      {tx(project.category)}
                    </p>
                  )}

                  <p className="line-clamp-3 text-sm leading-relaxed text-secondary">
                    {tx(project.description)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </article>
  );
};

ActivityDetailContent.propTypes = {
  activity: PropTypes.object.isRequired,
};

export default ActivityDetailContent;
