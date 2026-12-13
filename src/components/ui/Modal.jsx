import { useEffect, useRef } from "react";
import Overlay from "./Overlay";
import Backdrop from "./Backdrop";
import { FaXmark } from "react-icons/fa6";
import OutsideClickHandler from "../common/OutsideClickHandler";
import PropTypes from "prop-types";
import { cn } from "../../libs/utils";

const FOCUSABLE =
  'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

const Modal = ({
  children,
  open,
  closeModal,
  className,
  wrapperClassName,
  maxWidth = "sm:w-[600px]",
  ariaLabel = "Diyalog",
}) => {
  const panelRef = useRef(null);
  const previousFocus = useRef(null);

  useEffect(() => {
    if (!open) return;

    previousFocus.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const panel = panelRef.current;
    const first = panel?.querySelector(FOCUSABLE);
    if (first) {
      window.setTimeout(() => first.focus(), 30);
    }

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
        return;
      }
      if (event.key !== "Tab" || !panel) return;

      const focusable = Array.from(panel.querySelectorAll(FOCUSABLE)).filter(
        (el) => !el.hasAttribute("disabled") && el.offsetParent !== null,
      );
      if (!focusable.length) return;

      const firstEl = focusable[0];
      const lastEl = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === firstEl) {
        event.preventDefault();
        lastEl.focus();
      } else if (!event.shiftKey && document.activeElement === lastEl) {
        event.preventDefault();
        firstEl.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousFocus.current?.focus) {
        try {
          previousFocus.current.focus();
        } catch {
          // odak geri yüklenemezse sessizce devam et
        }
      }
    };
  }, [open, closeModal]);

  return (
    <>
      {open && (
        <Overlay>
          <Backdrop>
            <div className={cn("flex-center w-full h-full", wrapperClassName)}>
              <OutsideClickHandler
                disabled={!open}
                onOutsideClick={() => closeModal()}
              >
                <div
                  ref={panelRef}
                  role="dialog"
                  aria-modal="true"
                  aria-label={ariaLabel}
                  className={cn(
                    "relative custom-scroll overflow-y-auto p-4 sm:p-5 mx-auto w-full xs:w-[90%] bg-foreground/5 border border-foreground/10 backdrop-blur-2xl rounded-lg min-h-[10vh] max-h-[85dvh]",
                    maxWidth,
                    className,
                  )}
                >
                  {children}
                  <button
                    type="button"
                    aria-label="Kapat / Close"
                    onClick={() => closeModal()}
                    className="absolute right-2 top-2 z-10 rounded-full p-2 text-foreground/70 transition-colors hover:bg-foreground/10 hover:text-foreground"
                  >
                    <FaXmark size={25} />
                  </button>
                </div>
              </OutsideClickHandler>
            </div>
          </Backdrop>
        </Overlay>
      )}
    </>
  );
};

Modal.propTypes = {
  children: PropTypes.node.isRequired,
  open: PropTypes.bool,
  closeModal: PropTypes.func.isRequired,
  className: PropTypes.string,
  wrapperClassName: PropTypes.string,
  maxWidth: PropTypes.string,
  ariaLabel: PropTypes.string,
};

export default Modal;
