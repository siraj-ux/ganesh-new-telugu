import { RegisterPrompt } from "@/components/webinar/RegisterPrompt";
import type { CourseLandingContent } from "@/config/course";

export function FAQSection({ content }: { content: CourseLandingContent["faq"] }) {
  return (
    <section className="course-section course-faq-section">
      <div className="course-container course-faq-split">
        <div className="course-faq-sidebar">
          <h2 className="course-section-heading course-accent-heading">{content.heading}</h2>
          <p className="course-body-copy">{content.supportText}</p>
          <RegisterPrompt align="start" ctaLocation="faq_section" label={content.ctaLabel} />
        </div>
        <div className="course-faq-list">
          {content.items.map((item) => (
            <details open key={item.question}>
              <summary>{item.question}</summary>
              {item.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {item.note ? <p className="course-faq-note">{item.note}</p> : null}
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
