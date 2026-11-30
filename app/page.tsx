import { AboutSection } from "@/components/AboutSection";
import { CoordinatorsSection } from "@/components/CoordinatorsSection";
import { DaysSection } from "@/components/DaysSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { JudgingSection } from "@/components/JudgingSection";
import { LegacyHoneycombSection } from "@/components/LegacyHoneycombSection";
import { Navbar } from "@/components/Navbar";
import { PassesSection } from "@/components/PassesSection";
import { PrizesSection } from "@/components/PrizesSection";
import { PullSection } from "@/components/PullSection";
import { ReactiveShell } from "@/components/ReactiveShell";
import { ScrollToTop } from "@/components/ScrollToTop";
import { SpeakersSection } from "@/components/SpeakersSection";
import { SponsorsPartnersSection } from "@/components/SponsorsPartnersSection";

const PAGE_SECTIONS = [
  { id: "about", Component: AboutSection },
  { id: "days", Component: DaysSection },
  { id: "prizes", Component: PrizesSection },
  { id: "speakers", Component: SpeakersSection },
  { id: "judging", Component: JudgingSection },
  { id: "passes", Component: PassesSection },
  { id: "sponsors", Component: SponsorsPartnersSection },
  { id: "legacy", Component: LegacyHoneycombSection },
  { id: "faq", Component: FaqSection },
  { id: "coordinators", Component: CoordinatorsSection },
] as const;

export default function HomePage() {
  return (
    <ReactiveShell>
      <div className="flex min-h-screen flex-col bg-void">
        <Navbar />
        <ScrollToTop />
        <main id="main-content" className="relative flex-1">
          {/* Hero cover (z-30) */}
          <div className="relative z-30 bg-void">
            <Hero />
          </div>

          {PAGE_SECTIONS.map(({ id, Component }, index) => (
            <PullSection
              key={id}
              zIndex={35 + index * 10}
              tone={index % 2 === 0 ? "void" : "deep"}
            >
              <Component />
            </PullSection>
          ))}

          <PullSection zIndex={35 + PAGE_SECTIONS.length * 10} tone="void">
            <Footer />
          </PullSection>
        </main>
      </div>
    </ReactiveShell>
  );
}
