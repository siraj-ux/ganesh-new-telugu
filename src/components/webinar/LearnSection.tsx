import lessonHighlights from "@/assets/lesson-highlights.jpg";
import { RegisterPrompt } from "@/components/webinar/RegisterPrompt";
import type { CourseLandingContent } from "@/config/course";

export function LearnSection({ content }: { content: CourseLandingContent["highlights"] }) {
  return (
    <section className="course-section course-light-section course-highlights-section">
      <div className="course-container course-highlights-split">
        <div className="course-highlights-rail">
          <h2 className="course-rail-heading">{content.heading}</h2>
          {content.lead ? <p className="course-rail-lead">{content.lead}</p> : null}
          <ul className="course-learn-list">
            {content.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <RegisterPrompt align="start" ctaLocation="learn_section" label={content.ctaLabel} />
        </div>
        <div className="course-highlights-frame">
          <img className="course-highlights-image" src={lessonHighlights} alt="" />
        </div>
      </div>
    </section>
  );
}
