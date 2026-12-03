import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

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

const learningPoints = [
  "ఫండమెంటల్‌గా బలమైన కంపెనీలను ఎలా గుర్తించాలి?",
  "స్టాక్ కొనడానికి ముందు ఏ అంశాలను పరిశీలించాలి?",
  "కంపెనీ ఆర్థిక పనితీరును ఎలా అర్థం చేసుకోవాలి?",
  "స్టాక్స్ ఎంచుకునేటప్పుడు ఇన్వెస్టర్లు చేసే సాధారణ తప్పులు ఏమిటి?",
  "మీ ఇన్వెస్ట్‌మెంట్ పోర్ట్‌ఫోలియోను ఒక ప్రణాళికతో ఎలా నిర్మించుకోవాలి?",
];

const festiveFreebies = [
  {
    badge: "🎁 FREEBIE 01",
    title: "Blueprint of Your Financial Statement",
    description:
      "మీ ఆదాయం, ఖర్చులు, ఆస్తులు మరియు అప్పులను అర్థం చేసుకోవడానికి ఉపయోగపడే ఫైనాన్షియల్ బ్లూప్రింట్.",
  },
  {
    badge: "🎁 FREEBIE 02",
    title: "Practice Worksheets Along With Exclusive Mindmaps",
    description:
      "ఫైనాన్స్ మరియు ఇన్వెస్ట్‌మెంట్ కాన్సెప్ట్‌లను సులభంగా అర్థం చేసుకోవడానికి ప్రాక్టికల్ వర్క్‌షీట్స్ మరియు ప్రత్యేక మైండ్‌మ్యాప్స్.",
  },
  {
    badge: "🎁 FREEBIE 03",
    title: "Gamifying the Whole Experience of Money",
    description:
      "డబ్బు నిర్వహణ మరియు ఫైనాన్షియల్ ప్లానింగ్‌ను ఆసక్తికరంగా, సులభంగా నేర్చుకోవడానికి ప్రత్యేకమైన లెర్నింగ్ రిసోర్స్.",
  },
  {
    badge: "🎁 FREEBIE 04",
    title: "Identifying Strength in Stocks",
    description:
      "స్టాక్స్‌ను విశ్లేషించేటప్పుడు పరిశీలించాల్సిన ముఖ్యమైన ఫైనాన్షియల్ ఇండికేటర్స్ మరియు ఫండమెంటల్స్‌ను అర్థం చేసుకోండి.",
  },
  {
    badge: "🎁 FREEBIE 05",
    title: "Financial Freedom Challenge Workbook",
    description:
      "మీ ఆర్థిక లక్ష్యాలను అర్థం చేసుకోవడానికి, ఫైనాన్షియల్ ప్లానింగ్‌ను ఒక క్రమపద్ధతిలో ప్రారంభించడానికి ఉపయోగపడే ప్రాక్టికల్ వర్క్‌బుక్.",
  },
];

const workshopProcessSteps = [
  {
    step: "STEP 01",
    text: "Register for the free live masterclass.",
  },
  {
    step: "STEP 02",
    text: "Join our WhatsApp group for session updates and access to your festive freebies.",
  },
  {
    step: "STEP 03",
    text: "Attend the live masterclass with Ganesh Komma.",
  },
  {
    step: "STEP 04",
    text: "Continue your financial learning journey using the educational resources provided.",
  },
];

const attendeeVideos = [
  "lvwj4uiTD1E",
  "PBEcSJtt_gg",
  "L2YlJUvpXQQ",
  "8Z1fY36IkAg",
];

const attendeeReviews = [attendeeReview1, attendeeReview2, attendeeReview3, attendeeReview4];

const strategyImages = [strategy1, strategy2, strategy3];
const bookReviews = [bookReview1, bookReview2, bookReview3, bookReview4];

const freebiesBundleNote = "One Registration. One Live Masterclass. Five Exciting Freebies. All for FREE!";

