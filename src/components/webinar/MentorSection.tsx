import bookReview1 from "@/assets/book-review-01.png";
import bookReview2 from "@/assets/book-review-02.png";
import bookReview3 from "@/assets/book-review-03.png";
import bookReview4 from "@/assets/book-review-04.png";
import mentorPortrait from "@/assets/ganesh-komma-portrait.png";
import type { CourseLandingContent } from "@/config/course";

const bookReviews = [bookReview1, bookReview2, bookReview3, bookReview4];

export function MentorSection({ content }: { content: CourseLandingContent["mentor"] }) {
  return (
    <section className="course-section course-light-section course-author-section">
      <div className="course-container">
        <div className="course-mentor-layout">
          <div className="course-mentor-copy">
            <p className="course-mentor-label">{content.label}</p>
            <h2>{content.name}</h2>
            <p className="course-mentor-role">{content.role}</p>
            {content.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="course-mentor-signoff">{content.signoff}</p>
          </div>
          <div className="course-mentor-pedestal">
            <img className="course-mentor-image" src={mentorPortrait} alt="" loading="lazy" />
          </div>
        </div>

        <div className="course-author-books">
          <div className="course-author-books-header">
            <h2 className="course-author-kicker">{content.booksKicker}</h2>
            <p className="course-author-intro">{content.booksIntro}</p>
          </div>
          <div className="course-book-review-grid">
            {bookReviews.map((image, index) => (
              <div className="course-book-review-card" key={index}>
                <img src={image} alt="" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
