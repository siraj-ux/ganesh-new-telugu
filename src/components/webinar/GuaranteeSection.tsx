import { RegisterPrompt } from "@/components/webinar/RegisterPrompt";
import type { CourseLandingContent } from "@/config/course";

export function GuaranteeSection({ content }: { content: CourseLandingContent["offer"] }) {
  return (
    <section className="course-guarantee-section">
      <div className="course-container">
        <div className="course-guarantee-card">
          <div className="course-guarantee-copy">
            <p className="course-offer-kicker">{content.kicker}</p>
            <div className="course-guarantee-band">{content.heading}</div>
            <p className="course-offer-line">{content.line}</p>
            <p className="course-offer-meta">{content.meta}</p>
          </div>
          <RegisterPrompt align="end" ctaLocation="guarantee_section" label={content.ctaLabel} />
        </div>
      </div>
    </section>
  );
}
