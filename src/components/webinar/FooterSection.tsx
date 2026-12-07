import { RegisterPrompt } from "@/components/webinar/RegisterPrompt";
import type { CourseLandingContent } from "@/config/course";

export function FooterSection({ content }: { content: CourseLandingContent["footer"] }) {
  return (
    <footer className="course-footer">
      <div className="course-container">
        <div className="course-footer-top">
          <div className="course-footer-brand">
            <div className="course-footer-mark">FINANCIAL FREEDOM CHALLENGE</div>
            <div className="course-footer-mark course-footer-byline">BY GANESH KOMMA</div>
            <p className="course-footer-disclaimer">{content.disclaimer}</p>
          </div>
          <RegisterPrompt align="end" ctaLocation="footer_section" label={content.ctaLabel} />
        </div>
        <div className="course-footer-bottom">
          <p className="course-copyright">{content.copyright}</p>
          <nav className="course-footer-links">
            <a href="https://courses.ganeshkomma.com/privacy-policy/">Privacy Policy</a>
            <a href="https://courses.ganeshkomma.com/terms-of-use/">Terms of Use</a>
            <a href="https://courses.ganeshkomma.com/earnings-disclaimer/">Earnings Disclaimer</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
