export type PassKey = "day1" | "day2" | "both";

export interface PassFormConfig {
  label: string;
  formUrl: string;
}

export const PASS_FORMS: Record<PassKey, PassFormConfig> = {
  day1: {
    label: "Day 1 · Management Summit",
    formUrl: "https://forms.gle/REPLACE_DAY1", // TODO: Replace with Day 1 registration or payment form URL
  },
  day2: {
    label: "Day 2 · Sprintathon",
    formUrl: "https://forms.gle/REPLACE_DAY2", // TODO: Replace with Day 2 registration or payment form URL
  },
  both: {
    label: "Both days · Management Summit and Sprintathon",
    formUrl: "https://forms.gle/REPLACE_FULL", // TODO: Replace with Both Days registration or payment form URL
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
