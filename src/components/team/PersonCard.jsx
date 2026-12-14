import PropTypes from "prop-types";
import { FaLinkedinIn } from "react-icons/fa";
import Button from "../ui/Button";
import { useLanguage } from "../../i18n/LanguageContext";

const getInitials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

const getPrimaryRole = (person) =>
  person?.positions?.find((position) => position.current)?.title ??
  person?.positions?.[0]?.title ??
  "";

const PersonCard = ({ person, role, compact = false, onOpen }) => {
  const { tx } = useLanguage();

  if (!person) return null;

  const displayRole = role || getPrimaryRole(person);
  const roleLabel = displayRole ? tx(displayRole) : "";
  const initials = getInitials(person.name);
  const interactive = typeof onOpen === "function";

  const handleOpen = () => {
    if (interactive) onOpen(person);
  };

  const handleKeyDown = (event) => {
    if (!interactive) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleOpen();
    }
  };

  return (
    <div
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      onClick={interactive ? handleOpen : undefined}
      onKeyDown={interactive ? handleKeyDown : undefined}
      aria-haspopup={interactive ? "dialog" : undefined}
      aria-label={
        interactive
          ? [person.name, roleLabel].filter(Boolean).join(" — ")
          : undefined
      }
      className={`col-center h-full rounded-xl border border-secondary/10 bg-transparent text-center transition-colors duration-300 ${
        compact ? "p-3 sm:p-4" : "p-4 sm:p-6"
      } ${
        interactive
          ? "cursor-pointer hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
          : ""
      }`}
    >
      <div
        className={`relative overflow-hidden rounded-full border-2 border-secondary/5 bg-secondary/10 ${
          compact
            ? "mb-3 size-20 sm:size-24"
            : "mb-4 size-28 xs:size-32 sm:size-40 lg:size-48"
        }`}
      >
        <span
          className={`absolute inset-0 flex-center font-bold text-foreground/50 ${
            compact ? "text-xl" : "text-3xl"
          }`}
        >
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
            className="relative size-full object-cover transition-transform duration-500 hover:scale-110"
          />
        )}
      </div>

      <h3
        className={`mb-1 font-bold text-foreground ${
          compact ? "text-base sm:text-lg" : "text-lg sm:text-xl"
        }`}
      >
        {person.name}
      </h3>

      <p
        className={`text-foreground/60 ${
          compact ? "mb-2 text-xs" : "mb-3 text-sm"
        }`}
      >
        {roleLabel}
      </p>

      <div className="mt-auto flex min-h-9 items-center justify-center gap-4">
        {person.linkedin && (
          <Button
            asChild
            variant="outline"
            colorMode="info"
            size="icon"
            className="p-2"
          >
            <a
              href={person.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${person.name} LinkedIn`}
              onClick={(event) => event.stopPropagation()}
              onKeyDown={(event) => event.stopPropagation()}
            >
              <FaLinkedinIn size={15} />
            </a>
          </Button>
        )}
      </div>
    </div>
  );
};

PersonCard.propTypes = {
  person: PropTypes.object.isRequired,
  role: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
  compact: PropTypes.bool,
  onOpen: PropTypes.func,
};

export default PersonCard;
