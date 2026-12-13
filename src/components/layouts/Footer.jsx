import { FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { SiSignal } from "react-icons/si";
import { Link } from "react-router-dom";
import { useLanguage } from "../../i18n/LanguageContext";
import { asset } from "../../libs/utils";
import { footerLinks, teamContact } from "../../constants";

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="mt-10 sm:mt-12 mb-6">
      <div className="container">
        <div className="flex flex-col sm:flex-row sm:justify-between gap-10">
          <div className="sm:w-[40%] lg:w-[45%]">
            <div className="row-center gap-4 font-mono text-2xl font-semibold">
              <a
                href="https://gazisiber.org/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={asset("/logo-removebg-preview.png")}
                  alt="GaziSiber"
                  className="h-16"
                />
              </a>
              <Link to="/">
                <img
                  src={asset("/Ergenekon.png")}
                  alt="Ergenekon R&D Team"
                  className="h-16"
                />
              </Link>
            </div>
            <p className="mt-6 text-sm lg:text-base">{t("footer.desc")}</p>
          </div>

          <div className="flex flex-1 max-sm:mt-0">
            <div className="inline-flex flex-col sm:mx-auto xl:ms-auto xl:me-12">
              <h6 className="font-semibold text-lg">
                {t("footer.quickLinks")}
              </h6>
              <ul className="col-start gap-3 mt-2">
                {footerLinks.map((link) => (
                  <li key={link.key}>
                    <Link
                      to={link.to}
                      className="hover:text-primary transition-colors"
                    >
                      {t(`nav.${link.key}`)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex-1 flex max-sm:mt-0">
            <div className="inline-flex flex-col sm:ms-auto">
              <h6 className="font-semibold text-lg mb-3">
                {t("footer.address")}
              </h6>
              <div className="italic max-w-xs">{teamContact.address}</div>

              <h6 className="font-semibold text-lg mt-5">
                {t("footer.contact")}
              </h6>
              <div className="row-center gap-3 my-4">
                <a
                  href={teamContact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="rounded-full inset-shadow-sm p-3 inset-shadow-primary/40 border border-primary/40 hover:border-primary transition-colors"
                >
                  <FaInstagram size={20} />
                </a>
                <a
                  href={teamContact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="rounded-full inset-shadow-sm p-3 inset-shadow-primary/40 border border-primary/40 hover:border-primary transition-colors"
                >
                  <FaLinkedinIn size={20} />
                </a>
                <a
                  href={teamContact.signal}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Signal"
                  className="rounded-full inset-shadow-sm p-3 inset-shadow-primary/40 border border-primary/40 hover:border-primary transition-colors"
                >
                  <SiSignal size={20} />
                </a>
              </div>

              <a
                href={`mailto:${teamContact.email}`}
                className="text-sm text-foreground/60 hover:text-primary transition-colors"
              >
                {teamContact.email}
              </a>
              <a
                href={`tel:${teamContact.phone.replace(/\s/g, "")}`}
                className="text-sm text-foreground/60 hover:text-primary transition-colors mt-1"
              >
                {teamContact.phone}
              </a>
            </div>
          </div>
        </div>
        <div className="mt-12 text-center italic border-t pt-6">
          {t("footer.rights")}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
