import { CHAPTER_LINKEDIN_URL } from "@/data/chapter";
import { EVENT } from "@/data/event";
import { FooterTermsLink } from "@/components/FooterTermsLink";

export function Footer() {
  return (
    <footer className="border-t border-hairline">
      <div className="mx-auto max-w-6xl px-4 py-[var(--section-y)] sm:px-8 pb-[max(var(--section-y),env(safe-area-inset-bottom))]">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-col gap-2 text-sm">
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-mute">
              Explore
            </span>
            <a href="#about" className="text-dusk hover:text-mist transition-colors">
              About
            </a>
            <a href="#speakers" className="text-dusk hover:text-mist transition-colors">
              Speakers
            </a>
            <a href="#passes" className="text-dusk hover:text-mist transition-colors">
              Register
            </a>
            <a href="#faq" className="text-dusk hover:text-mist transition-colors">
              FAQ
            </a>
            <FooterTermsLink />
          </div>

          <div className="flex flex-col gap-2 text-sm sm:pr-16 md:pr-24">
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-mute">
              Follow
            </span>
            <a
              href="https://www.instagram.com/sec_ieeetems/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-dusk hover:text-mist transition-colors"
            >
              Instagram
            </a>
            <a
              href={CHAPTER_LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-dusk hover:text-mist transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="mt-8 sm:mt-10 flex flex-col gap-2 border-t border-hairline pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-mute">
            © 2026 MONOLITH · Organised by {EVENT.ORGANISER}
          </p>
          <p className="text-xs text-mute">
            Sri Sai Ram Engineering College
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-mute">
          Website developed by{" "}
          <a
            href="https://linkedin.com/in/girii73/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Giri's LinkedIn"
            className="underline-offset-4 hover:underline hover:text-mist transition-colors"
          >
            🧃
          </a>{" "}
          and{" "}
          <a
            href="https://www.linkedin.com/in/tazim-sheriff-r-15a355230/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Taz's LinkedIn"
            className="underline-offset-4 hover:underline hover:text-mist transition-colors"
          >
            Taz
          </a>{" "}
          ~ Made with 🩵
        </p>
      </div>
    </footer>
  );
}
