import { SubscribeButton } from "@/components/SubscribeButton";

interface StickyFooterProps {
  countdownLabel: string;
  ctaLabel: string;
  hours: string;
  minutes: string;
  seconds: string;
}

export function StickyFooter({
  countdownLabel,
  ctaLabel,
  hours,
  minutes,
  seconds,
}: StickyFooterProps) {
  return (
    <aside className="course-bottom-sticky" aria-label={countdownLabel}>
      <div className="course-container course-bottom-sticky-inner">
        <div className="course-countdown">
          <p>{countdownLabel}</p>
          <p aria-live="off" className="course-countdown-value">
            {hours} : {minutes} : {seconds}
          </p>
        </div>
        <SubscribeButton
          className="course-action course-bottom-sticky-cta"
          ctaLocation="sticky_footer"
          href="#hero-3"
          label={ctaLabel}
        />
      </div>
    </aside>
  );
}
