"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Zap } from "lucide-react";
import { TermsModal, type TermsModalMode } from "@/components/TermsModal";
import { WaitlistModal } from "@/components/WaitlistModal";
import { PASSES_DATA, type PassOption } from "@/data/event";
import { PASS_FORMS, type PassKey } from "@/data/passes";
import { REGISTRATION_OPEN } from "@/data/registration";

const PASS_KEY_MAP: Record<PassOption["urlKey"], PassKey> = {
  day1: "day1",
  day2: "day2",
  full: "both",
};

interface ModalState {
  open: boolean;
  mode: TermsModalMode;
  passKey: PassKey;
  sessionKey: number;
  triggerEl: HTMLElement | null;
}

interface WaitlistState {
  open: boolean;
  passKey: PassKey;
  sessionKey: number;
  triggerEl: HTMLElement | null;
}

export function PassesSection() {
  const shouldReduceMotion = useReducedMotion();
  const [modal, setModal] = useState<ModalState>({
    open: false,
    mode: "gate",
    passKey: "both",
    sessionKey: 0,
    triggerEl: null,
  });
  const [waitlist, setWaitlist] = useState<WaitlistState>({
    open: false,
    passKey: "both",
    sessionKey: 0,
    triggerEl: null,
  });

  const openGate = (passKey: PassKey, triggerEl: HTMLElement) => {
    setModal((prev) => ({
      open: true,
      mode: "gate",
      passKey,
      sessionKey: prev.sessionKey + 1,
      triggerEl,
    }));
  };

  const openReadOnly = (triggerEl: HTMLElement) => {
    setModal((prev) => ({
      open: true,
      mode: "readonly",
      passKey: "both",
      sessionKey: prev.sessionKey + 1,
      triggerEl,
    }));
  };

  const closeModal = () => {
    setModal((prev) => ({ ...prev, open: false }));
  };

  const openWaitlist = (passKey: PassKey) => {
    const triggerEl = modal.triggerEl;
    // Let the terms dialog finish closing before opening waitlist.
    window.setTimeout(() => {
      setWaitlist((prev) => ({
        open: true,
        passKey,
        sessionKey: prev.sessionKey + 1,
        triggerEl,
      }));
    }, 220);
  };

  const closeWaitlist = () => {
    setWaitlist((prev) => ({ ...prev, open: false }));
  };

  const hasFullPass = PASS_FORMS.both.formUrl.trim().length > 0;

  return (
    <section
      id="passes"
      aria-labelledby="passes-heading"
      className="section-y mx-auto max-w-6xl px-4 sm:px-8"
    >
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="text-center max-w-2xl mx-auto"
      >
        <p className="section-label mb-3">Passes 06</p>
        <div className="glass-surface-lite inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-lilac mb-3">
          <Zap className="h-3.5 w-3.5" aria-hidden="true" />
          Festival Passes
        </div>
        <h2
          id="passes-heading"
          className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-mist"
        >
          Register for MONOLITH
        </h2>
        <p className="mt-3 text-sm sm:text-base text-dusk">
          {REGISTRATION_OPEN
            ? "Choose your pass and complete registration via Google Form. Fees are per person."
            : "Choose your pass, accept the terms, then join the waitlist. We'll contact you as soon as registration opens."}
        </p>
      </motion.div>

      <div className="heading-gap grid grid-cols-1 gap-6 md:grid-cols-3 items-stretch">
        {PASSES_DATA.map((pass, idx) => {
          const gateKey = PASS_KEY_MAP[pass.urlKey];
          const hasForm = PASS_FORMS[gateKey].formUrl.trim().length > 0;

          return (
            <motion.article
              key={pass.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.07,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`glass-panel flex flex-col justify-between rounded-[14px] p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1.5 ${
                pass.featured
                  ? "ring-2 ring-amethyst/70 shadow-[0_0_40px_rgba(139,92,246,0.28)]"
                  : ""
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 min-h-[28px]">
                  <h3 className="font-display text-lg font-semibold text-mist">
                    {pass.name}
                  </h3>
                  {pass.badge && (
                    <span className="rounded-full border border-lilac/45 bg-raised px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-lilac tabular-nums">
                      {pass.badge}
                    </span>
                  )}
                </div>

                <p className="mt-5 font-display text-4xl sm:text-5xl font-bold text-mist tabular-nums">
                  {pass.price}
                </p>

                <p className="mt-3 text-sm font-semibold text-lilac">
                  {pass.subtitle}
                </p>
                <p className="mt-1.5 text-sm text-dusk leading-relaxed">
                  {pass.detail}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-lilac/15 pt-5 text-xs sm:text-sm text-dusk">
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-lilac shrink-0" aria-hidden="true" />
                    <span>Refreshments &amp; Lunch Included</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-lilac shrink-0" aria-hidden="true" />
                    <span>Official Participation Certificate</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-lilac shrink-0" aria-hidden="true" />
                    <span>Sticker sheets</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-lilac shrink-0" aria-hidden="true" />
                    <span>Notion exclusive goodies</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8">
                {hasForm ? (
                  <button
                    type="button"
                    onClick={(event) => openGate(gateKey, event.currentTarget)}
                    className={`group flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold uppercase tracking-wider active:scale-[0.98] ${
                      pass.featured ? "cta-primary" : "cta-secondary"
                    }`}
                  >
                    <span>{pass.buttonLabel}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="flex w-full cursor-not-allowed items-center justify-center rounded-full border border-lilac/15 bg-deep/50 px-5 py-3 text-sm font-semibold text-dusk/60"
                  >
                    Opens soon
                  </button>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Centered GForm Gate CTA */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="mt-8 sm:mt-10 flex flex-col items-center text-center"
      >
        <button
          type="button"
          disabled={!hasFullPass}
          onClick={(event) => openGate("both", event.currentTarget)}
          className="cta-primary group inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full px-9 py-4 text-sm sm:text-base font-semibold uppercase tracking-wider active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span>
            {REGISTRATION_OPEN
              ? "Register Now via Google Form"
              : "Register Now"}
          </span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </button>
        <p className="mt-3 text-xs sm:text-sm text-dusk">
          You&apos;ll review and accept the{" "}
          <button
            type="button"
            onClick={(event) => openReadOnly(event.currentTarget)}
            className="underline decoration-lilac/60 underline-offset-4 transition-colors hover:text-mist"
          >
            Terms &amp; Conditions
          </button>{" "}
          {REGISTRATION_OPEN
            ? "before registering."
            : "before joining the waitlist."}
        </p>
      </motion.div>

      <TermsModal
        open={modal.open}
        onClose={closeModal}
        mode={modal.mode}
        passKey={modal.passKey}
        sessionKey={modal.sessionKey}
        returnFocusTarget={modal.triggerEl}
        onProceedToWaitlist={openWaitlist}
      />

      <WaitlistModal
        open={waitlist.open}
        onClose={closeWaitlist}
        passKey={waitlist.passKey}
        sessionKey={waitlist.sessionKey}
        returnFocusTarget={waitlist.triggerEl}
      />
    </section>
  );
}
