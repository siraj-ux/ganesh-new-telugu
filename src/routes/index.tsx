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
    text: "ఉచిత లైవ్ మాస్టర్‌క్లాస్ కోసం నమోదు చేసుకోండి.",
  },
  {
    step: "STEP 02",
    text: "మాస్టర్‌క్లాస్ అప్‌డేట్స్ మరియు ఫెస్టివ్ గిఫ్ట్స్ పొందడానికి మా WhatsApp గ్రూప్‌లో చేరండి.",
  },
  {
    step: "STEP 03",
    text: "గణేష్ కొమ్మాతో లైవ్ మాస్టర్‌క్లాస్‌లో పాల్గొని స్టాక్ మార్కెట్ మరియు ఫైనాన్షియల్ కాన్సెప్ట్‌లను నేర్చుకోండి.",
  },
  {
    step: "STEP 04",
    text: "మీకు అందించిన ప్రత్యేక లెర్నింగ్ రిసోర్సెస్‌తో మీ ఫైనాన్షియల్ లెర్నింగ్‌ను కొనసాగించండి.",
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

const freebiesBundleNote = "ఒక్క రిజిస్ట్రేషన్. ఒక లైవ్ మాస్టర్‌క్లాస్. 5 ప్రత్యేక గిఫ్ట్స్. అన్నీ పూర్తిగా ఉచితం!";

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
        <div className="course-container course-hero">
          <header className="course-hero-header">
            <div className="course-hero-eyebrow-row">
              <span className="course-hero-badge">డిసెంబర్ స్పెషల్ ఆఫర్ 🎁</span>
              <span className="course-hero-subbadge">
                ఉచిత లైవ్ స్టాక్ మార్కెట్ మాస్టర్‌క్లాస్ + 5 ప్రత్యేక ఫెస్టివ్ గిఫ్ట్స్
              </span>
            </div>
            <p className="course-audience-alert">
              🔺 ఉద్యోగులు, రిటైర్డ్ ఉద్యోగులు, వ్యాపారవేత్తలు మరియు స్టాక్ మార్కెట్‌పై ఆసక్తి ఉన్న వారికి ప్రత్యేక
              అవకాశం! <span>(విద్యార్థులకు కాదు)</span>
            </p>
            <h1>
              స్టాక్స్ కొనడం మాత్రమే కాదు... ఏ స్టాక్స్‌లో ఎందుకు పెట్టుబడి పెట్టాలో తెలుసుకోండి!
            </h1>
            <p className="course-hero-subtitle">
              మంచి కంపెనీలను గుర్తించడం, స్టాక్స్‌ను విశ్లేషించడం మరియు అవగాహనతో పెట్టుబడి నిర్ణయాలు తీసుకోవడం
              నేర్చుకోండి.
            </p>
            <p className="course-proof">
              ఇప్పటికే 88,400+ మంది మా ఫైనాన్షియల్ లెర్నింగ్ కమ్యూనిటీలో భాగమయ్యారు.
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
                  కొన్ని గంటలు మాత్రమే ఉచిత రిజిస్ట్రేషన్లు అందుబాటులో ఉంటాయి!
                </p>
                <h2>ఇప్పుడే ఉచితంగా నమోదు చేసుకోండి</h2>
                <p className="course-registration-scarcity">
                  ప్రతి బ్యాచ్‌కు కేవలం 50 మందికి మాత్రమే అవకాశం. ముందుగా నమోదు చేసుకున్న వారికి ప్రాధాన్యం
                  ఇవ్వబడుతుంది.
                </p>
                <p className="course-registration-fee">రిజిస్ట్రేషన్ ఫీజు: పూర్తిగా ఉచితం</p>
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
                  ఇప్పుడే ఉచితంగా నమోదు చేసుకోండి
                </Button>
              </form>
              <p className="course-whatsapp-note">
                🎁 మా WhatsApp గ్రూప్‌లో చేరి 5 ప్రత్యేక ఫెస్టివ్ గిఫ్ట్స్ మరియు మాస్టర్‌క్లాస్ అప్‌డేట్స్
                పొందండి.
              </p>
            </aside>
          </div>
        </div>
      </section>

      <section className="course-section course-light-section course-highlights-section">
        <div className="course-container course-highlights-split">
          <div className="course-highlights-rail">
            <h2 className="course-rail-heading">ఈ మాస్టర్‌క్లాస్‌లో మీరు ఏమి నేర్చుకుంటారు?</h2>
            <ul className="course-learn-list">
              {learningPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <RegisterPrompt label="ఇప్పుడే ఉచితంగా నమోదు చేసుకోండి" align="start" />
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
                డిసెంబర్‌లో గిఫ్ట్స్ లేకపోతే ఎలా? 🎁
              </h2>
              <p className="course-section-subheading">
                ఈ మాస్టర్‌క్లాస్‌లో పాల్గొనే వారి కోసం 5 ప్రత్యేక ఫెస్టివ్ గిఫ్ట్స్!
              </p>
              <p className="course-section-lead">
                ఈ డిసెంబర్ మాస్టర్‌క్లాస్‌ను మరింత ప్రత్యేకంగా చేయడానికి, లైవ్ సెషన్‌తో పాటు మీ ఫైనాన్షియల్
                లెర్నింగ్‌ను కొనసాగించడానికి ఉపయోగపడే 5 ప్రత్యేక గిఫ్ట్స్‌ను అందిస్తున్నాను.
              </p>
            </div>
            <RegisterPrompt
              label="ఇప్పుడే నమోదు చేసుకుని మీ ఫెస్టివ్ గిఫ్ట్స్ పొందండి"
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
              label="ఇప్పుడే ఉచితంగా నమోదు చేసుకోండి"
              message="ప్రతి బ్యాచ్‌కు కేవలం 50 మంది మాత్రమే. ముందుగా నమోదు చేసుకున్న వారికి ప్రాధాన్యం."
              align="end"
            />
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
              FFC మాస్టర్‌క్లాస్ ఎలా పనిచేస్తుంది?
            </h2>
            <ol className="course-process-steps">
              {workshopProcessSteps.map((item) => (
                <li key={item.step}>
                  <span className="course-step-tag">{item.step}</span>
                  <p>{item.text}</p>
                </li>
              ))}
            </ol>
            <RegisterPrompt label="ఇప్పుడే ఉచితంగా నమోదు చేసుకోండి" align="start" />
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
            <RegisterPrompt label="ఇప్పుడే ఉచితంగా నమోదు చేసుకోండి" align="end" />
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
              <p className="course-mentor-label">మీ మెంటర్‌ను పరిచయం చేసుకోండి</p>
              <h2>GANESH KOMMA</h2>
              <p className="course-mentor-role">
                Finance &amp; Stock Investment Coach | Amazon Bestselling Author
              </p>
              <p>
                ఫైనాన్స్ మరియు ఇన్వెస్ట్‌మెంట్ బ్యాంకింగ్ రంగంలో 15 సంవత్సరాలకు పైగా అనుభవంతో, ఇప్పటివరకు 1.2
                లక్షలకు పైగా మందికి స్టాక్ మార్కెట్, రిటైర్మెంట్ ప్లానింగ్ మరియు దీర్ఘకాలిక పెట్టుబడి వ్యూహాలను అర్థం
                చేసుకోవడంలో సహాయం చేశాను.
              </p>
              <p>
                ఫైనాన్షియల్ ప్లానింగ్ మరియు వెల్త్ క్రియేషన్‌పై Amazonలో #1 బెస్ట్‌సెల్లర్స్‌గా నిలిచిన రెండు
                పుస్తకాలను రచించాను.
              </p>
              <p>
                ప్రాక్టికల్ ఫ్రేమ్‌వర్క్స్ మరియు సరళమైన లెర్నింగ్ విధానాల ద్వారా 10,00,000 మంది ఉద్యోగులకు డబ్బు
                నిర్వహణ, పెట్టుబడులు మరియు ఫైనాన్షియల్ ప్లానింగ్‌పై అవగాహన కల్పించడమే నా లక్ష్యం.
              </p>
              <p>మంచి ఆర్థిక నిర్ణయాలకు అదృష్టం కంటే సరైన అవగాహన ముఖ్యం అని నేను నమ్ముతాను.</p>
              <p>స్టాక్ మార్కెట్‌ను సులభంగా అర్థం చేసుకునే ప్రయాణాన్ని కలిసి ప్రారంభిద్దాం.</p>
              <p className="course-mentor-signoff">
                నేర్చుకోండి. విశ్లేషించండి. అవగాహనతో నిర్ణయాలు తీసుకోండి.
              </p>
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
              <p className="course-offer-kicker">
                Live Learning. Practical Frameworks. Real-World Financial Concepts.
              </p>
              <div className="course-guarantee-band">
                ఈరోజు మాస్టర్‌క్లాస్ కోసం ఉచిత రిజిస్ట్రేషన్లు కొన్ని గంటలు మాత్రమే!
              </div>
              <p className="course-offer-line">
                ప్రతి బ్యాచ్‌కు కేవలం 50 మందికి మాత్రమే అవకాశం కల్పిస్తున్నాము. బ్యాచ్ పూర్తయిన వెంటనే లేదా
                రిజిస్ట్రేషన్ సమయం ముగిసిన వెంటనే రిజిస్ట్రేషన్లు నిలిపివేయబడతాయి.
              </p>
              <p className="course-offer-meta">
                లైవ్ తెలుగు స్టాక్ మార్కెట్ మాస్టర్‌క్లాస్ · రిజిస్ట్రేషన్: పూర్తిగా ఉచితం · 🎁 5 ప్రత్యేక ఫెస్టివ్
                గిఫ్ట్స్ · డిసెంబర్ 3 | గురువారం | సాయంత్రం 7:00 గంటలకు
              </p>
            </div>
            <RegisterPrompt label="ఇప్పుడే మీ ఉచిత సీటును రిజర్వ్ చేసుకోండి" align="end" />
          </div>
        </div>
      </section>

      <section className="course-section course-faq-section">
        <div className="course-container course-faq-split">
          <div className="course-faq-sidebar">
            <h2 className="course-section-heading course-accent-heading">
              ప్రశ్నలు ఉన్నాయా? మా వద్ద సమాధానాలు ఉన్నాయి!
            </h2>
            <p className="course-body-copy">
              మరిన్ని ప్రశ్నల కోసం మా సపోర్ట్ టీమ్‌ను సంప్రదించండి. connect@ganeshkomma.com
            </p>
            <RegisterPrompt label="ఇప్పుడే ఉచితంగా నమోదు చేసుకోండి" align="start" />
          </div>
          <div className="course-faq-list">
            <details open>
              <summary>మాస్టర్‌క్లాస్ ఎప్పుడు ప్రారంభమవుతుంది?</summary>
              <p>డిసెంబర్ 3, గురువారం సాయంత్రం 7:00 గంటలకు లైవ్ మాస్టర్‌క్లాస్ ప్రారంభమవుతుంది.</p>
            </details>
            <details open>
              <summary>ఇది లైవ్ వర్క్‌షాప్ లేదా ముందే రికార్డ్ చేసిన వర్క్‌షాప్?</summary>
              <p>ఇది పూర్తిగా లైవ్ ఆన్‌లైన్ వర్క్‌షాప్.</p>
            </details>
            <details open>
              <summary>ఈ వర్క్‌షాప్ ప్రారంభకులకు ఉపయోగపడుతుందా?</summary>
              <p>
                అవును! స్టాక్ మార్కెట్ గురించి తెలుసుకోవాలనుకునే ప్రారంభకులకు, అలాగే ఇప్పటికే ఫైనాన్స్ మరియు
                ఇన్వెస్ట్‌మెంట్స్‌పై ఆసక్తి ఉన్నవారికి ఈ వర్క్‌షాప్ రూపొందించబడింది.
              </p>
              <p className="course-faq-note">మీకు ఫైనాన్స్ గురించి ముందస్తు పరిజ్ఞానం అవసరం లేదు.</p>
            </details>
            <details open>
              <summary>నాకు పూర్తి సమయం ఉద్యోగం ఉంది. రికార్డింగ్స్ అందుబాటులో ఉంటాయా?</summary>
              <p>ఉద్యోగుల బిజీ జీవితాన్ని దృష్టిలో ఉంచుకుని ఈ మాస్టర్‌క్లాస్‌ను ప్రత్యేకంగా రూపొందించాను.</p>
              <p className="course-faq-note">
                పని గంటలు ముగిసిన తర్వాత మాస్టర్‌క్లాస్ ప్రారంభమవుతుంది. అయితే, లైవ్ సెషన్ రికార్డింగ్స్
                అందుబాటులో ఉండవు.
              </p>
            </details>
            <details open>
              <summary>వీడియోలకు జీవితకాల యాక్సెస్ ఉంటుందా?</summary>
              <p>లేదు. ఇది లైవ్ వర్క్‌షాప్ మాత్రమే. రికార్డ్ చేసిన ఆన్‌లైన్ కోర్సు కాదు.</p>
            </details>
            <details open>
              <summary>5 ఫెస్టివ్ గిఫ్ట్స్‌ను ఎలా పొందాలి?</summary>
              <p>
                మాస్టర్‌క్లాస్ కోసం నమోదు చేసుకుని మా WhatsApp గ్రూప్‌లో చేరండి. మీ గిఫ్ట్స్‌ను పొందడానికి
                అవసరమైన వివరాలు గ్రూప్‌లో అందించబడతాయి.
              </p>
            </details>
            <details open>
              <summary>రిజిస్ట్రేషన్ నిజంగానే ఉచితమా?</summary>
              <p>అవును! ఈ లైవ్ మాస్టర్‌క్లాస్‌కు నమోదు చేసుకోవడానికి ఎటువంటి రిజిస్ట్రేషన్ ఫీజు లేదు.</p>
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
            <RegisterPrompt label="ఇప్పుడే ఉచితంగా నమోదు చేసుకోండి" align="end" />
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

function RegisterPrompt({
  label = "ఇప్పుడే ఉచితంగా నమోదు చేసుకోండి",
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
