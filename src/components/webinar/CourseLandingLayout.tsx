import { useRef, type ComponentType } from "react";

import { BonusesSection } from "@/components/webinar/BonusesSection";
import { FAQSection } from "@/components/webinar/FAQSection";
import { FooterSection } from "@/components/webinar/FooterSection";
import { GuaranteeSection } from "@/components/webinar/GuaranteeSection";
import type { HeroSectionProps } from "@/components/webinar/HeroSection";
import { HowItWorksSection } from "@/components/webinar/HowItWorksSection";
import { LearnSection } from "@/components/webinar/LearnSection";
import { MentorSection } from "@/components/webinar/MentorSection";
import { StickyFooter } from "@/components/webinar/StickyFooter";
import { StrategySection } from "@/components/webinar/StrategySection";
import { TestimonialsSection } from "@/components/webinar/TestimonialsSection";
import { COUNTDOWN_DURATION_SECONDS, type CourseLandingContent } from "@/config/course";
import { useCountdown } from "@/hooks/use-countdown";
import { usePauseOnScrollOut, useVideoRegistry } from "@/hooks/use-video-registry";

interface CourseLandingLayoutProps {
  content: CourseLandingContent;
  HeroComponent: ComponentType<HeroSectionProps>;
}

/** Shared course landing page layout parameterized by localized copy and page-specific Hero component. */
export function CourseLandingLayout({ content, HeroComponent }: CourseLandingLayoutProps) {
  const { hours, minutes, seconds } = useCountdown(COUNTDOWN_DURATION_SECONDS);
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const testimonialSectionRef = useRef<HTMLElement | null>(null);
  const { registerPause, handlePlayStarted, pauseHeroVideo, pauseTestimonialVideos } =
    useVideoRegistry();

  usePauseOnScrollOut(heroSectionRef, pauseHeroVideo);
  usePauseOnScrollOut(testimonialSectionRef, pauseTestimonialVideos);

  return (
    <main className="course-page">
      <HeroComponent
        sectionRef={heroSectionRef}
        content={content}
        registerPause={registerPause}
        onPlayStarted={handlePlayStarted}
      />
      <LearnSection content={content.highlights} />
      <BonusesSection content={content.freebies} />
      <TestimonialsSection
        sectionRef={testimonialSectionRef}
        content={content.attendees}
        registerPause={registerPause}
        onPlayStarted={handlePlayStarted}
      />
      <HowItWorksSection content={content.process} />
      <StrategySection content={content.strategy} questionBandText={content.questionBandText} />
      <MentorSection content={content.mentor} />
      <GuaranteeSection content={content.offer} />
      <FAQSection content={content.faq} />
      <FooterSection content={content.footer} />
      <StickyFooter
        countdownLabel={content.hero.countdownLabel}
        ctaLabel={content.highlights.ctaLabel}
        hours={hours}
        minutes={minutes}
        seconds={seconds}
      />
    </main>
  );
}
