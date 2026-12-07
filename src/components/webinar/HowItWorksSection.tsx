import workshopSteps from "@/assets/ffc-three-steps.jpg";
import { RegisterPrompt } from "@/components/webinar/RegisterPrompt";
import type { CourseLandingContent } from "@/config/course";

export function HowItWorksSection({ content }: { content: CourseLandingContent["process"] }) {
  return (
    <section className="course-section course-process-section">
      <div className="course-container course-process-split">
        <div className="course-process-copy">
          <h2 className="course-section-heading course-accent-heading">{content.heading}</h2>
          <ol className="course-process-steps">
            {content.steps.map((item) => (
              <li key={item.step}>
                <span className="course-step-tag">{item.step}</span>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
          <RegisterPrompt
            align="start"
            ctaLocation="how_it_works_section"
            label={content.ctaLabel}
          />
        </div>
        <div className="course-steps-frame">
          <img className="course-steps-image" src={workshopSteps} alt="" loading="lazy" />
        </div>
      </div>
    </section>
  );
}
