/**
 * Flip to `true` when Google Form / payment registration goes live.
 * While false, accepting Terms opens the waitlist instead of the form URL.
 */
export const REGISTRATION_OPEN = false;

export const WAITLIST_COPY = {
  title: "Registrations opening soon",
  description:
    "Please share your details so we can contact you on email, phone, or WhatsApp as soon as MONOLITH registration opens.",
  submitLabel: "Join waitlist",
  successTitle: "You're on the waitlist",
  successBody:
    "Thanks! We'll reach out as soon as registrations open.",
} as const;
