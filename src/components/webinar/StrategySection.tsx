import strategy1 from "@/assets/investment-strategy-01.png";
import strategy2 from "@/assets/investment-strategy-02.png";
import strategy3 from "@/assets/investment-strategy-03.png";
import { RegisterPrompt } from "@/components/webinar/RegisterPrompt";
import type { CourseLandingContent } from "@/config/course";

const strategyImages = [strategy1, strategy2, strategy3];

export function StrategySection({
  content,
  questionBandText,
}: {
  content: CourseLandingContent["strategy"];
  questionBandText?: string | undefined;
}) {
  return (
    <>
      <section className="course-section course-light-section course-strategy-section">
        <div className="course-container">
          <div className="course-split-header course-split-header-light">
            <h2 className="course-section-heading">{content.heading}</h2>
            <RegisterPrompt align="end" ctaLocation="strategy_section" label={content.ctaLabel} />
          </div>
          <div className="course-strategy-tray">
            <div className="course-strategy-grid">
              {strategyImages.map((image, index) => (
                <div className="course-strategy-card" key={index}>
                  <img src={image} alt="" loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {questionBandText ? <div className="course-question-band">{questionBandText}</div> : null}
    </>
  );
}
