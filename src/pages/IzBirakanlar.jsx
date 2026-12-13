import { useEffect, useState } from "react";
import {
  Link,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import PersonCard from "../components/team/PersonCard";
import PersonModal from "../components/team/PersonModal";
import useDocumentMeta from "../hooks/useDocumentMeta";
import { useLanguage } from "../i18n/LanguageContext";
import { peopleBySlug, teamStructure } from "../constants";

const getPersonFromSlug = (slug) =>
  slug ? peopleBySlug[slug] || null : null;

const IzBirakanlar = () => {
  const { t } = useLanguage();
  useDocumentMeta(t("meta.alumniTitle"), t("meta.alumniDesc"));

  const { hash, pathname } = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const personSlug = searchParams.get("uye");
  const [selected, setSelected] = useState(() =>
    getPersonFromSlug(personSlug),
  );

  useEffect(() => {
    setSelected(getPersonFromSlug(personSlug));
  }, [personSlug]);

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

  return (
    <div className="pt-28 sm:pt-36">
      <div className="container pb-16 sm:pb-24">
        <header className="mb-10 text-center sm:mb-16">
          <h1 className="sec-title text-gradient-br from-foreground to-foreground/20 pb-4 text-3xl font-bold sm:text-4xl md:text-5xl">
            {t("alumni.heading")}
          </h1>
          <p className="mx-auto mt-2 max-w-3xl text-base font-light leading-relaxed text-foreground/60 sm:text-xl">
            {t("alumni.subtitle")}
          </p>
        </header>

        <section
          aria-labelledby="alumni-board-heading"
          className="mb-12 sm:mb-20"
        >
          <div className="mb-8 text-center">
            <h2
              id="alumni-board-heading"
              className="text-lg font-bold uppercase tracking-widest text-primary"
            >
              {t("alumni.board")}
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-foreground/50 sm:text-base">
              {t("alumni.boardDesc")}
            </p>
          </div>
          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:gap-6 md:grid-cols-3">
            {teamStructure.alumniBoard.map((person) => (
              <PersonCard
                key={person.id}
                person={person}
                onOpen={handleOpenPerson}
              />
            ))}
          </div>
        </section>

        <section aria-labelledby="alumni-technical-heading">
          <div className="mb-8 text-center">
            <h2
              id="alumni-technical-heading"
              className="text-base font-bold uppercase tracking-widest text-foreground/50"
            >
              {t("alumni.technical")}
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-foreground/50 sm:text-base">
              {t("alumni.technicalDesc")}
            </p>
          </div>
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-2.5 min-[480px]:grid-cols-3 sm:grid-cols-4 sm:gap-4 xl:grid-cols-5">
            {teamStructure.alumniTechnical.map((person) => (
              <PersonCard
                key={person.id}
                person={person}
                compact
                onOpen={handleOpenPerson}
              />
            ))}
          </div>
        </section>

        <div className="mt-12 text-center sm:mt-16">
          <Link
            to="/ekibimiz"
            className="inline-flex items-center gap-2 rounded-full border border-secondary/15 px-5 py-2.5 text-sm font-semibold text-foreground/70 transition-colors hover:border-primary/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
          >
            <span aria-hidden="true">←</span>
            {t("alumni.back")}
          </Link>
        </div>
      </div>

      <PersonModal person={selected} onClose={handleClosePerson} />
    </div>
  );
};

export default IzBirakanlar;
