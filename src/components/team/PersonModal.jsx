import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { FaLinkedinIn } from "react-icons/fa";
import Modal from "../ui/Modal";
import Button from "../ui/Button";
import {
  activitiesBySlug,
  projectsBySlug,
  ROLES,
} from "../../constants";
import {
  getGazisiberEventUrl,
  getGazisiberPerson,
  getGazisiberTeamUrl,
} from "../../data/gazisiber";
import { useLanguage } from "../../i18n/LanguageContext";

const getInitials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

const HIDDEN_ROLE_TITLES = new Set([ROLES.management, ROLES.audit]);

const getPrimaryRole = (positions) =>
  positions.find((position) => position.current)?.title ??
  positions[0]?.title ??
  "";

const SectionHeading = ({ id, children }) => (
  <h4
    id={id}
    className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-primary"
  >
    {children}
  </h4>
);

const PersonModal = ({ person, onClose }) => {
  const { t, tx, lang } = useLanguage();

  if (!person) return null;

  const isAlumni = person.status === "alumni";
  const initials = getInitials(person.name);
  const positions = (person.positions ?? []).filter(
    (position) => !HIDDEN_ROLE_TITLES.has(position.title),
  );
  const primaryRole = getPrimaryRole(positions);
  const gazisiber = getGazisiberPerson(person);
  const gazisiberSummary = gazisiber
    ? lang === "tr"
      ? `${gazisiber.positions.length} görev · ${gazisiber.events.length} faaliyet`
      : `${gazisiber.positions.length} positions · ${gazisiber.events.length} activities`
    : "";

  const projectEntries = (person.projects ?? [])
    .map((entry) => ({ entry, project: projectsBySlug[entry.slug] }))
    .filter(({ project }) => Boolean(project));

  const relatedActivities = (person.activities ?? [])
    .map((slug) => activitiesBySlug[slug])
    .filter(Boolean);

  return (
    <Modal
      open
      closeModal={onClose}
      maxWidth="sm:w-[900px]"
      ariaLabel={person.name}
    >
      <div className="space-y-6 pt-1">
        {/* Profil başlığı */}
        <div className="flex flex-col gap-5 border-b border-secondary/10 pb-5 pr-6 sm:flex-row sm:items-center sm:gap-6 sm:pb-6">
          <div className="relative size-32 shrink-0 overflow-hidden rounded-2xl border border-secondary/15 bg-secondary/10 sm:size-40">
            <span className="absolute inset-0 flex-center text-3xl font-bold text-foreground/40">
              {initials}
            </span>
            {person.image && (
              <img
                src={person.image}
                alt={person.name}
                loading="lazy"
                decoding="async"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
                className="relative size-full object-cover"
              />
            )}
          </div>

          <div className="flex min-w-0 flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-2xl font-bold text-foreground sm:text-3xl">
                {person.name}
              </h3>
              <span
                className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                  isAlumni
                    ? "border-secondary/25 bg-secondary/10 text-secondary"
                    : "border-success/30 bg-success/10 text-success"
                }`}
              >
                {isAlumni ? t("team.alumniBadge") : t("team.active")}
              </span>
            </div>

            {primaryRole && (
              <p className="font-semibold text-primary">{tx(primaryRole)}</p>
            )}

            {person.linkedin && (
              <Button
                asChild
                variant="outline"
                colorMode="info"
                size="sm"
                className="mt-1 w-max rounded-full"
              >
                <a
                  href={person.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${person.name} LinkedIn`}
                >
                  <FaLinkedinIn size={13} />
                  LinkedIn
                </a>
              </Button>
            )}

            {gazisiber && (
              <a
                href={getGazisiberTeamUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex w-max items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:border-primary/60 hover:bg-primary/15"
              >
                {t("team.gazisiber")} · {gazisiberSummary}
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>

        {/* Görevler */}
        {positions.length > 0 && (
          <section aria-labelledby="person-positions-heading">
            <SectionHeading id="person-positions-heading">
              {t("team.positions")}
            </SectionHeading>
            <div className="grid gap-3 sm:grid-cols-2">
              {positions.map((position, index) => (
                <div
                  key={`${tx(position.org)}-${index}`}
                  className="rounded-xl border border-secondary/10 bg-foreground/[0.02] p-4"
                >
                  <p className="text-[11px] uppercase tracking-wider text-foreground/40">
                    {tx(position.org)}
                  </p>
                  <p className="mt-1 font-semibold text-foreground">
                    {tx(position.title)}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-foreground/50">
                    <span>{position.period}</span>
                    <span
                      className={`rounded-full border px-2 py-0.5 font-medium ${
                        position.current
                          ? "border-success/30 bg-success/10 text-success"
                          : "border-secondary/15 bg-foreground/5 text-foreground/50"
                      }`}
                    >
                      {position.current
                        ? t("team.current")
                        : t("team.pastPeriod")}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {gazisiber && gazisiber.positions.length > 0 && (
          <section aria-labelledby="person-gazisiber-positions-heading">
            <SectionHeading id="person-gazisiber-positions-heading">
              {t("team.gazisiberPositions")}
            </SectionHeading>
            <div className="grid gap-3 sm:grid-cols-2">
              {gazisiber.positions.map((position, index) => (
                <div
                  key={`${tx(position.org)}-${index}`}
                  className="rounded-xl border border-secondary/10 bg-foreground/[0.02] p-4"
                >
                  <p className="text-[11px] uppercase tracking-wider text-foreground/40">
                    {tx(position.org)}
                  </p>
                  <p className="mt-1 font-semibold text-foreground">
                    {tx(position.title)}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-foreground/50">
                    <span>{position.period}</span>
                    {position.term && <span>· {tx(position.term)}</span>}
                    <span
                      className={`rounded-full border px-2 py-0.5 font-medium ${
                        position.current
                          ? "border-success/30 bg-success/10 text-success"
                          : "border-secondary/15 bg-foreground/5 text-foreground/50"
                      }`}
                    >
                      {position.current
                        ? t("team.current")
                        : t("team.pastPeriod")}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Projeler */}
          <section aria-labelledby="person-projects-heading">
            <SectionHeading id="person-projects-heading">
              {t("team.projects")}
            </SectionHeading>
            {projectEntries.length > 0 ? (
              <div className="space-y-2.5">
                {projectEntries.map(({ entry, project }) => (
                  <div
                    key={project.slug}
                    className="flex items-center gap-3 rounded-xl border border-secondary/10 bg-foreground/[0.02] p-3"
                  >
                    <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-secondary/10 bg-foreground/5 p-1.5">
                      {project.image && (
                        <img
                          src={project.image}
                          alt={project.title}
                          loading="lazy"
                          decoding="async"
                          className="size-full object-contain"
                        />
                      )}
                    </div>
                    <div className="min-w-0">
                      <h5 className="truncate font-semibold text-foreground">
                        {project.title}
                      </h5>
                      <p className="text-xs text-foreground/50">
                        {tx(entry.role)}
                      </p>
                      <span className="mt-1 inline-block rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-[11px] text-primary">
                        {tx(project.status)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-foreground/50">
                {t("team.noProjects")}
              </p>
            )}
          </section>

          {/* İlgili Faaliyetler */}
          <section aria-labelledby="person-activities-heading">
            <SectionHeading id="person-activities-heading">
              {t("team.relatedActivities")}
            </SectionHeading>
            {relatedActivities.length > 0 ? (
              <div className="space-y-2.5">
                {relatedActivities.map((activity) => (
                  <Link
                    key={activity.slug}
                    to={`/faaliyetler/${activity.slug}`}
                    className="group flex items-center gap-3 rounded-xl border border-secondary/10 bg-foreground/[0.02] p-2.5 transition-colors hover:border-primary/40"
                  >
                    <img
                      src={activity.cover}
                      alt={tx(activity.title)}
                      loading="lazy"
                      decoding="async"
                      className="h-14 w-20 shrink-0 rounded-lg object-cover"
                    />
                    <div className="min-w-0">
                      <h5 className="line-clamp-2 text-sm font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
                        {tx(activity.title)}
                      </h5>
                      <p className="mt-1 text-xs text-foreground/50">
                        {activity.year}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="ml-auto text-foreground/30 transition-colors group-hover:text-primary"
                    >
                      →
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-sm text-foreground/50">
                {t("team.noActivities")}
              </p>
            )}
          </section>
        </div>

        {gazisiber && gazisiber.events.length > 0 && (
          <section aria-labelledby="person-gazisiber-activities-heading">
            <SectionHeading id="person-gazisiber-activities-heading">
              {t("team.gazisiberActivities")}
            </SectionHeading>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {gazisiber.events.map((event) => (
                <a
                  key={event.id}
                  href={getGazisiberEventUrl(event.id)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 rounded-xl border border-secondary/10 bg-foreground/[0.02] p-3 transition-colors hover:border-primary/40"
                >
                  <span
                    className="mt-1 size-2.5 shrink-0 rounded-full"
                    style={{
                      backgroundColor: event.categoryColor || "#DC2626",
                    }}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-foreground/40">
                      {tx(event.categoryLabel)}
                    </span>
                    <h5 className="mt-0.5 line-clamp-2 text-sm font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
                      {tx(event.title)}
                    </h5>
                    <p className="mt-1 text-xs text-foreground/50">
                      {tx(event.dateLabel)}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="ml-auto shrink-0 text-xs text-foreground/30 transition-colors group-hover:text-primary"
                  >
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    </Modal>
  );
};

SectionHeading.propTypes = {
  id: PropTypes.string,
  children: PropTypes.node,
};

PersonModal.propTypes = {
  person: PropTypes.object,
  onClose: PropTypes.func.isRequired,
};

export default PersonModal;
