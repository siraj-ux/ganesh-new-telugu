import { useCallback, useEffect, useId, useRef, useState, type RefObject } from "react";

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

const COUNTDOWN_DURATION_SECONDS = 5 * 60;

const attendeeVideos = [
  "lvwj4uiTD1E",
  "PBEcSJtt_gg",
  "L2YlJUvpXQQ",
  "8Z1fY36IkAg",
];

const attendeeReviews = [attendeeReview1, attendeeReview2, attendeeReview3, attendeeReview4];
const strategyImages = [strategy1, strategy2, strategy3];
const bookReviews = [bookReview1, bookReview2, bookReview3, bookReview4];

interface YouTubePlayerInstance {
  pauseVideo: () => void;
  destroy?: () => void;
}

interface YouTubeNamespace {
  Player: new (
    element: HTMLIFrameElement,
    options: {
      events?: {
        onReady?: (event: { target: YouTubePlayerInstance }) => void;
        onStateChange?: (event: { data: number; target: YouTubePlayerInstance }) => void;
      };
    },
  ) => YouTubePlayerInstance;
}

interface WindowWithYouTube extends Window {
  YT?: YouTubeNamespace;
  onYouTubeIframeAPIReady?: () => void;
}

let youtubeApiPromise: Promise<YouTubeNamespace> | null = null;

/** Lazily loads YouTube's IFrame API once on first video playback. */
function loadYouTubeIframeApi(): Promise<YouTubeNamespace> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("YouTube API requires a browser environment"));
  }

  const win = window as WindowWithYouTube;
  if (win.YT?.Player) {
    return Promise.resolve(win.YT);
  }

  if (youtubeApiPromise) {
    return youtubeApiPromise;
  }

  youtubeApiPromise = new Promise<YouTubeNamespace>((resolve, reject) => {
    const previousReady = win.onYouTubeIframeAPIReady;
    win.onYouTubeIframeAPIReady = () => {
      previousReady?.();
      if (win.YT?.Player) {
        resolve(win.YT);
      } else {
        reject(new Error("YouTube IFrame API loaded without YT.Player"));
      }
    };

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.youtube.com/iframe_api"]',
    );
    if (!existingScript) {
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      script.onerror = () => {
        youtubeApiPromise = null;
        reject(new Error("Failed to load YouTube IFrame API"));
      };
      document.head.appendChild(script);
    }
  });

  return youtubeApiPromise;
}

/** Triggers a callback when a previously visible section scrolls out of the viewport. */
function usePauseOnScrollOut(ref: RefObject<HTMLElement | null>, onExit: () => void) {
  const onExitRef = useRef(onExit);
  onExitRef.current = onExit;

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") {
      return;
    }

    let wasVisible = false;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            wasVisible = true;
          } else if (wasVisible) {
            wasVisible = false;
            onExitRef.current();
          }
        }
      },
      { threshold: 0 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);
}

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
    videoId: string;
    videoStartSeconds?: number | undefined;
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
    lead?: string | undefined;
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
    lead?: string | undefined;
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
  questionBandText?: string | undefined;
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
      note?: string | undefined;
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
      { rel: "preconnect", href: "https://www.youtube.com" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Noto+Sans+Telugu:wght@400;500;600;700;800&family=Roboto:wght@400;500;600;700;800&display=swap",
      },
    ],
  };
}

