export type PassKey = "day1" | "day2" | "both";

export interface PassFormConfig {
  label: string;
  formUrl: string;
}

/** Single Monolith Registration Google Form for every pass. */
export const REGISTRATION_FORM_URL = "https://forms.gle/yTYPw8efBLZV3MGh9";

export const PASS_FORMS: Record<PassKey, PassFormConfig> = {
  day1: {
    label: "Day 1 · Management Summit",
    formUrl: REGISTRATION_FORM_URL,
  },
  day2: {
    label: "Day 2 · Sprintathon",
    formUrl: REGISTRATION_FORM_URL,
  },
  both: {
    label: "Both days · Management Summit and Sprintathon",
    formUrl: REGISTRATION_FORM_URL,
  },
};

let warnedPlaceholders = false;

export function warnIfPlaceholderPassForms(): void {
  if (warnedPlaceholders || process.env.NODE_ENV !== "development") return;
  const pending = (Object.entries(PASS_FORMS) as [PassKey, PassFormConfig][])
    .filter(([, cfg]) => cfg.formUrl.includes("REPLACE"))
    .map(([key]) => key);
  if (pending.length > 0) {
    warnedPlaceholders = true;
    console.warn(
      `[MONOLITH] PASS_FORMS has placeholder URLs containing "REPLACE" for: ${pending.join(", ")}.`,
    );
  }
}

if (typeof window !== "undefined") {
  warnIfPlaceholderPassForms();
}
