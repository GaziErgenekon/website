import PropTypes from "prop-types";
import { FaChevronDown } from "react-icons/fa";
import { competitionTeams } from "../../constants";
import { useLanguage } from "../../i18n/LanguageContext";
import { cn } from "../../libs/utils";

const CompetitionTeams = ({ openTeamId, onToggleTeam }) => {
  const { t, tx } = useLanguage();

  return (
    <section
      aria-labelledby="competition-teams-heading"
      className="mb-10 sm:mb-16"
    >
      <h2
        id="competition-teams-heading"
        className="text-center text-base font-bold uppercase tracking-widest text-foreground/50"
      >
        {t("team.competition")}
      </h2>
      <p className="mx-auto mb-8 mt-2 max-w-2xl text-center text-sm text-foreground/50">
        {t("team.competitionSubtitle")}
      </p>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-3 xs:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-5">
        {competitionTeams.map((team) =>
          team.active ? (
            <button
              key={team.id}
              type="button"
              onClick={() => onToggleTeam(team.id)}
              aria-expanded={openTeamId === team.id}
              aria-controls={team.id}
              aria-describedby={`${team.id}-fullname-tooltip`}
              className={cn(
                "group relative w-full rounded-xl border bg-radial-[at_50%_0%] p-4 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
                openTeamId === team.id
                  ? "border-primary/60 from-primary/20 via-primary/5 to-transparent inset-shadow-sm inset-shadow-primary/20"
                  : "border-primary/25 from-primary/10 via-primary/5 to-transparent hover:border-primary/60",
              )}
            >
              <span
                id={`${team.id}-fullname-tooltip`}
                role="tooltip"
                className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 hidden w-max max-w-[240px] -translate-x-1/2 rounded-lg border border-secondary/20 bg-background px-3 py-2 text-center text-xs font-medium text-foreground/80 opacity-0 shadow-xl transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 sm:block"
              >
                {tx(team.fullName)}
              </span>

              <div className="flex items-start justify-between gap-2">
                <h3 className="text-base font-bold text-foreground sm:text-lg">
                  {team.name}
                </h3>
                <span className="shrink-0 rounded-full border border-success/30 bg-success/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-success">
                  {t("team.active")}
                </span>
              </div>

              <p className="mt-1.5 text-[11px] leading-snug text-foreground/50 sm:hidden">
                {tx(team.fullName)}
              </p>

              <div className="mt-3 flex justify-end">
                <FaChevronDown
                  size={12}
                  aria-hidden="true"
                  className={cn(
                    "text-primary/70 transition-transform duration-300",
                    openTeamId === team.id && "rotate-180",
                  )}
                />
              </div>
            </button>
          ) : (
            <div
              key={team.id}
              aria-disabled="true"
              className="rounded-xl border border-secondary/10 bg-foreground/[0.02] p-4 opacity-50"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-base font-semibold text-foreground sm:text-lg">
                  {team.name}
                </h3>
                <span className="shrink-0 rounded-full border border-secondary/20 bg-foreground/5 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-foreground/60">
                  {t("team.comingSoon")}
                </span>
              </div>
            </div>
          ),
        )}
      </div>
    </section>
  );
};

CompetitionTeams.propTypes = {
  openTeamId: PropTypes.string,
  onToggleTeam: PropTypes.func.isRequired,
};

export default CompetitionTeams;