/** Shared course landing page layout parameterized by localized content copy. */
export function CourseLandingPage({ content }: { content: CourseLandingContent }) {
  const [secondsLeft, setSecondsLeft] = useState(COUNTDOWN_DURATION_SECONDS);
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const testimonialSectionRef = useRef<HTMLElement | null>(null);
  const videoPausersRef = useRef<Map<string, () => void>>(new Map());

  const registerPause = useCallback((instanceId: string, pauseFn: () => void) => {
    videoPausersRef.current.set(instanceId, pauseFn);
    return () => {
      videoPausersRef.current.delete(instanceId);
    };
  }, []);

  const handlePlayStarted = useCallback((activeId: string) => {
    for (const [id, pauseFn] of videoPausersRef.current.entries()) {
      if (id !== activeId) {
        pauseFn();
      }
    }
  }, []);

  const pauseHeroVideo = useCallback(() => {
    videoPausersRef.current.get("hero")?.();
  }, []);

  const pauseTestimonialVideos = useCallback(() => {
    for (const [id, pauseFn] of videoPausersRef.current.entries()) {
      if (id.startsWith("testimonial-")) {
        pauseFn();
      }
    }
  }, []);

  usePauseOnScrollOut(heroSectionRef, pauseHeroVideo);
  usePauseOnScrollOut(testimonialSectionRef, pauseTestimonialVideos);

  useEffect(() => {
    const deadlineMs = Date.now() + COUNTDOWN_DURATION_SECONDS * 1000;
    const timer = window.setInterval(() => {
      const remaining = Math.max(0, Math.round((deadlineMs - Date.now()) / 1000));
      setSecondsLeft(remaining);
      if (remaining <= 0) {
        window.clearInterval(timer);
      }
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, "0");
  const seconds = String(secondsLeft % 60).padStart(2, "0");

  return (
    <main className="course-page">
      <section className="course-hero-section" ref={heroSectionRef}>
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
                  instanceId="hero"
                  videoId={content.hero.videoId}
                  startSeconds={content.hero.videoStartSeconds}
                  title="Stock Market Masterclass introduction video"
                  priority
                  registerPause={registerPause}
                  onPlayStarted={handlePlayStarted}
                />
              </div>
              <div className="course-hero-meta-strip">
                <div className="course-hero-meta-right">
                  <p className="course-date">{content.hero.scheduleLine}</p>
                  <p className="course-meta-format">{content.hero.formatLine}</p>
                </div>
                <Button asChild className="course-action course-hero-meta-cta" size="lg">
                  <a href="#hero-3">{content.highlights.ctaLabel}</a>
                </Button>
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

      <section className="course-section course-attendee-section" ref={testimonialSectionRef}>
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
                    instanceId={`testimonial-${index}`}
                    videoId={videoId}
                    title={`Webinar attendee review video ${index + 1}`}
                    registerPause={registerPause}
                    onPlayStarted={handlePlayStarted}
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

      <aside className="course-bottom-sticky" aria-label={content.hero.countdownLabel}>
        <div className="course-container course-bottom-sticky-inner">
          <div className="course-countdown">
            <p>{content.hero.countdownLabel}</p>
            <p aria-live="off" className="course-countdown-value">
              {hours} : {minutes} : {seconds}
            </p>
          </div>
          <Button asChild className="course-action course-bottom-sticky-cta" size="lg">
            <a href="#hero-3">{content.highlights.ctaLabel}</a>
          </Button>
        </div>
      </aside>
    </main>
  );
}

/** Lite facade that defers mounting the YouTube player until click and exposes pause control. */
function YouTubeEmbed({
  instanceId,
  videoId,
  startSeconds,
  title,
  priority = false,
  registerPause,
  onPlayStarted,
}: {
  instanceId: string;
  videoId: string;
  startSeconds?: number | undefined;
  title: string;
  priority?: boolean;
  registerPause: (id: string, pause: () => void) => () => void;
  onPlayStarted: (id: string) => void;
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [origin, setOrigin] = useState("");
  const [thumbVariant, setThumbVariant] = useState<"maxresdefault" | "hqdefault">(
    priority ? "maxresdefault" : "hqdefault",
  );
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const playerRef = useRef<YouTubePlayerInstance | null>(null);
  const pendingPauseRef = useRef(false);
  const iframeDomId = useId();

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  useEffect(() => {
    const unregister = registerPause(instanceId, () => {
      pendingPauseRef.current = true;
      playerRef.current?.pauseVideo?.();
      iframeRef.current?.contentWindow?.postMessage(
        JSON.stringify({ event: "command", func: "pauseVideo", args: [] }),
        "*",
      );
    });

    return unregister;
  }, [instanceId, registerPause]);

  useEffect(() => {
    if (!isPlaying || !iframeRef.current) {
      return;
    }

    let cancelled = false;
    const iframeElement = iframeRef.current;

    void loadYouTubeIframeApi()
      .then((YT) => {
        if (cancelled) {
          return;
        }
        const player = new YT.Player(iframeElement, {
          events: {
            onReady: (event) => {
              if (cancelled) {
                return;
              }
              if (pendingPauseRef.current) {
                pendingPauseRef.current = false;
                event.target.pauseVideo();
              }
            },
            onStateChange: (event) => {
              if (event.data === 1) {
                pendingPauseRef.current = false;
                onPlayStarted(instanceId);
              }
            },
          },
        });
        playerRef.current = player;
      })
      .catch(() => {
        // Fallback postMessage pause still works via enablejsapi=1 even if API script fails.
      });

    return () => {
      cancelled = true;
      playerRef.current?.destroy?.();
      playerRef.current = null;
    };
  }, [instanceId, isPlaying, onPlayStarted]);

  if (isPlaying) {
    const params = new URLSearchParams({
      enablejsapi: "1",
      autoplay: "1",
      rel: "0",
      playsinline: "1",
    });
    if (origin) {
      params.set("origin", origin);
    }
    if (startSeconds !== undefined && startSeconds > 0) {
      params.set("start", String(startSeconds));
    }

    return (
      <iframe
        id={iframeDomId}
        ref={iframeRef}
        src={`https://www.youtube.com/embed/${videoId}?${params.toString()}`}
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
      onClick={() => {
        pendingPauseRef.current = false;
        onPlayStarted(instanceId);
        setIsPlaying(true);
      }}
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
  message?: string | undefined;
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
