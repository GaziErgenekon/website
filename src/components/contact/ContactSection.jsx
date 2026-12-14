import PropTypes from "prop-types";
import {
  FaEnvelope,
  FaLinkedinIn,
  FaPhoneAlt,
} from "react-icons/fa";
import { SiSignal } from "react-icons/si";
import { contactForm, teamContact, teamStructure } from "../../constants";
import { useLanguage } from "../../i18n/LanguageContext";
import MapToggle from "./MapToggle";

const ContactSection = ({ showForm = false, showHeading = true }) => {
  const { t, tx } = useLanguage();

  const contactChannels = [
    {
      key: "email",
      icon: FaEnvelope,
      label: t("contact.emailLabel"),
      value: teamContact.email,
      href: `mailto:${teamContact.email}`,
      external: false,
    },
    {
      key: "phone",
      icon: FaPhoneAlt,
      label: t("contact.phoneLabel"),
      value: teamContact.phone,
      href: `tel:${teamContact.phone.replace(/\s/g, "")}`,
      external: false,
    },
  ];

  return (
    <section
      id="contact"
      className="w-full py-10 sm:py-14 bg-background text-foreground relative scroll-mt-28"
    >
      <div className="container max-w-5xl">
        {showHeading && (
          <div className="text-center mb-10 sm:mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 sec-title text-gradient-br from-foreground to-foreground/20">
              {t("contact.heading")}
            </h2>
            <p className="text-foreground/60 text-base sm:text-lg font-light">
              {t("contact.subtitle")}
            </p>
          </div>
        )}

        <div>
          <p className="text-center text-primary text-sm font-bold tracking-widest uppercase mb-6">
            {t("contact.captains")}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 max-w-2xl mx-auto">
            {teamStructure.leadership.map((person) => (
              <div
                key={person.id}
                className="col-center text-center h-full gap-4 p-6 sm:p-8 rounded-2xl border border-secondary/20 bg-transparent hover:border-primary/40 transition-all duration-300 w-full"
              >
                <div className="size-24 sm:size-28 shrink-0 rounded-full p-1 border border-primary/30">
                  <img
                    src={person.image}
                    alt={person.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover rounded-full hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="min-w-0">
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                    {person.name}
                  </h3>
                  <p className="text-primary text-sm sm:text-base font-medium mb-4">
                    {tx(person.positions?.[0]?.title)}
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <a
                      href={person.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${person.name} ${t("contact.linkedin")}`}
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-secondary/10 px-4 py-2 text-sm text-foreground/70 hover:text-third hover:border-third/30 transition-colors"
                    >
                      <FaLinkedinIn className="shrink-0" />
                      <span>{t("contact.linkedin")}</span>
                    </a>

                    {person.id === "aliperk-sandikci" && teamContact.signal && (
                      <a
                        href={teamContact.signal}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${person.name} ${t("contact.signal")}`}
                        className="inline-flex items-center justify-center gap-2 rounded-lg border border-secondary/10 px-4 py-2 text-sm text-foreground/70 hover:text-primary hover:border-primary/30 transition-colors"
                      >
                        <SiSignal className="shrink-0" />
                        <span>{t("contact.signal")}</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 gap-3 max-w-2xl mx-auto mt-8">
            {contactChannels.map((channel) => {
              const Icon = channel.icon;

              return (
                <a
                  key={channel.key}
                  href={channel.href}
                  {...(channel.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  aria-label={`${channel.label}: ${channel.value}`}
                  className="flex flex-col items-center justify-center gap-2 rounded-xl border border-primary/30 bg-primary/5 px-4 py-5 text-center hover:border-primary/60 hover:bg-primary/10 transition-colors"
                >
                  <Icon className="text-2xl sm:text-3xl text-primary" />
                  <span className="text-xs font-semibold tracking-widest uppercase text-foreground/50">
                    {channel.label}
                  </span>
                  <span className="text-sm font-medium text-foreground break-all">
                    {channel.value}
                  </span>
                </a>
              );
            })}
          </div>
        </div>

        <div className="mt-10 sm:mt-14">
          <MapToggle />
        </div>

        {showForm && (
          <div className="mt-12 sm:mt-16 max-w-4xl mx-auto">
            <div className="text-center mb-6">
              <h3 className="text-2xl sm:text-3xl font-bold text-foreground">
                {t("contact.formTitle")}
              </h3>
              <p className="mt-2 text-sm sm:text-base text-foreground/60 max-w-2xl mx-auto">
                {t("contact.formDesc")}
              </p>
            </div>

            <div className="mb-3 flex justify-end">
              <a
                href={contactForm.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-foreground/40 transition-colors hover:text-primary hover:underline underline-offset-4"
              >
                {t("contact.openForm")} ↗
              </a>
            </div>

            <iframe
              src={contactForm.url}
              title={tx(contactForm.title)}
              className="w-full h-[700px] rounded-2xl border border-secondary/20 bg-white"
              loading="lazy"
            />
          </div>
        )}
      </div>
    </section>
  );
};

ContactSection.propTypes = {
  showForm: PropTypes.bool,
  showHeading: PropTypes.bool,
};

export default ContactSection;
