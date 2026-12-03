import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import lessonHighlights from "@/assets/lesson-highlights.jpg";
import attendeeReview1 from "@/assets/attendee-review-01.png";
import attendeeReview2 from "@/assets/attendee-review-02.png";
import attendeeReview3 from "@/assets/attendee-review-03.png";
import attendeeReview4 from "@/assets/attendee-review-04.png";
import workshopSteps from "@/assets/ffc-three-steps.jpg";
import strategy1 from "@/assets/investment-strategy-01.png";
import strategy2 from "@/assets/investment-strategy-02.png";
import strategy3 from "@/assets/investment-strategy-03.png";
import bookReview1 from "@/assets/book-review-01.png";
import bookReview2 from "@/assets/book-review-02.png";
import bookReview3 from "@/assets/book-review-03.png";
import bookReview4 from "@/assets/book-review-04.png";
import mentorPortrait from "@/assets/ganesh-komma-portrait.png";

const REGISTRATION_DEADLINE_MS = new Date("2026-12-03T19:00:00+05:30").getTime();

const attendeeVideos = [
  "lvwj4uiTD1E",
  "PBEcSJtt_gg",
  "L2YlJUvpXQQ",
  "8Z1fY36IkAg",
];

const attendeeReviews = [attendeeReview1, attendeeReview2, attendeeReview3, attendeeReview4];
const strategyImages = [strategy1, strategy2, strategy3];
const bookReviews = [bookReview1, bookReview2, bookReview3, bookReview4];

export interface CourseLandingContent {
  topBanner: {
    badge: string;
    text: string;
  };
  hero: {
    audienceAlert: string;
    audienceAlertTag: string;
    headlineLead: string;
    headlineHighlight: string;
    subtitle: string;
    countdownLabel: string;
    scheduleLine: string;
    formatLine: string;
    registrationIntro: string;
    registrationHeading: string;
    registrationScarcity: string;
    registrationFee: string;
    submitLabel: string;
    whatsappNote: string;
  };
  highlights: {
    heading: string;
    lead?: string;
    points: string[];
    ctaLabel: string;
  };
  freebies: {
    heading: string;
    subheading: string;
    lead: string;
    ctaLabel: string;
    ctaMessage: string;
    items: Array<{
      badge: string;
      title: string;
      description: string;
    }>;
  };
  attendees: {
    heading: string;
    lead?: string;
    ctaLabel: string;
    ctaMessage: string;
  };
  process: {
    heading: string;
    steps: Array<{
      step: string;
      text: string;
    }>;
    ctaLabel: string;
  };
  strategy: {
    heading: string;
    ctaLabel: string;
  };
  questionBandText?: string;
  mentor: {
    label: string;
    name: string;
    role: string;
    paragraphs: string[];
    signoff: string;
    booksKicker: string;
    booksIntro: string;
  };
  offer: {
    kicker: string;
    heading: string;
    line: string;
    meta: string;
    ctaLabel: string;
  };
  faq: {
    heading: string;
    supportText: string;
    ctaLabel: string;
    items: Array<{
      question: string;
      paragraphs: string[];
      note?: string;
    }>;
  };
  footer: {
    disclaimer: string;
    ctaLabel: string;
    copyright: string;
  };
}

/** Build consistent head tags and preconnect links for landing route variants. */
export function createCourseHead({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" as const },
      { rel: "preconnect", href: "https://i.ytimg.com" },
      { rel: "preconnect", href: "https://www.youtube-nocookie.com" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Noto+Sans+Telugu:wght@400;500;600;700;800&family=Roboto:wght@400;500;600;700;800&display=swap",
      },
    ],
  };
}

function getRemainingSeconds() {
  return Math.max(0, Math.floor((REGISTRATION_DEADLINE_MS - Date.now()) / 1000));
}

