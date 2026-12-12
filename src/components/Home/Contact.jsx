import React from "react";
import { FaPaperPlane, FaLinkedinIn, FaEnvelope, FaPhone } from "react-icons/fa";
import Button from "../ui/Button";
import { teamContact, teamStructure } from "../../constants";
import emailjs from "@emailjs/browser";
import { useState } from "react";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { getFormValue, isEmail } from "../../libs/utils";
import toast from "react-hot-toast";
import isEmpty from "lodash/isEmpty";
import { useLanguage } from "../../i18n/LanguageContext";

// İletişim formu geçici olarak gizlendi: gönderilen yanıtlar sisteme ulaşmıyor.
// Sorun giderilince bu bayrağı true yapmak yeterli, form kodu olduğu gibi duruyor.
const SHOW_CONTACT_FORM = false;

const Contact = () => {
  const [isLoading, setLoading] = useState(false);
  const { t, tx } = useLanguage();
  const viceCaptain = teamStructure.leadership[1];
  const onSubmit = async (e) => {
    e.preventDefault();

    const keys = ["name", "email", "message", "title"];

    const [name, email, description, title] = keys.map(
      (key) => getFormValue(key, e.target) || "",
    );

    if (
      isEmpty(name) ||
      isEmpty(email) ||
      isEmpty(description) ||
      isEmpty(title)
    ) {
      toast.error({
        title: t("contact.failTitle"),
        content: t("contact.fillAll"),
      });
      return;
    }
    if (!isEmail(email)) {
      toast.error({
        title: t("contact.failTitle"),
        content: t("contact.invalidEmail"),
      });
      return;
    }
    if (title.length > 75) {
      toast.error({
        title: t("contact.failTitle"),
        content: t("contact.subjectMax"),
      });
      return;
    }
    if (description.length > 300) {
      toast.error({
        title: t("contact.failTitle"),
        content: t("contact.messageMax"),
      });
      return;
    }

    try {
      setLoading(true);
      const res = await emailjs.send(
        import.meta.env.VITE_REACT_SERVICE_ID,
        import.meta.env.VITE_REACT_TEMPLATE_ID,
        {
          name,
          title,
          email,
          description,
        },
        {
          publicKey: import.meta.env.VITE_REACT_PUBLIC_KEY,
        },
      );

      if (res.status === 200) {
        keys.forEach((key) => {
          e.target[key].value = "";
        });
        toast.success({
          title: t("contact.successTitle"),
          content: t("contact.sentOk"),
        });
      }
    } catch (error) {
      toast.error({
        title: t("contact.failTitle"),
        content: t("contact.sendError"),
      });
    } finally {
      setLoading(false);
    }
  };
  return (
    <section className="w-full py-12 sm:py-20 bg-background text-foreground relative">
      <div id="contact" className="container px-4 mx-auto max-w-4xl scroll-mt-28">
        <div className="text-center mb-10 sm:mb-16">
          <h3 className="text-3xl sm:text-4xl font-bold mb-4 sec-title text-gradient-b from-foreground to-foreground/20">
            {t("contact.heading")}
          </h3>
          <p className="text-foreground/60 text-base sm:text-lg font-light">
            {t("contact.subtitle")}
          </p>
        </div>

        <div className={`max-w-4xl mx-auto ${SHOW_CONTACT_FORM ? "mb-16" : ""}`}>
          <p className="text-center text-primary text-sm font-bold tracking-widest uppercase mb-4">
            {t("team.captains")}
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            <div className="col-center md:!flex-row h-full gap-4 sm:gap-6 p-4 sm:p-6 rounded-2xl border border-secondary/20 bg-transparent hover:border-primary/40 transition-all duration-300 w-full">
              <div className="size-20 xs:size-24 md:size-32 shrink-0 rounded-full p-1 border border-primary/30">
                <img
                  src={teamContact.img}
                  alt={teamContact.name}
                  className="w-full h-full object-cover rounded-full hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="text-center md:text-left w-full min-w-0">
                <h3 className="text-2xl font-bold text-foreground">
                  {teamContact.name}
                </h3>
                <p className="text-primary font-medium mb-3">
                  {tx(teamContact.title)}
                </p>

                <div className="mt-2 grid w-full grid-cols-1 xs:grid-cols-2 gap-2 sm:gap-3 md:flex md:flex-wrap md:justify-start">
                  <a
                    href={`mailto:${teamContact.email}`}
                    aria-label={`${t("contact.email")}: ${teamContact.email}`}
                    className="flex items-center justify-center md:justify-start gap-2 rounded-lg border border-secondary/10 px-3 py-3 text-foreground/70 hover:text-secondary hover:border-secondary/30 transition-colors text-sm"
                  >
                    <FaEnvelope className="shrink-0" />
                    <span className="break-all">{teamContact.email}</span>
                  </a>
                  {teamContact.phone && (
                    <a
                      href={`tel:${teamContact.phone.replace(/\s/g, '')}`}
                      className="flex items-center justify-center md:justify-start gap-2 rounded-lg border border-secondary/10 px-3 py-3 text-foreground/70 hover:text-primary hover:border-primary/30 transition-colors text-sm"
                    >
                      <FaPhone className="shrink-0" />
                      <span>{teamContact.phone}</span>
                    </a>
                  )}
                  <a
                    href={teamContact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center md:justify-start gap-2 rounded-lg border border-secondary/10 px-3 py-3 text-foreground/70 hover:text-third hover:border-third/30 transition-colors text-sm"
                  >
                    <FaLinkedinIn className="shrink-0" />
                    <span>{t("contact.linkedin")}</span>
                  </a>
                </div>
              </div>
            </div>

            {viceCaptain && (
              <div className="col-center md:!flex-row h-full gap-4 sm:gap-6 p-4 sm:p-6 rounded-2xl border border-secondary/20 bg-transparent hover:border-primary/40 transition-all duration-300 w-full">
                <div className="size-20 xs:size-24 md:size-32 shrink-0 rounded-full p-1 border border-primary/30">
                  <img
                    src={viceCaptain.image}
                    alt={viceCaptain.name}
                    className="w-full h-full object-cover rounded-full hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="text-center md:text-left w-full min-w-0">
                  <h3 className="text-2xl font-bold text-foreground">
                    {viceCaptain.name}
                  </h3>
                  <p className="text-primary font-medium mb-3">
                    {tx(viceCaptain.role)}
                  </p>

                  <a
                    href={viceCaptain.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-secondary/10 px-3 py-3 text-foreground/70 hover:text-third hover:border-third/30 transition-colors text-sm"
                  >
                    <FaLinkedinIn className="shrink-0" />
                    <span>{t("contact.linkedin")}</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>

        {SHOW_CONTACT_FORM && (
        <div className="w-full">
          <form onSubmit={onSubmit} className="flex flex-col gap-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="relative">
                <input
                  type="text"
                  required
                  className="peer w-full bg-transparent border-b border-secondary/20 py-3 text-foreground focus:outline-none focus:border-primary transition-all placeholder-transparent"
                  placeholder="Adınız"
                  name="name"
                />
                <label className="absolute left-0 -top-3.5 text-sm text-foreground/50 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-primary">
                  {t("contact.name")}
                </label>
              </div>

              <div className="relative">
                <input
                  type="email"
                  required
                  className="peer w-full bg-transparent border-b border-secondary/20 py-3 text-foreground focus:outline-none focus:border-primary transition-all placeholder-transparent"
                  placeholder="Email"
                  name="email"
                />
                <label className="absolute left-0 -top-3.5 text-sm text-foreground/50 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-primary">
                  {t("contact.emailLabel")}
                </label>
              </div>
            </div>

            <div className="relative">
              <input
                type="text"
                required
                className="peer w-full bg-transparent border-b border-secondary/20 py-3 text-foreground focus:outline-none focus:border-primary transition-all placeholder-transparent"
                placeholder="Konunuz"
                name="title"
              />
              <label className="absolute left-0 -top-3.5 text-sm text-foreground/50 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-primary">
                {t("contact.subject")}
              </label>
            </div>

            <div className="relative">
              <textarea
                rows="4"
                required
                className="peer w-full bg-transparent border-b border-secondary/20 py-3 text-foreground focus:outline-none focus:border-primary transition-all placeholder-transparent resize-none"
                placeholder="Mesaj"
                name="message"
              ></textarea>
              <label className="absolute left-0 -top-3.5 text-sm text-foreground/50 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-primary">
                {t("contact.message")}
              </label>
            </div>

            <div className="mt-4 text-right">
              <Button
                variant="radial"
                colorMode="primary"
                disabled={isLoading}
                size="lg"
                type="submit"
                className="px-12 text-xl ms-auto hover:[&_.send-icon]:translate-y-0 hover:[&_.send-icon]:translate-x-0 hover:[&_.send-icon]:opacity-100 hover:[&_.send-icon]:ms-0 overflow-hidden"
              >
                {isLoading ? (
                  <>
                    {t("contact.sending")}
                    <AiOutlineLoading3Quarters className="animate-spin" />
                  </>
                ) : (
                  <>
                    {t("contact.send")}
                    <FaPaperPlane className="send-icon -translate-x-5 translate-y-8 transition-all duration-500 opacity-0 -ms-7.5" />
                  </>
                )}
              </Button>
            </div>
          </form>
        </div>
        )}
      </div>
    </section>
  );
};

export default Contact;
