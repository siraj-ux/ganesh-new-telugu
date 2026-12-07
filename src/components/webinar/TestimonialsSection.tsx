import type { RefObject } from "react";

import attendeeReview1 from "@/assets/attendee-review-01.png";
import attendeeReview2 from "@/assets/attendee-review-02.png";
import attendeeReview3 from "@/assets/attendee-review-03.png";
import attendeeReview4 from "@/assets/attendee-review-04.png";
import { RegisterPrompt } from "@/components/webinar/RegisterPrompt";
import { YouTubeEmbed } from "@/components/webinar/YouTubeEmbed";
import { ATTENDEE_VIDEOS, type CourseLandingContent } from "@/config/course";

const attendeeReviews = [attendeeReview1, attendeeReview2, attendeeReview3, attendeeReview4];

interface TestimonialsSectionProps {
  sectionRef: RefObject<HTMLElement | null>;
  content: CourseLandingContent["attendees"];
  registerPause: (id: string, pause: () => void) => () => void;
  onPlayStarted: (id: string) => void;
}

export function TestimonialsSection({
  sectionRef,
  content,
  registerPause,
  onPlayStarted,
}: TestimonialsSectionProps) {
  return (
    <section className="course-section course-attendee-section" ref={sectionRef}>
      <div className="course-container">
        <div className="course-split-header">
          <div className="course-header-stack">
            <h2 className="course-section-heading course-accent-heading">{content.heading}</h2>
            {content.lead ? <p className="course-section-lead">{content.lead}</p> : null}
          </div>
          <RegisterPrompt
            align="end"
            ctaLocation="testimonials_section"
            label={content.ctaLabel}
            message={content.ctaMessage}
          />
        </div>
        <div className="course-proof-arena">
          <div className="course-video-grid">
            {ATTENDEE_VIDEOS.map((videoId, index) => (
              <div className="course-video course-review-video" key={videoId}>
                <YouTubeEmbed
                  instanceId={`testimonial-${index}`}
                  videoId={videoId}
                  title={`Webinar attendee review video ${index + 1}`}
                  registerPause={registerPause}
                  onPlayStarted={onPlayStarted}
                />
              </div>
            ))}
          </div>
          <div className="course-review-grid">
            {attendeeReviews.map((image, index) => (
              <div className="course-review-card" key={index}>
                <img src={image} alt="" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
