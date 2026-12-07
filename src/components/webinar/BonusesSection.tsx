import { RegisterPrompt } from "@/components/webinar/RegisterPrompt";
import type { CourseLandingContent } from "@/config/course";

export function BonusesSection({ content }: { content: CourseLandingContent["freebies"] }) {
  return (
    <section className="course-section course-bonus-section">
      <div className="course-container">
        <div className="course-split-header">
          <div className="course-header-stack">
            <h2 className="course-section-heading course-accent-heading">{content.heading}</h2>
            <p className="course-section-subheading">{content.subheading}</p>
            <p className="course-section-lead">{content.lead}</p>
          </div>
          <RegisterPrompt
            align="end"
            ctaLocation="bonuses_section"
            label={content.ctaLabel}
            message={content.ctaMessage}
          />
        </div>
        <div className="course-bonus-grid">
          {content.items.map((freebie) => (
            <article className="course-bonus-item" key={freebie.badge}>
              <div className="course-bonus-body">
                <span className="course-freebie-badge">{freebie.badge}</span>
                <h3>{freebie.title}</h3>
                <p>{freebie.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
