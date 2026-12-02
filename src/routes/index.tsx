import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import lessonHighlights from "@/assets/lesson-highlights.jpg";
import propertyBonus from "@/assets/bonus-property-renting.jpg";
import cibilBonus from "@/assets/bonus-cibil-score.jpg";
import statementBonus from "@/assets/bonus-financial-statement.jpg";
import worksheetsBonus from "@/assets/bonus-worksheets-mindmaps.jpg";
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

const bonusCards = [
  {
    image: propertyBonus,
    text: "Secrets of Buying Property vs Renting A Property: Worth: ₹2499/- Free",
  },
  {
    image: cibilBonus,
    text: "Myths & Facts Revealed About CIBIL Score: Worth: ₹2499/- Free",
  },
  {
    image: statementBonus,
    text: "Blueprint of Your Financial Statement Worth: ₹2499/- Free",
  },
  {
    image: worksheetsBonus,
    text: "Practice Worksheets along with Exclusive Mindmaps: Worth: ₹2502/- Free",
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

const freeBonusMessage = "రూ. 9999/- విలువైన ఉచిత బోనస్‌లను అన్‌లాక్ చేయడానికి ఇప్పుడే నమోదు చేసుకోండి";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Stock Market Webinar Telugu" },
      {
        name: "description",
        content: "మంచి స్టాక్‌లను ఎంచుకోవడం మరియు మరింత లాభoగా సంపాదించడం నేర్చుకోండి",
      },
      { property: "og:title", content: "Stock Market Webinar Telugu" },
      {
        property: "og:description",
        content: "మంచి స్టాక్‌లను ఎంచుకోవడం మరియు మరింత లాభoగా సంపాదించడం నేర్చుకోండి",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Noto+Sans+Telugu:wght@400;500;600;700;800&family=Roboto:wght@400;500;600;700;800&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [secondsLeft, setSecondsLeft] = useState(4 * 60 + 59);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((current) => Math.max(0, current - 1));
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const seconds = String(secondsLeft % 60).padStart(2, "0");

  return (
    <main className="course-page">
      <section className="course-hero-section">
        <div className="course-container course-hero">
          <header className="course-hero-header">
            <h1>మంచి స్టాక్‌లను ఎంచుకోవడం మరియు మరింత లాభoగా సంపాదించడం నేర్చుకోండి</h1>
            <p className="course-proof">
              విజయానికి రహస్యం:  88,400+ మంది మ సలహాలు ద్వార నేర్చుకుని సంతోషం గా ఉన్నారు
            </p>
          </header>

          <div className="course-hero-stage">
            <div className="course-hero-media">
              <div className="course-video course-hero-video">
                <iframe
                  src="https://www.youtube.com/embed/ew7WqEDmF7E?enablejsapi=1"
                  title="YouTube video player"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
              <div className="course-hero-meta-strip">
                <div className="course-countdown">
                  <p>OFFER WILL END IN</p>
                  <p aria-live="off" className="course-countdown-value">
                    {minutes} : {seconds}
                  </p>
                </div>
                <div className="course-hero-meta-right">
                  <p className="course-price-line">
                    Actual Price <del>Rs 2999</del> <span>Its Free For You,</span>
                  </p>
                  <p className="course-date">Date : 29th November (Sunday) | Time : 1:30 PM</p>
                </div>
              </div>
            </div>

            <aside className="course-registration" id="hero-3">
              <div className="course-registration-header">
                <p className="course-registration-intro">Join now to make your portfolio look green</p>
                <h2>Register Now</h2>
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
                  SIGN UP FREE NOW
                </Button>
              </form>
            </aside>
          </div>
        </div>
      </section>

      <section className="course-section course-light-section course-highlights-section">
        <div className="course-container course-highlights-split">
          <div className="course-highlights-rail">
            <h2 className="course-rail-heading">ఈ వెబ్‌నార్‌లో మీరు నేర్చుకునేది ఇక్కడ ఉంది</h2>
            <RegisterPrompt message={freeBonusMessage} align="start" />
          </div>
          <div className="course-highlights-frame">
            <img className="course-highlights-image" src={lessonHighlights} alt="" />
          </div>
        </div>
      </section>

      <section className="course-section course-bonus-section">
        <div className="course-container">
          <div className="course-split-header">
            <h2 className="course-section-heading course-accent-heading">
              రూ. 9999/- విలువైన బోనస్‌లను అన్‌లాక్ చేయడానికి ఈరోజే నమోదు చేసుకోండి
            </h2>
            <RegisterPrompt message={freeBonusMessage} align="end" />
          </div>
          <div className="course-bonus-grid">
            {bonusCards.map((bonus) => (
              <article className="course-bonus-item" key={bonus.text}>
                <div className="course-bonus-media">
                  <img src={bonus.image} alt="" />
                </div>
                <p>{bonus.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="course-section course-attendee-section">
        <div className="course-container">
          <div className="course-split-header">
            <h2 className="course-section-heading course-accent-heading">
              Here are some of the reviews of my
              <br />
              Webinar Attendees!
            </h2>
            <RegisterPrompt message={freeBonusMessage} align="end" />
          </div>
          <div className="course-proof-arena">
            <div className="course-video-grid">
              {attendeeVideos.map((videoId) => (
                <div className="course-video course-review-video" key={videoId}>
                  <iframe
                    src={`https://www.youtube.com/embed/${videoId}?enablejsapi=1`}
                    title="YouTube video player"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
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
              FFC వెబ్నార్ ఎలా పని చేస్తుంది?
            </h2>
            <p className="course-body-copy">
              విద్యార్థులకు, పని చేసే వారికి అత్యంత సౌకర్యవంతంగా ఉండేలా వెబ్‌నార్ రూపొందించబడింది లైవ్
              ఫైనాన్షియల్ ఫ్రీడమ్ ఛాలెంజ్ వర్క్‌షాప్ కోసం రిజిస్టర్ నౌ బటన్ &amp; రిజిస్టర్ ఇప్పుడేపై
              క్లిక్ చేయండి. FFC గ్రూప్‌లో చేరండి
            </p>
            <RegisterPrompt align="start" />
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
              ఈ FFC వర్క్‌షాప్ మీకు ఎలా సహాయపడుతుంది?
            </h2>
            <RegisterPrompt align="end" />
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
              <p className="course-mentor-label">Meet your Mentor</p>
              <h2>GANESH KOMMA</h2>
              <p className="course-mentor-role">
                Finance &amp; Stock Investment Coach | Amazon Bestselling Author
              </p>
              <p>
                With over 15+ years in finance and investment banking, I’ve helped more than 1.2 lakh
                professionals simplify stock investing, plan their retirement, and grow long-term
                wealth — confidently and strategically.
              </p>
              <p>
                I’m the author of two Amazon #1 bestselling books on financial planning and wealth
                creation, and now, I’m on a mission to help 10,00,000 working professionals become
                financially free — using smart investing frameworks and practical strategies.
              </p>
              <p>If you believe wealth is built with smart decisions (not luck), this is for you.</p>
              <p>Let’s start your journey towards financial freedom — together.</p>
              <p className="course-mentor-signoff">Learn, Grow &amp; Become Financially Free!</p>
            </div>
            <div className="course-mentor-pedestal">
              <img className="course-mentor-image" src={mentorPortrait} alt="" loading="lazy" />
            </div>
          </div>

          <div className="course-author-books">
            <div className="course-author-books-header">
              <h2 className="course-author-kicker">#No 1 Amazon Best Selling Author</h2>
              <p className="course-author-intro">
                నా నుండి విలువ పొందడానికి మీకు ఎలాంటి సమస్య ఉండదని నేను ఖచ్చితంగా అనుకుంటున్నాను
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
              <div className="course-guarantee-band">100% Satisfaction Guaranteed</div>
              <p className="course-offer-line">
                Available Now: <del>₹299/-</del> Now FREE
              </p>
            </div>
            <RegisterPrompt message={freeBonusMessage} align="end" />
          </div>
        </div>
      </section>

      <section className="course-section course-faq-section">
        <div className="course-container course-faq-split">
          <div className="course-faq-sidebar">
            <h2 className="course-section-heading course-accent-heading">
              ప్రశ్నలు ఉన్నాయా? మా వద్ద సమాధానాలు ఉన్నాయి
            </h2>
            <p className="course-body-copy">
              నేను అన్ని ప్రశ్నలకు సమాధానమివ్వడానికి నా వంతు ప్రయత్నం చేసాను. తదుపరి ప్రశ్నల కోసం,
              దయచేసి నాకు connect@ganeshkomma.comలో ఇమెయిల్ పంపండి నా అద్భుతమైన మద్దతు బృందం 6 గంటల్లో
              ప్రత్యుత్తరం ఇస్తుంది
            </p>
            <RegisterPrompt message={freeBonusMessage} align="start" />
          </div>
          <div className="course-faq-list">
            <details open>
              <summary>క్లాస్ ఎప్పుడు ప్రారంభమవుతుంది?</summary>
              <p>దయచేసి పేజీ యొక్క పైభాగానికి వెళ్లండి, అన్ని వివరాలు అక్కడ వ్రాయబడ్డాయి</p>
            </details>
            <details open>
              <summary>ఇది లైవ్ వర్క్‌షాప్ లేదా ముందే రికార్డ్ చేసిన వర్క్‌షాప్?</summary>
              <p>ఇది ప్రత్యక్ష సెషన్ అవుతుంది</p>
            </details>
            <details open>
              <summary>ఈ వర్క్‌షాప్ ప్రారంభకులకు ఉద్దేశించబడిందా?</summary>
              <p>
                ఈ వర్క్‌షాప్ ప్రారంభకులకు మరియు ఆర్థిక వ్యక్తులకు ఉద్దేశించబడింది. కంటెంట్‌కి నా
                విధానం చాలా భిన్నంగా ఉంటుంది మరియు మీకు ఫైనాన్స్ గురించి ముందస్తు జ్ఞానం లేకపోయినా
                మీరు కొత్తది నేర్చుకుంటారని నేను మీకు హామీ ఇస్తున్నాను.
              </p>
            </details>
            <details open>
              <summary>
                నాకు పూర్తి సమయం ఉద్యోగం ఉంది, నేను దానిని చేయగలనో లేదో ఖచ్చితంగా తెలియదు. మీరు
                రికార్డింగ్‌లను భాగస్వామ్యం చేస్తారా?
              </summary>
              <p>నేను ప్రత్యేకంగా &quot;మీరు&quot; అనే బిజీ మనిషి జీవితాన్ని దృష్టిలో ఉంచుకుని ఈ తరగతిని డిజైన్ చేసాను</p>
              <p className="course-faq-note">
                *దయచేసి, మాస్టర్‌క్లాస్ పని గంటల తర్వాత మొదలవుతుందని మరియు లైవ్ క్లాస్ రికార్డింగ్
                ఉండదని దయచేసి గమనించండి.
              </p>
            </details>
            <details open>
              <summary>నేను వీడియోలకు జీవితకాల ప్రాప్యతను పొందగలనా?</summary>
              <p>
                గుర్తుంచుకోండి, ఇది వర్క్‌షాప్, ఆన్‌లైన్ కోర్సు కాదు. కాబట్టి, లేదు, మీరు వీడియోలకు
                జీవితకాల ప్రాప్యతను పొందలేరు.
              </p>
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
            </div>
            <RegisterPrompt align="end" />
          </div>
          <div className="course-footer-bottom">
            <p className="course-copyright">© GKCS 2026. All Rights Reserved.</p>
            <nav className="course-footer-links">
              <a href="https://courses.ganeshkomma.com/privacy-policy/">Privacy Policy</a>
              <a href="https://courses.ganeshkomma.com/refund-policy/">Refund Policy</a>
              <a href="https://courses.ganeshkomma.com/terms-of-use/">Terms of Use</a>
              <a href="https://courses.ganeshkomma.com/earnings-disclaimer/">Earnings Disclaimer</a>
            </nav>
          </div>
        </div>
      </footer>
    </main>
  );
}

function RegisterPrompt({
  message,
  align = "center",
}: {
  message?: string;
  align?: "start" | "center" | "end";
}) {
  return (
    <div className={`course-register-prompt course-register-prompt--${align}`}>
      <Button asChild className="course-action" size="lg">
        <a href="#hero-3">Register Now For FREE</a>
      </Button>
      {message ? <p>{message}</p> : null}
    </div>
  );
}