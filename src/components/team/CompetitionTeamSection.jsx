import PropTypes from "prop-types";
import { FaCheck, FaPlus, FaXmark } from "react-icons/fa6";
import PersonCard from "./PersonCard";
import {
  projectsBySlug,
  ROLES,
  teamStructure,
} from "../../constants";
import { useLanguage } from "../../i18n/LanguageContext";

const HSS_ROLE_TITLES = new Set([
  ROLES.hssCaptain,
  ROLES.hssCoordinator,
  ROLES.hssSoftwareCaptain,
  ROLES.software,
  ROLES.electronicsEmbedded,
  ROLES.mechanicalHss,
]);

const getHssRole = (person) =>
  person?.positions?.find(
    (position) => position.current && HSS_ROLE_TITLES.has(position.title),
  )?.title;

const getModelUyduRole = (person) =>
  person?.positions?.find(
    (position) =>
      position.current && position.title === ROLES.modelUyduCaptain,
  )?.title ??
  person?.positions?.find((position) => position.current)?.title;

const getElektronikHarpRole = (person) =>
  person?.positions?.find(
    (position) =>
      position.current && position.title === ROLES.elektronikHarpCaptain,
  )?.title ??
  person?.positions?.find((position) => position.current)?.title;

const ROSTER_BY_TEAM = {
  "celikkubbe-hss": teamStructure.hssTeam,
  "model-uydu": teamStructure.modelUyduTeam,
  "elektronik-harp": teamStructure.elektronikHarpTeam,
};

const ROLE_BY_TEAM = {
  "celikkubbe-hss": getHssRole,
  "model-uydu": getModelUyduRole,
  "elektronik-harp": getElektronikHarpRole,
};

const RosterPlaceholder = ({ label }) => (
  <div className="col-center h-full rounded-xl border border-dashed border-secondary/20 bg-foreground/[0.02] p-4 text-center sm:p-6">
    <div className="mb-4 flex size-28 items-center justify-center rounded-full border-2 border-dashed border-secondary/15 bg-secondary/5 text-foreground/30 xs:size-32 sm:size-40 lg:size-48">
      <FaPlus size={22} aria-hidden="true" />
    </div>
    <p className="text-sm font-medium leading-snug text-foreground/50 sm:text-base">
      {label}
    </p>
  </div>
);

RosterPlaceholder.propTypes = {
  label: PropTypes.string.isRequired,
};

const CompetitionTeamSection = ({ team, open, onClose, onOpenPerson }) => {
  const { t, tx } = useLanguage();

  if (!open || !team) return null;

  const project = team.projectSlug ? projectsBySlug[team.projectSlug] : null;
  const roster = ROSTER_BY_TEAM[team.id] ?? [];
  const resolveRole = ROLE_BY_TEAM[team.id];
  const contentClass = project
    ? "grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-start"
    : "mx-auto max-w-2xl";

  const rosterBlock = (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
          {t("team.hssRoster")}
        </h3>
        <span className="text-xs text-foreground/40">{roster.length}</span>
      </div>

      <div className="grid grid-cols-1 gap-3 xs:grid-cols-2 sm:gap-4">
        {roster.map((person) => (
          <PersonCard
            key={person.id}
            person={person}
            role={resolveRole ? resolveRole(person) : undefined}
            onOpen={onOpenPerson}
          />
        ))}
        <RosterPlaceholder label={t("team.newTeammates")} />
      </div>
    </div>
  );

  return (
    <section id={team.id} className="mb-10 scroll-mt-28 sm:mb-16">
      <div className="relative overflow-hidden rounded-2xl border border-secondary/10 bg-foreground/[0.02]">
        <div
          aria-hidden="true"
          className="h-0.5 w-full bg-gradient-to-r from-transparent via-primary to-transparent"
        />

        <div className="p-5 sm:p-8">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-primary">
                {project ? tx(project.subtitle) : t("team.competition")}
              </p>
              <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                <span className="text-gradient-br from-foreground to-foreground/40">
                  {project ? project.title : tx(team.fullName)}
                </span>
              </h2>
              {project && (
                <p className="mt-1 text-sm text-foreground/60 sm:text-base">
                  {tx(project.fullName)}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={t("team.close")}
              className="flex shrink-0 items-center gap-2 rounded-lg border border-secondary/15 bg-background/50 px-2.5 py-2 text-xs font-semibold text-foreground/60 transition-colors hover:border-secondary/30 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
            >
              <FaXmark size={13} aria-hidden="true" />
              <span className="hidden sm:inline">{t("team.close")}</span>
            </button>
          </div>

          <div className={contentClass}>
            {project && (
              <div className="space-y-3 sm:space-y-4">
                <div className="flex-center rounded-xl border border-secondary/10 bg-radial-[at_50%_0%] from-primary/10 via-primary/5 to-transparent p-3">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="h-36 w-full object-contain sm:h-44"
                  />
                </div>

                <p className="text-sm leading-relaxed text-foreground/70">
                  {tx(project.fullDescription)}
                </p>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-success/30 bg-success/10 px-3 py-1 text-xs font-semibold text-success">
                    {t("team.projectStatus")}: {tx(project.status)}
                  </span>
                  <span className="rounded-full border border-secondary/15 bg-foreground/5 px-3 py-1 text-xs font-semibold text-foreground/60">
                    {t("team.projectYear")}: {project.year}
                  </span>
                </div>

                {project.achievements?.length > 0 && (
                  <div>
                    <h3 className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-foreground/40">
                      {t("team.hssAchievements")}
                    </h3>
                    <ul className="flex flex-wrap gap-2">
                      {project.achievements.map((achievement) => (
                        <li
                          key={tx(achievement)}
                          className="flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                        >
                          <FaCheck size={9} aria-hidden="true" />
                          {tx(achievement)}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {rosterBlock}
          </div>
        </div>
      </div>
    </section>
  );
};

CompetitionTeamSection.propTypes = {
  team: PropTypes.object,
  open: PropTypes.bool,
  onClose: PropTypes.func.isRequired,
  onOpenPerson: PropTypes.func,
};

export default CompetitionTeamSection;