/** Shared course landing page layout parameterized by localized content copy. */
export function CourseLandingPage({ content }: { content: CourseLandingContent }) {
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);

  useEffect(() => {
    setSecondsLeft(getRemainingSeconds());
    const timer = window.setInterval(() => {
      setSecondsLeft(getRemainingSeconds());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const totalSeconds = secondsLeft ?? 0;
  const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");

  return (
    <main className="course-page">
      <section className="course-hero-section">
        <div className="course-top-banner">
          <div className="course-container course-top-banner-inner">
            <span className="course-hero-badge">{content.topBanner.badge}</span>
            <span className="course-hero-subbadge">{content.topBanner.text}</span>
          </div>
        </div>
        <div className="course-container course-hero">
          <header className="course-hero-header">
            <p className="course-audience-alert">
              {content.hero.audienceAlert} <span>{content.hero.audienceAlertTag}</span>
            </p>
            <h1>
              {content.hero.headlineLead}{" "}
              <span className="course-hero-highlight">{content.hero.headlineHighlight}</span>
            </h1>
            <p className="course-hero-subtitle">{content.hero.subtitle}</p>
          </header>

          <div className="course-hero-stage">
            <div className="course-hero-media">
              <div className="course-video course-hero-video">
                <YouTubeEmbed
                  videoId="ew7WqEDmF7E"
                  title="Stock Market Masterclass introduction video"
                  priority
                />
              </div>
              <div className="course-hero-meta-strip">
                <div className="course-countdown">
                  <p>{content.hero.countdownLabel}</p>
                  <p aria-live="off" className="course-countdown-value">
                    {hours} : {minutes} : {seconds}
                  </p>
                </div>
                <div className="course-hero-meta-right">
                  <p className="course-date">{content.hero.scheduleLine}</p>
                  <p className="course-meta-format">{content.hero.formatLine}</p>
                </div>
              </div>
            </div>

            <aside className="course-registration" id="hero-3">
              <div className="course-registration-header">
                <p className="course-registration-intro">{content.hero.registrationIntro}</p>
                <h2>{content.hero.registrationHeading}</h2>
                <p className="course-registration-scarcity">
                  {content.hero.registrationScarcity}
                </p>
                <p className="course-registration-fee">{content.hero.registrationFee}</p>
              </div>
              <form action="https://courses.ganeshkomma.com/teluguffcty/" method="get">
                <div className="course-form-grid">
                  <label className="course-field">
                    <span>First Name</span>
                    <input name="first_name" placeholder="First Name" required />
                  </label>
                  <label className="course-field">
                    <span>Email</span>
                    <input name="email" type="email" placeholder="Email" required />
                  </label>
                  <label className="course-field">
                    <span>WhatsApp Number</span>
                    <input
                      name="whatsapp_number"
                      inputMode="tel"
                      placeholder="WhatsApp Number"
                      required
                    />
                  </label>
                  <label className="course-field">
                    <span>City</span>
                    <input name="city" placeholder="City" required />
                  </label>
                </div>
                <Button className="course-action course-form-submit" size="lg" type="submit">
                  {content.hero.submitLabel}
                </Button>
              </form>
              <p className="course-whatsapp-note">{content.hero.whatsappNote}</p>
            </aside>
          </div>
        </div>
      </section>

      <section className="course-section course-light-section course-highlights-section">
        <div className="course-container course-highlights-split">
          <div className="course-highlights-rail">
            <h2 className="course-rail-heading">{content.highlights.heading}</h2>
            {content.highlights.lead ? (
              <p className="course-rail-lead">{content.highlights.lead}</p>
            ) : null}
            <ul className="course-learn-list">
              {content.highlights.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <RegisterPrompt label={content.highlights.ctaLabel} align="start" />
          </div>
          <div className="course-highlights-frame">
            <img className="course-highlights-image" src={lessonHighlights} alt="" />
          </div>
        </div>
      </section>

      <section className="course-section course-bonus-section">
        <div className="course-container">
          <div className="course-split-header">
            <div className="course-header-stack">
              <h2 className="course-section-heading course-accent-heading">
                {content.freebies.heading}
              </h2>
              <p className="course-section-subheading">{content.freebies.subheading}</p>
              <p className="course-section-lead">{content.freebies.lead}</p>
            </div>
            <RegisterPrompt
              label={content.freebies.ctaLabel}
              message={content.freebies.ctaMessage}
              align="end"
            />
          </div>
          <div className="course-bonus-grid">
            {content.freebies.items.map((freebie) => (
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

      <section className="course-section course-attendee-section">
        <div className="course-container">
          <div className="course-split-header">
            <div className="course-header-stack">
              <h2 className="course-section-heading course-accent-heading">
                {content.attendees.heading}
              </h2>
              {content.attendees.lead ? (
                <p className="course-section-lead">{content.attendees.lead}</p>
              ) : null}
            </div>
            <RegisterPrompt
              label={content.attendees.ctaLabel}
              message={content.attendees.ctaMessage}
              align="end"
            />
          </div>
          <div className="course-proof-arena">
            <div className="course-video-grid">
              {attendeeVideos.map((videoId, index) => (
                <div className="course-video course-review-video" key={videoId}>
                  <YouTubeEmbed
                    videoId={videoId}
                    title={`Webinar attendee review video ${index + 1}`}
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

      <section className="course-section course-process-section">
        <div className="course-container course-process-split">
          <div className="course-process-copy">
            <h2 className="course-section-heading course-accent-heading">
              {content.process.heading}
            </h2>
            <ol className="course-process-steps">
              {content.process.steps.map((item) => (
                <li key={item.step}>
                  <span className="course-step-tag">{item.step}</span>
                  <p>{item.text}</p>
                </li>
              ))}
            </ol>
            <RegisterPrompt label={content.process.ctaLabel} align="start" />
          </div>
          <div className="course-steps-frame">
            <img className="course-steps-image" src={workshopSteps} alt="" loading="lazy" />
          </div>
        </div>
      </section>

      <section className="course-section course-light-section course-strategy-section">
        <div className="course-container">
          <div className="course-split-header course-split-header-light">
            <h2 className="course-section-heading">{content.strategy.heading}</h2>
            <RegisterPrompt label={content.strategy.ctaLabel} align="end" />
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

      {content.questionBandText ? (
        <div className="course-question-band">{content.questionBandText}</div>
      ) : null}

      <section className="course-section course-light-section course-author-section">
        <div className="course-container">
          <div className="course-mentor-layout">
            <div className="course-mentor-copy">
              <p className="course-mentor-label">{content.mentor.label}</p>
              <h2>{content.mentor.name}</h2>
              <p className="course-mentor-role">{content.mentor.role}</p>
              {content.mentor.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p className="course-mentor-signoff">{content.mentor.signoff}</p>
            </div>
            <div className="course-mentor-pedestal">
              <img className="course-mentor-image" src={mentorPortrait} alt="" loading="lazy" />
            </div>
          </div>

          <div className="course-author-books">
            <div className="course-author-books-header">
              <h2 className="course-author-kicker">{content.mentor.booksKicker}</h2>
              <p className="course-author-intro">{content.mentor.booksIntro}</p>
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

      <section className="course-guarantee-section">
        <div className="course-container">
          <div className="course-guarantee-card">
            <div className="course-guarantee-copy">
              <p className="course-offer-kicker">{content.offer.kicker}</p>
              <div className="course-guarantee-band">{content.offer.heading}</div>
              <p className="course-offer-line">{content.offer.line}</p>
              <p className="course-offer-meta">{content.offer.meta}</p>
            </div>
            <RegisterPrompt label={content.offer.ctaLabel} align="end" />
          </div>
        </div>
      </section>

      <section className="course-section course-faq-section">
        <div className="course-container course-faq-split">
          <div className="course-faq-sidebar">
            <h2 className="course-section-heading course-accent-heading">
              {content.faq.heading}
            </h2>
            <p className="course-body-copy">{content.faq.supportText}</p>
            <RegisterPrompt label={content.faq.ctaLabel} align="start" />
          </div>
          <div className="course-faq-list">
            {content.faq.items.map((item) => (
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

      <footer className="course-footer">
        <div className="course-container">
          <div className="course-footer-top">
            <div className="course-footer-brand">
              <div className="course-footer-mark">FINANCIAL FREEDOM CHALLENGE</div>
              <div className="course-footer-mark course-footer-byline">BY GANESH KOMMA</div>
              <p className="course-footer-disclaimer">{content.footer.disclaimer}</p>
            </div>
            <RegisterPrompt label={content.footer.ctaLabel} align="end" />
          </div>
          <div className="course-footer-bottom">
            <p className="course-copyright">{content.footer.copyright}</p>
            <nav className="course-footer-links">
              <a href="https://courses.ganeshkomma.com/privacy-policy/">Privacy Policy</a>
              <a href="https://courses.ganeshkomma.com/terms-of-use/">Terms of Use</a>
              <a href="https://courses.ganeshkomma.com/earnings-disclaimer/">Earnings Disclaimer</a>
            </nav>
          </div>
        </div>
      </footer>
    </main>
  );
}

/** Lite facade that defers mounting the YouTube player iframe until user click. */
function YouTubeEmbed({
  videoId,
  title,
  priority = false,
}: {
  videoId: string;
  title: string;
  priority?: boolean;
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [thumbVariant, setThumbVariant] = useState<"maxresdefault" | "hqdefault">(
    priority ? "maxresdefault" : "hqdefault",
  );

  if (isPlaying) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    );
  }

  return (
    <button
      type="button"
      className="course-video-facade"
      aria-label={`Play ${title}`}
      onClick={() => setIsPlaying(true)}
    >
      <img
        src={`https://i.ytimg.com/vi/${videoId}/${thumbVariant}.jpg`}
        alt={title}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        onError={() => {
          if (thumbVariant !== "hqdefault") {
            setThumbVariant("hqdefault");
          }
        }}
      />
      <span className="course-video-play" aria-hidden="true">
        <svg viewBox="0 0 68 48" width="68" height="48">
          <path
            className="course-video-play-bg"
            d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55C3.97 2.33 2.27 4.81 1.48 7.74.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z"
          />
          <path className="course-video-play-icon" d="M45 24 27 14v20" />
        </svg>
      </span>
    </button>
  );
}

function RegisterPrompt({
  label = "REGISTER NOW FOR FREE",
  message,
  align = "center",
}: {
  label?: string;
  message?: string;
  align?: "start" | "center" | "end";
}) {
  return (
    <div className={`course-register-prompt course-register-prompt--${align}`}>
      <Button asChild className="course-action" size="lg">
        <a href="#hero-3">{label}</a>
      </Button>
      {message ? <p>{message}</p> : null}
    </div>
  );
}
