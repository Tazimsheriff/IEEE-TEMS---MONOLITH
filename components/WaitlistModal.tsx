"use client";

import { useEffect, useId, useRef, useState, useTransition } from "react";
import { CheckCircle2 } from "lucide-react";
import { GlassModal } from "@/components/GlassModal";
import { joinWaitlist, type WaitlistResult } from "@/app/actions/waitlist";
import { PASS_FORMS, type PassKey } from "@/data/passes";
import { WAITLIST_COPY } from "@/data/registration";

export interface WaitlistModalProps {
  open: boolean;
  onClose: () => void;
  passKey?: PassKey | null;
  returnFocusTarget?: HTMLElement | null;
  sessionKey?: number;
}

type FieldErrors = Partial<Record<"name" | "email" | "phone" | "form", string>>;

const inputClassName =
  "mt-1.5 w-full rounded-xl border border-lilac/25 bg-deep/60 px-3.5 py-2.5 text-sm text-mist outline-none transition-[border-color,box-shadow] placeholder:text-mute focus:border-lilac/60 focus:shadow-[0_0_0_3px_rgba(152,103,225,0.18)]";

export function WaitlistModal({
  open,
  onClose,
  passKey = "both",
  returnFocusTarget,
  sessionKey = 0,
}: WaitlistModalProps) {
  const titleId = useId();
  const nameId = useId();
  const emailId = useId();
  const phoneId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [pending, startTransition] = useTransition();
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});

  const activePass = passKey ? PASS_FORMS[passKey] : PASS_FORMS.both;

  useEffect(() => {
    if (!open) return;
    setDone(false);
    setErrors({});
    formRef.current?.reset();
  }, [open, sessionKey]);

  const handleSubmit = (formData: FormData) => {
    setErrors({});
    startTransition(async () => {
      try {
        const result: WaitlistResult = await joinWaitlist(formData);
        if (result?.ok) {
          setDone(true);
          formRef.current?.reset();
          return;
        }
        setErrors({
          [result?.field ?? "form"]:
            result?.error ?? "Could not save your details. Please try again.",
        });
      } catch {
        setErrors({
          form: "Could not save your details. Please try again in a moment.",
        });
      }
    });
  };

  return (
    <GlassModal
      open={open}
      onClose={onClose}
      labelledBy={titleId}
      motionKey={`waitlist-${sessionKey}`}
      returnFocusTarget={returnFocusTarget}
      dialogClassName="waitlist-dialog"
      closeLabel="Close waitlist form"
    >
      <div className="chapter-dialog-scroll">
        {done ? (
          <div className="mx-auto flex w-full max-w-sm flex-col items-center text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-lilac/35 bg-lilac/15">
              <CheckCircle2 className="h-7 w-7 text-lilac" aria-hidden="true" />
            </div>
            <h2
              id={titleId}
              className="mt-4 font-display text-xl font-semibold tracking-tight text-mist sm:text-2xl"
            >
              {WAITLIST_COPY.successTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-dusk">
              {WAITLIST_COPY.successBody}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="cta-primary mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-full px-7 py-2.5 text-sm font-semibold"
            >
              Done
            </button>
          </div>
        ) : (
          <div className="mx-auto w-full max-w-sm">
            <p className="pr-8 text-[11px] font-semibold uppercase tracking-[0.16em] text-lilac">
              {activePass.label}
            </p>
            <h2
              id={titleId}
              className="mt-2 pr-8 font-display text-xl font-semibold tracking-tight text-mist sm:text-2xl"
            >
              {WAITLIST_COPY.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-dusk">
              {WAITLIST_COPY.description}
            </p>

            <form
              ref={formRef}
              action={handleSubmit}
              className="mt-5 flex flex-col gap-3.5"
              noValidate
            >
              <input type="hidden" name="passKey" value={passKey ?? "both"} />

              <label
                className="block text-left text-xs font-semibold uppercase tracking-[0.12em] text-mute"
                htmlFor={nameId}
              >
                Full name
                <input
                  id={nameId}
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={80}
                  disabled={pending}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  className={inputClassName}
                />
                {errors.name ? (
                  <span className="mt-1.5 block text-[11px] font-medium normal-case tracking-normal text-rose-300">
                    {errors.name}
                  </span>
                ) : null}
              </label>

              <label
                className="block text-left text-xs font-semibold uppercase tracking-[0.12em] text-mute"
                htmlFor={emailId}
              >
                Email
                <input
                  id={emailId}
                  name="email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  required
                  maxLength={160}
                  disabled={pending}
                  placeholder="you@college.edu"
                  aria-invalid={Boolean(errors.email)}
                  className={inputClassName}
                />
                {errors.email ? (
                  <span className="mt-1.5 block text-[11px] font-medium normal-case tracking-normal text-rose-300">
                    {errors.email}
                  </span>
                ) : null}
              </label>

              <label
                className="block text-left text-xs font-semibold uppercase tracking-[0.12em] text-mute"
                htmlFor={phoneId}
              >
                Phone / WhatsApp
                <input
                  id={phoneId}
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  required
                  maxLength={24}
                  disabled={pending}
                  placeholder="+91 98765 43210"
                  aria-invalid={Boolean(errors.phone)}
                  className={inputClassName}
                />
                {errors.phone ? (
                  <span className="mt-1.5 block text-[11px] font-medium normal-case tracking-normal text-rose-300">
                    {errors.phone}
                  </span>
                ) : null}
              </label>

              {errors.form ? (
                <p
                  className="rounded-xl border border-rose-400/30 bg-rose-500/10 px-3 py-2 text-sm text-rose-200"
                  role="alert"
                >
                  {errors.form}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={pending}
                className="cta-primary mt-1 inline-flex min-h-11 w-full items-center justify-center rounded-full px-6 py-3 text-sm font-semibold uppercase tracking-wider disabled:cursor-wait disabled:opacity-70"
              >
                {pending ? "Saving..." : WAITLIST_COPY.submitLabel}
              </button>
            </form>
          </div>
        )}
      </div>
    </GlassModal>
  );
}