function getRemainingSeconds() {
  return Math.max(0, Math.floor((REGISTRATION_DEADLINE_MS - Date.now()) / 1000));
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Stock Market Webinar Telugu" },
      {
        name: "description",
        content:
          "మంచి కంపెనీలను గుర్తించడం, స్టాక్స్‌ను విశ్లేషించడం మరియు అవగాహనతో పెట్టుబడి నిర్ణయాలు తీసుకోవడం నేర్చుకోండి.",
      },
      { property: "og:title", content: "Stock Market Webinar Telugu" },
      {
        property: "og:description",
        content:
          "మంచి కంపెనీలను గుర్తించడం, స్టాక్స్‌ను విశ్లేషించడం మరియు అవగాహనతో పెట్టుబడి నిర్ణయాలు తీసుకోవడం నేర్చుకోండి.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "preconnect", href: "https://i.ytimg.com" },
      { rel: "preconnect", href: "https://www.youtube-nocookie.com" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Noto+Sans+Telugu:wght@400;500;600;700;800&family=Roboto:wght@400;500;600;700;800&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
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
            <span className="course-hero-badge">December Special Offer 🎁</span>
            <span className="course-hero-subbadge">
              Free Live Stock Market Masterclass + 5 Special Festive Gifts
            </span>
          </div>
        </div>
        <div className="course-container course-hero">
          <header className="course-hero-header">
            <p className="course-audience-alert">
              🔺 Attention: Working Professionals, Retirees, Business Owners and Stock Market
              Enthusiasts! <span>(Not for Students)</span>
            </p>
            <h1>
              స్టాక్స్ కొనడం మాత్రమే కాదు...{" "}
              <span className="course-hero-highlight">
                ఏ స్టాక్స్‌లో ఎందుకు పెట్టుబడి పెట్టాలో తెలుసుకోండి!
              </span>
            </h1>
            <p className="course-hero-subtitle">
              Learn how to identify strong businesses, evaluate stocks and make more informed
              investment decisions.
            </p>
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
                  <p>ఉచిత రిజిస్ట్రేషన్ ముగియడానికి మిగిలిన సమయం</p>
                  <p aria-live="off" className="course-countdown-value">
                    {hours} : {minutes} : {seconds}
                  </p>
                </div>
                <div className="course-hero-meta-right">
                  <p className="course-date">
                    తేదీ: డిసెంబర్ 3, గురువారం | సమయం: సాయంత్రం 7:00 గంటలకు
                  </p>
                  <p className="course-meta-format">భాష: తెలుగు | లైవ్ ఆన్‌లైన్ మాస్టర్‌క్లాస్</p>
                </div>
              </div>
            </div>

            <aside className="course-registration" id="hero-3">
              <div className="course-registration-header">
                <p className="course-registration-intro">
                  I&apos;m Opening Free Registrations for a Few Hours Only!
                </p>
                <h2>Register Now</h2>
                <p className="course-registration-scarcity">
                  To keep the learning experience focused, each batch is limited to 50 participants.
                  Registrations are strictly on a first-come, first-served basis.
                </p>
                <p className="course-registration-fee">Registration Fee: FREE</p>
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
                  SIGN UP FOR FREE NOW
                </Button>
              </form>
              <p className="course-whatsapp-note">
                🎁 Join our WhatsApp group to claim your 5 festive freebies and receive masterclass
                updates.
              </p>
            </aside>
          </div>
        </div>
      </section>

      <section className="course-section course-light-section course-highlights-section">
        <div className="course-container course-highlights-split">
          <div className="course-highlights-rail">
            <h2 className="course-rail-heading">
              Here&apos;s What You&apos;ll Learn in This Masterclass
            </h2>
            <ul className="course-learn-list">
              {learningPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <RegisterPrompt label="REGISTER NOW FOR FREE" align="start" />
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
                What&apos;s December Without a Little Giveaway? 🎁
              </h2>
              <p className="course-section-subheading">
                5 Festive Freebies. Just for Our Masterclass Participants!
              </p>
              <p className="course-section-lead">
                I&apos;m making this December masterclass a little more special. Along with your live
                learning experience, I&apos;m giving away five educational resources to help you
                continue learning beyond the session.
              </p>
            </div>
            <RegisterPrompt
              label="REGISTER NOW & CLAIM YOUR FREEBIES"
              message={freebiesBundleNote}
              align="end"
            />
          </div>
          <div className="course-bonus-grid">
            {festiveFreebies.map((freebie) => (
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
                మా వెబ్నార్‌లో పాల్గొన్న వారి అనుభవాలు
              </h2>
              <p className="course-section-lead">
                మా మాస్టర్‌క్లాస్‌లో పాల్గొన్న వారు తమ లెర్నింగ్ అనుభవాల గురించి ఏమి చెబుతున్నారో చూడండి.
              </p>
            </div>
            <RegisterPrompt
              label="REGISTER NOW FOR FREE"
              message="ప్రతి బ్యాచ్‌కు కేవలం 50 మంది మాత్రమే. ముందుగా నమోదు చేసుకున్న వారికి ప్రాధాన్యం."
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
              How Does the FFC Masterclass Work?
            </h2>
            <ol className="course-process-steps">
              {workshopProcessSteps.map((item) => (
                <li key={item.step}>
                  <span className="course-step-tag">{item.step}</span>
                  <p>{item.text}</p>
                </li>
              ))}
            </ol>
            <RegisterPrompt label="REGISTER NOW FOR FREE" align="start" />
          </div>
          <div className="course-steps-frame">
            <img className="course-steps-image" src={workshopSteps} alt="" loading="lazy" />
          </div>
        </div>
      </section>

      <section className="course-section course-light-section course-strategy-section">
        <div className="course-container">
          <div className="course-split-header course-split-header-light">
            <h2 className="course-section-heading">
              How can this FFC workshop help you?
            </h2>
            <RegisterPrompt label="REGISTER NOW FOR FREE" align="end" />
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

      <div className="course-question-band">ఇంకా ఆలోచిస్తున్నారా?</div>

      <section className="course-section course-light-section course-author-section">
        <div className="course-container">
          <div className="course-mentor-layout">
            <div className="course-mentor-copy">
              <p className="course-mentor-label">Meet Your Mentor</p>
              <h2>GANESH KOMMA</h2>
              <p className="course-mentor-role">
                Finance &amp; Stock Investment Coach | Amazon Bestselling Author
              </p>
              <p>
                With over 15 years of experience in finance and investment banking, I&apos;ve helped
                more than 1.2 lakh individuals understand stock investing, financial planning and
                long-term investment strategies.
              </p>
              <p>
                I&apos;m the author of two Amazon #1 bestselling books on financial planning and
                wealth creation.
              </p>
              <p>
                My mission is to help 10,00,000 working professionals develop a better understanding
                of money, investing and financial planning through practical frameworks and
                structured learning.
              </p>
              <p>
                I believe informed financial decisions begin with the right knowledge, not luck.
              </p>
              <p>Let&apos;s make understanding the stock market simpler.</p>
              <p className="course-mentor-signoff">Learn. Analyse. Make Informed Decisions.</p>
            </div>
            <div className="course-mentor-pedestal">
              <img className="course-mentor-image" src={mentorPortrait} alt="" loading="lazy" />
            </div>
          </div>

          <div className="course-author-books">
            <div className="course-author-books-header">
              <h2 className="course-author-kicker">#No 1 Amazon Best Selling Author</h2>
              <p className="course-author-intro">
                I&apos;m sure you&apos;ll have no problem getting value from me.
              </p>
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
              <p className="course-offer-kicker">
                Live Learning. Practical Frameworks. Real-World Financial Concepts.
              </p>
              <div className="course-guarantee-band">
                Free Registrations Are Open for a Few Hours Only!
              </div>
              <p className="course-offer-line">
                I&apos;m keeping registrations open for a limited period for today&apos;s live
                masterclass. With only 50 participants per batch, registrations will close once the
                batch is full or the registration window ends.
              </p>
              <p className="course-offer-meta">
                Live Telugu Stock Market Masterclass · Registration: FREE · 🎁 Includes 5 Festive
                Freebies · 3rd December | Thursday | 7:00 PM IST
              </p>
            </div>
            <RegisterPrompt label="RESERVE YOUR FREE SEAT NOW" align="end" />
          </div>
        </div>
      </section>

      <section className="course-section course-faq-section">
        <div className="course-container course-faq-split">
          <div className="course-faq-sidebar">
            <h2 className="course-section-heading course-accent-heading">
              Have Questions? We Have Answers.
            </h2>
            <p className="course-body-copy">
              For additional questions, contact our support team at connect@ganeshkomma.com.
            </p>
            <RegisterPrompt label="REGISTER NOW FOR FREE" align="start" />
          </div>
          <div className="course-faq-list">
            <details open>
              <summary>When does the masterclass begin?</summary>
              <p>The masterclass begins on 3rd December, Thursday, at 7:00 PM IST.</p>
            </details>
            <details open>
              <summary>Is this a live workshop or a pre-recorded workshop?</summary>
              <p>This is a live online workshop.</p>
            </details>
            <details open>
              <summary>Is this workshop suitable for beginners?</summary>
              <p>
                Absolutely! This workshop is designed for beginners as well as individuals who already
                have an interest in finance and stock market investing.
              </p>
              <p className="course-faq-note">
                You don&apos;t need prior financial knowledge to attend.
              </p>
            </details>
            <details open>
              <summary>I have a full-time job. Will recordings be available?</summary>
              <p>This masterclass has been designed with busy working professionals in mind.</p>
              <p className="course-faq-note">
                The session is scheduled after regular working hours. Please note that recordings of
                the live session will not be available.
              </p>
            </details>
            <details open>
              <summary>Will I get lifetime access to the videos?</summary>
              <p>
                This is a live workshop, not a recorded online course. Lifetime access to session
                videos is not included.
              </p>
            </details>
            <details open>
              <summary>How do I receive my five festive freebies?</summary>
              <p>
                Register for the masterclass and join our WhatsApp group to receive instructions for
                accessing your complimentary learning resources.
              </p>
            </details>
            <details open>
              <summary>Is registration really free?</summary>
              <p>Yes. Registration for this live masterclass is completely free.</p>
            </details>
          </div>
        </div>
      </section>

      <footer className="course-footer">
        <div className="course-container">
          <div className="course-footer-top">
            <div className="course-footer-brand">
              <div className="course-footer-mark">FINANCIAL FREEDOM CHALLENGE</div>
              <div className="course-footer-mark course-footer-byline">BY GANESH KOMMA</div>
              <p className="course-footer-disclaimer">
                గమనిక: ఈ మాస్టర్‌క్లాస్ విద్యాపరమైన అవగాహన కోసం మాత్రమే రూపొందించబడింది. స్టాక్ మార్కెట్ పెట్టుబడులు
                మార్కెట్ రిస్క్‌కు లోబడి ఉంటాయి. పెట్టుబడులపై రాబడికి ఎటువంటి హామీ లేదు.
              </p>
            </div>
            <RegisterPrompt label="REGISTER NOW FOR FREE" align="end" />
          </div>
          <div className="course-footer-bottom">
            <p className="course-copyright">© GKCS 2026. All Rights Reserved.</p>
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
