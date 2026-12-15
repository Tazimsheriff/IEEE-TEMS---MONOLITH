"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Zap } from "lucide-react";
import { TermsModal, type TermsModalMode } from "@/components/TermsModal";
import { PASSES_DATA, type PassOption } from "@/data/event";
import { PASS_FORMS, type PassKey } from "@/data/passes";

const PASS_KEY_MAP: Record<PassOption["urlKey"], PassKey> = {
  day1: "day1",
  day2: "day2",
  full: "both",
};

/** Diagonal corner ribbon with a looping shine sweep. */
function SoldOutRibbon({ reduce }: { reduce: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute right-0 top-0 z-10 h-40 w-40 overflow-hidden rounded-tr-[14px]"
    >
      <div className="absolute right-[-48px] top-[34px] w-[210px] rotate-45 overflow-hidden bg-gradient-to-r from-rose-600 to-fuchsia-600 py-1.5 text-center text-[11px] font-bold uppercase tracking-[0.25em] text-white shadow-[0_4px_18px_rgba(225,29,72,0.45)]">
        <span className="relative z-10">Sold out</span>
        {reduce ? null : (
          <motion.span
            className="absolute inset-y-0 left-0 w-1/3 skew-x-[-20deg] bg-white/35"
            initial={{ x: "-120%" }}
            animate={{ x: "420%" }}
            transition={{
              duration: 1.8,
              ease: "easeInOut",
              repeat: Infinity,
              repeatDelay: 1.4,
            }}
          />
        )}
      </div>
    </div>
  );
}

interface ModalState {
  open: boolean;
  mode: TermsModalMode;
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

  const hasDay1Form = PASS_FORMS.day1.formUrl.trim().length > 0;
  const registrationClosed = PASSES_DATA.every((pass) => pass.soldOut);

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
          Choose your pass and complete registration via Google Form. Fees are per person.
        </p>
      </motion.div>

      <div className="heading-gap grid grid-cols-1 gap-6 md:grid-cols-3 items-stretch">
        {PASSES_DATA.map((pass, idx) => {
          const gateKey = PASS_KEY_MAP[pass.urlKey];
          const hasForm = PASS_FORMS[gateKey].formUrl.trim().length > 0;
          const isSoldOut = Boolean(pass.soldOut);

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
              aria-disabled={isSoldOut || undefined}
              className={`glass-panel relative flex flex-col justify-between rounded-[14px] p-6 sm:p-7 transition-all duration-300 ${
                isSoldOut ? "overflow-hidden opacity-80" : "hover:-translate-y-1.5"
              } ${
                pass.featured
                  ? "ring-2 ring-amethyst/70 shadow-[0_0_40px_rgba(139,92,246,0.28)]"
                  : ""
              }`}
            >
              {isSoldOut ? <SoldOutRibbon reduce={!!shouldReduceMotion} /> : null}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 min-h-[28px]">
                  <h3 className="font-display text-lg font-semibold text-mist">
                    {pass.name}
                  </h3>
                  {pass.badge && !isSoldOut && (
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
                {isSoldOut ? (
                  <button
                    type="button"
                    disabled
                    className="flex w-full cursor-not-allowed items-center justify-center rounded-full border border-rose-500/40 bg-deep/50 px-5 py-3 text-sm font-semibold uppercase tracking-wider text-rose-300/80"
                  >
                    Sold out
                  </button>
                ) : hasForm ? (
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
          disabled={!hasDay1Form || registrationClosed}
          onClick={(event) => openGate("day1", event.currentTarget)}
          className="cta-primary group inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full px-9 py-4 text-sm sm:text-base font-semibold uppercase tracking-wider active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span>
            {registrationClosed
              ? "Registration closed"
              : "Register Now via Google Form"}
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
          before registering.
        </p>
      </motion.div>

      <TermsModal
        open={modal.open}
        onClose={closeModal}
        mode={modal.mode}
        passKey={modal.passKey}
        sessionKey={modal.sessionKey}
        returnFocusTarget={modal.triggerEl}
      />
    </section>
  );
}
