"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { GlassModal } from "@/components/GlassModal";
import { EVENT } from "@/data/event";
import { PASS_FORMS, type PassKey } from "@/data/passes";
import { REGISTRATION_OPEN } from "@/data/registration";
import { TERMS_CONTENT } from "@/data/terms";

export type TermsModalMode = "gate" | "readonly";

export interface TermsModalProps {
  open: boolean;
  onClose: () => void;
  mode: TermsModalMode;
  passKey?: PassKey | null;
  sessionKey?: number;
  returnFocusTarget?: HTMLElement | null;
  /** Called after Terms acceptance when registration is closed (waitlist flow). */
  onProceedToWaitlist?: (passKey: PassKey) => void;
}

interface TermsModalBodyProps {
  titleId: string;
  mode: TermsModalMode;
  passKey: PassKey | null;
  onClose: () => void;
  onProceedToWaitlist?: (passKey: PassKey) => void;
}

function TermsModalBody({
  titleId,
  mode,
  passKey,
  onClose,
  onProceedToWaitlist,
}: TermsModalBodyProps) {
  const checkboxId = useId();
  const shouldReduceMotion = useReducedMotion();
  const reduce = Boolean(shouldReduceMotion);
  const scrollRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const [hasReachedEnd, setHasReachedEnd] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [agreed, setAgreed] = useState(false);
  const [liveMessage, setLiveMessage] = useState("");

  const activePass = passKey ? PASS_FORMS[passKey] : PASS_FORMS.both;
  const isGate = mode === "gate";

  const evaluateScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const { scrollTop, clientHeight, scrollHeight } = el;
    const scrollableDistance = Math.max(0, scrollHeight - clientHeight);
    const fitsWithoutScroll = scrollableDistance <= 8;
    const atBottom = scrollTop + clientHeight >= scrollHeight - 8;

    const pct = fitsWithoutScroll
      ? 1
      : Math.min(1, Math.max(0, scrollTop / scrollableDistance));
    setScrollProgress(pct);

    if (fitsWithoutScroll || atBottom) {
      setHasReachedEnd((prev) => {
        if (!prev && isGate) {
          setLiveMessage("You have reached the end of the terms");
        }
        return true;
      });
    }
  }, [isGate]);

  useEffect(() => {
    const el = scrollRef.current;
    const inner = contentRef.current;
    if (!el) return undefined;

    const frame = window.requestAnimationFrame(() => {
      el.scrollTop = 0;
      evaluateScroll();
    });

    const observer = new ResizeObserver(() => {
      evaluateScroll();
    });
    observer.observe(el);
    if (inner) observer.observe(inner);

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [evaluateScroll]);

  const handleCheckboxChange = (checked: boolean) => {
    setAgreed(checked);
    setLiveMessage(
      checked
        ? `Register button is now available for ${activePass.label}`
        : "Register button hidden",
    );
  };

  return (
    <div className="terms-shell">
      <header className="terms-header">
        <div className="pr-10">
          <h2
            id={titleId}
            className="font-display text-xl font-semibold tracking-tight text-mist sm:text-2xl"
          >
            {isGate ? "Before you register" : TERMS_CONTENT.title}
          </h2>
          {isGate ? (
            <p className="mt-1 text-xs font-medium text-lilac sm:text-sm">
              {activePass.label}
            </p>
          ) : (
            <p className="mt-1 text-xs text-dusk sm:text-sm">
              MONOLITH · {EVENT.EVENT_DATES.shortRange}
            </p>
          )}
        </div>

        <div className="terms-progress-track mt-3" aria-hidden="true">
          <div
            className="terms-progress-fill"
            style={{ width: `${Math.round(scrollProgress * 100)}%` }}
          />
        </div>
      </header>

      <div className="terms-scroll-wrapper">
        <div
          ref={scrollRef}
          tabIndex={0}
          role="region"
          aria-label="Terms and Conditions text"
          onScroll={evaluateScroll}
          className="terms-scroll-region"
        >
          <div
            ref={contentRef}
            className="space-y-5 text-sm leading-relaxed text-dusk"
          >
            <p className="text-mist/90">{TERMS_CONTENT.intro}</p>

            {TERMS_CONTENT.sections.map((section) => (
              <section key={section.heading} className="space-y-2.5">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-lilac">
                  {section.heading}
                </h3>
                <ol
                  start={section.start}
                  className="list-decimal space-y-2 pl-5 marker:font-medium marker:text-lilac/85"
                >
                  {section.clauses.map((clause, index) => (
                    <li key={section.start + index} className="pl-1">
                      {clause}
                    </li>
                  ))}
                </ol>
              </section>
            ))}

            <div className="border-t border-hairline pt-4">
              <p className="font-semibold text-mist">
                {TERMS_CONTENT.closingLine}
              </p>
            </div>
          </div>
        </div>

        {!hasReachedEnd && (
          <div aria-hidden="true" className="terms-scroll-fade" />
        )}
      </div>

      <footer className="terms-footer">
        {isGate ? (
          <>
            <div className="sr-only" aria-live="polite" aria-atomic="true">
              {liveMessage}
            </div>

            {!hasReachedEnd && (
              <p className="mb-2 text-xs font-medium text-lilac">
                Scroll to the end to continue
              </p>
            )}

            <label
              htmlFor={checkboxId}
              className={`flex items-start gap-3 text-sm leading-snug select-none ${
                hasReachedEnd
                  ? "cursor-pointer text-mist"
                  : "cursor-not-allowed text-mute"
              }`}
            >
              <input
                id={checkboxId}
                type="checkbox"
                checked={agreed}
                disabled={!hasReachedEnd}
                onChange={(event) => handleCheckboxChange(event.target.checked)}
                className="terms-checkbox mt-0.5 shrink-0"
              />
              <span>I have read and agree to the Terms &amp; Conditions</span>
            </label>

            {!hasReachedEnd && (
              <p className="mt-1.5 pl-7 text-xs text-mute">
                Read through to the final line to enable agreement.
              </p>
            )}

            {agreed && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reduce ? 0 : 0.22,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="mt-4"
              >
                {REGISTRATION_OPEN ? (
                  <a
                    href={activePass.formUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Register for ${activePass.label}`}
                    onClick={onClose}
                    className="cta-primary group flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold uppercase tracking-wider active:scale-[0.98]"
                  >
                    <span>Register</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  <button
                    type="button"
                    aria-label={`Continue to waitlist for ${activePass.label}`}
                    onClick={() => {
                      const key = passKey ?? "both";
                      onClose();
                      onProceedToWaitlist?.(key);
                    }}
                    className="cta-primary group flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold uppercase tracking-wider active:scale-[0.98]"
                  >
                    <span>Register</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                )}
              </motion.div>
            )}
          </>
        ) : (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="cta-secondary rounded-full border border-edge bg-raised/70 px-6 py-2.5 text-sm font-medium text-mist transition-colors hover:border-lilac/60 hover:text-lilac"
            >
              Close
            </button>
          </div>
        )}
      </footer>
    </div>
  );
}

export function TermsModal({
  open,
  onClose,
  mode,
  passKey = "both",
  sessionKey = 0,
  returnFocusTarget,
  onProceedToWaitlist,
}: TermsModalProps) {
  const titleId = useId();
  const key = `${mode}-${passKey ?? "both"}-${sessionKey}`;

  return (
    <GlassModal
      open={open}
      onClose={onClose}
      labelledBy={titleId}
      motionKey={`terms-${key}`}
      dialogClassName="terms-dialog"
      closeLabel="Close Terms and Conditions"
      returnFocusTarget={returnFocusTarget}
    >
      <TermsModalBody
        key={key}
        titleId={titleId}
        mode={mode}
        passKey={passKey}
        onClose={onClose}
        onProceedToWaitlist={onProceedToWaitlist}
      />
    </GlassModal>
  );
}
