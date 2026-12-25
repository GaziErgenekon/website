import { useEffect, useState } from "react";
import { FaArrowDown } from "react-icons/fa6";
import {
  Link,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import PersonCard from "../components/team/PersonCard";
import PersonModal from "../components/team/PersonModal";
import CompetitionTeams from "../components/team/CompetitionTeams";
import CompetitionTeamSection from "../components/team/CompetitionTeamSection";
import useDocumentMeta from "../hooks/useDocumentMeta";
import { useLanguage } from "../i18n/LanguageContext";
import {
  competitionTeams,
  peopleBySlug,
  teamStructure,
} from "../constants";
import { getGazisiberStats } from "../data/gazisiber";

const getPersonFromSlug = (slug) =>
  slug ? peopleBySlug[slug] || null : null;

const Ekibimiz = () => {
  const { t, lang } = useLanguage();
  const gazisiberStats = getGazisiberStats();
  useDocumentMeta(t("meta.teamTitle"), t("meta.teamDesc"));

  const { hash, pathname } = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const personSlug = searchParams.get("uye");
  const [selected, setSelected] = useState(() =>
    getPersonFromSlug(personSlug),
  );
  const [openTeamId, setOpenTeamId] = useState(() => {
    const hashId = hash.replace(/^#/, "");
    return competitionTeams.some(
      (team) => team.active && team.id === hashId,
    )
      ? hashId
      : null;
  });

  useEffect(() => {
    setSelected(getPersonFromSlug(personSlug));
  }, [personSlug]);

  useEffect(() => {
    const hashId = hash.replace(/^#/, "");
    if (
      hashId &&
      competitionTeams.some((team) => team.active && team.id === hashId)
    ) {
      setOpenTeamId(hashId);
    }
  }, [hash]);

  const updateUyeParam = (slug) => {
    const next = new URLSearchParams(searchParams);
    if (slug) next.set("uye", slug);
    else next.delete("uye");

    const nextSearch = next.toString();
    navigate(
      `${pathname}${nextSearch ? `?${nextSearch}` : ""}${hash}`,
      { replace: true },
    );
  };

  const handleOpenPerson = (person) => {
    if (!person) return;
    setSelected(person);
    updateUyeParam(person.slug);
  };

  const handleClosePerson = () => {
    setSelected(null);
    updateUyeParam(null);
  };

  const handleCloseTeam = () => {
    setOpenTeamId(null);
  };

  const handleToggleTeam = (teamId) => {
    const next = openTeamId === teamId ? null : teamId;
    setOpenTeamId(next);

    if (next) {
      window.setTimeout(() => {
        document
          .getElementById(teamId)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
    }
  };

  return (
    <div className="pt-28 sm:pt-32">
      <div className="container pb-16 sm:pb-24">
        <header className="mb-10 text-center sm:mb-16">
          <h1 className="sec-title text-gradient-br from-foreground to-foreground/20 pb-4 text-3xl font-bold sm:text-4xl md:text-5xl">
            {t("team.heading")}
          </h1>
          <p className="mx-auto mt-2 max-w-3xl text-base font-light leading-relaxed text-foreground/60 sm:text-xl">
            {t("team.subtitle")}
          </p>
        </header>

        <section
          aria-labelledby="team-captains-heading"
          className="mb-10 sm:mb-16"
        >
          <h2
            id="team-captains-heading"
            className="mb-8 text-center text-lg font-bold uppercase tracking-widest text-primary"
          >
            {t("team.captains")}
          </h2>
          <div className="mx-auto grid max-w-2xl grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
            {teamStructure.leadership.map((person) => (
              <PersonCard
                key={person.id}
                person={person}
                onOpen={handleOpenPerson}
              />
            ))}
          </div>
        </section>

        <div className="mx-auto mb-6 sm:mb-8">
          <a
            href="https://test.gazisiber.org/ekipler.html"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex w-full flex-col items-center justify-center rounded-2xl border border-primary/25 bg-radial-[at_50%_0%] from-primary/15 via-primary/5 to-transparent p-6 text-center transition-colors hover:border-primary/60 sm:p-8"
          >
            <span className="inline-flex items-center gap-2 text-lg font-bold text-foreground transition-colors group-hover:text-primary sm:text-xl">
              {t("team.technicalLink")}
              <span aria-hidden="true" className="text-sm">
                ↗
              </span>
            </span>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-foreground/60 sm:text-base">
              {t("team.technicalLinkText")}
            </p>
            <span className="mt-3 text-xs font-medium text-primary/70">
              {lang === "tr"
                ? `${gazisiberStats.people} kişi · ${gazisiberStats.events} faaliyet`
                : `${gazisiberStats.people} people · ${gazisiberStats.events} events`}
            </span>
          </a>
          <div className="mt-4 flex justify-center sm:mt-5" aria-hidden="true">
            <FaArrowDown className="text-primary/70" size={18} />
          </div>
        </div>

        <CompetitionTeams
          openTeamId={openTeamId}
          onToggleTeam={handleToggleTeam}
        />

        {competitionTeams
          .filter((team) => team.active)
          .map((team) => (
            <CompetitionTeamSection
              key={team.id}
              team={team}
              open={openTeamId === team.id}
              onClose={handleCloseTeam}
              onOpenPerson={handleOpenPerson}
            />
          ))}

        <section className="mt-12 sm:mt-20">
          <Link
            to="/iz-birakanlar"
            className="group mx-auto flex h-full w-full max-w-2xl flex-col items-center justify-center rounded-2xl border border-secondary/10 bg-foreground/[0.02] p-6 text-center transition-colors hover:border-primary/40 sm:p-10"
          >
            <span className="inline-flex items-center gap-2 text-lg font-bold text-foreground transition-colors group-hover:text-primary sm:text-xl">
              {t("team.alumniCta")}
              <span
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              >
                →
              </span>
            </span>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-foreground/60 sm:text-base">
              {t("team.alumniCtaText")}
            </p>
          </Link>
        </section>
      </div>

      <PersonModal person={selected} onClose={handleClosePerson} />
    </div>
  );
};

export default Ekibimiz;
