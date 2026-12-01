"use server";

import { getSupabaseClient } from "@/lib/supabase/server";
import type { PassKey } from "@/data/passes";

export type WaitlistResult =
  | { ok: true }
  | { ok: false; error: string; field?: "name" | "email" | "phone" | "form" };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?[0-9][0-9\s\-()]{7,18}$/;
const PASS_KEYS = new Set<PassKey>(["day1", "day2", "both"]);

function clean(value: FormDataEntryValue | null): string {
  return typeof value === "string" ? value.trim() : "";
}

function normalizePhone(raw: string): string {
  return raw.replace(/[\s\-()]/g, "");
}

export async function joinWaitlist(formData: FormData): Promise<WaitlistResult> {
  const name = clean(formData.get("name"));
  const email = clean(formData.get("email")).toLowerCase();
  const phoneRaw = clean(formData.get("phone"));
  const phone = normalizePhone(phoneRaw);
  const passRaw = clean(formData.get("passKey"));
  const passInterest = PASS_KEYS.has(passRaw as PassKey)
    ? (passRaw as PassKey)
    : "both";

  if (name.length < 2 || name.length > 80) {
    return {
      ok: false,
      field: "name",
      error: "Enter your full name (2-80 characters).",
    };
  }

  if (!EMAIL_RE.test(email) || email.length > 160) {
    return {
      ok: false,
      field: "email",
      error: "Enter a valid email address.",
    };
  }

  if (!PHONE_RE.test(phoneRaw) || phone.replace(/\D/g, "").length < 8) {
    return {
      ok: false,
      field: "phone",
      error: "Enter a valid phone / WhatsApp number.",
    };
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return {
      ok: false,
      field: "form",
      error:
        "Waitlist is not connected yet. Add Supabase env vars on Vercel / .env.local.",
    };
  }

  const { error } = await supabase.from("waitlist").insert({
    name,
    email,
    phone,
    pass_interest: passInterest,
  });

  if (error) {
    if (error.code === "23505") {
      return {
        ok: false,
        field: "email",
        error: "This email is already on the waitlist.",
      };
    }

    console.error("[waitlist] insert failed:", error.code, error.message);
    if (error.code === "42501") {
      return {
        ok: false,
        field: "form",
        error:
          "Waitlist database permissions are not set. Re-run supabase/waitlist.sql in the Supabase SQL Editor.",
      };
    }

    return {
      ok: false,
      field: "form",
      error: "Could not save your details. Please try again in a moment.",
    };
  }

  return { ok: true };
}
