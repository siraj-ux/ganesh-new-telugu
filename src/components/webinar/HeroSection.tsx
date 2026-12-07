import { useEffect, useMemo, useState, type FormEvent, type RefObject } from "react";

import { AddToCartButton } from "@/components/AddToCartButton";
import { SubscribeButton } from "@/components/SubscribeButton";
import { YouTubeEmbed } from "@/components/webinar/YouTubeEmbed";
import type { CourseLandingContent } from "@/config/course";
import {
  INTAKE_GA_URL,
  PAGE_CODE_GA,
  THANKYOU_ENGLISH_URL,
  THANKYOU_TELUGU_URL,
} from "@/config/funnel";
import { useGoogleSheet } from "@/hooks/useGoogleSheet";
import { shouldSendLead } from "@/lib/leadGuard";
import { getUTMParams, trackFormError, trackFormSubmit } from "@/utils/gtm";
import { GA_PRODUCT, TELUGU_GA_PRODUCT } from "@/utils/product-info";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface HeroSectionProps {
  sectionRef: RefObject<HTMLElement | null>;
  content: CourseLandingContent;
  registerPause: (id: string, pause: () => void) => () => void;
  onPlayStarted: (id: string) => void;
}

export function HeroSection({
  sectionRef,
  content,
  registerPause,
  onPlayStarted,
}: HeroSectionProps) {
  const { sendToGoogleSheet } = useGoogleSheet();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [form, setForm] = useState({
    first_name: "",
    email: "",
    whatsapp_number: "",
    city: "",
  });

  useEffect(() => {
    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) setIsSubmitting(false);
    };
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  const pageName = content.tracking?.pageName || PAGE_CODE_GA;
  const isEnglish = content.tracking?.productKey === "english";
  const product = isEnglish ? GA_PRODUCT : TELUGU_GA_PRODUCT;
  const thankYouUrl = isEnglish ? THANKYOU_ENGLISH_URL : THANKYOU_TELUGU_URL;

  const validationError = useMemo(() => {
    if (form.first_name.trim().length < 2) return "Please enter your first name.";
    if (!EMAIL_RE.test(form.email.trim())) return "Please enter a valid email address.";
    const digits = form.whatsapp_number.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 13) {
      return "Please enter a valid 10-digit WhatsApp number.";
    }
    if (form.city.trim().length < 2) return "Please enter your city.";
    return "";
  }, [form]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isSubmitting) return;

    if (validationError) {
      setErrorMessage(validationError);
      trackFormError({ formName: pageName, errorMessage: validationError });
      return;
    }

    setErrorMessage("");
    setIsSubmitting(true);

    const track = getUTMParams();
    const utmSource = track.utm_source && track.utm_source !== "direct" ? track.utm_source : "ga";
    const weburl = window.location.href;
    const cleanPhone = form.whatsapp_number.replace(/\D/g, "");

    trackFormSubmit({
      formName: pageName,
      formData: {
        name: form.first_name.trim(),
        email: form.email.trim(),
        phone: cleanPhone,
        city: form.city.trim(),
      },
    });

    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      window.gtag("event", "conversion", {
        send_to: "AW-123456789/AbCdEfGhIjKlMnOpQrS",
        value: 0.0,
        currency: "INR",
      });
    }

    const pabblyPayload: Record<string, string> = {
      name: form.first_name.trim(),
      first_name: form.first_name.trim(),
      email: form.email.trim(),
      phone: cleanPhone,
      whatsapp_number: cleanPhone,
      city: form.city.trim(),
      utm_source: utmSource,
      utm_medium: track.utm_medium,
      utm_campaign: track.utm_campaign,
      utm_term: track.utm_term,
      utm_content: track.utm_content,
      gclid: track.gclid,
      fbclid: track.fbclid,
      page_name: pageName,
      weburl,
    };

    const sheetPayload = {
      name: form.first_name.trim(),
      email: form.email.trim(),
      phone: cleanPhone,
      city: form.city.trim(),
      profession: "",
      objective: "",
      utm_source: utmSource,
      page_url: weburl,
      workshop_name: pageName,
      utm_medium: track.utm_medium,
      utm_campaign: track.utm_campaign,
      utm_term: track.utm_term,
      utm_content: track.utm_content,
      gclid: track.gclid,
      fbclid: track.fbclid,
    };

    try {
      await Promise.all([
        shouldSendLead(form.email, cleanPhone)
          ? fetch(INTAKE_GA_URL, {
              method: "POST",
              mode: "no-cors",
              headers: { "Content-Type": "application/x-www-form-urlencoded" },
              body: new URLSearchParams(pabblyPayload),
            })
          : Promise.resolve(),
        sendToGoogleSheet(sheetPayload),
      ]);
    } catch (err) {
      console.error("Submission error:", err);
    }

    const params = new URLSearchParams(pabblyPayload).toString();
    window.location.href = `${thankYouUrl}?${params}`;
  }

  return (
    <section className="course-hero-section" ref={sectionRef}>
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
                onPlayStarted={onPlayStarted}
              />
            </div>
            <div className="course-hero-meta-strip">
              <div className="course-hero-meta-right">
                <p className="course-date">{content.hero.scheduleLine}</p>
                <p className="course-meta-format">{content.hero.formatLine}</p>
              </div>
              <SubscribeButton
                className="course-action course-hero-meta-cta"
                ctaLocation="hero_meta"
                href="#hero-3"
                label={content.highlights.ctaLabel}
              />
            </div>
          </div>

          <aside className="course-registration" id="hero-3">
            <div className="course-registration-header">
              <p className="course-registration-intro">{content.hero.registrationIntro}</p>
              <h2>{content.hero.registrationHeading}</h2>
              <p className="course-registration-scarcity">{content.hero.registrationScarcity}</p>
              <p className="course-registration-fee">{content.hero.registrationFee}</p>
            </div>
            <form action={thankYouUrl} method="get" onSubmit={handleSubmit}>
              <div className="course-form-grid">
                <label className="course-field">
                  <span>First Name</span>
                  <input
                    name="first_name"
                    placeholder="First Name"
                    required
                    value={form.first_name}
                    onChange={(e) => setForm((prev) => ({ ...prev, first_name: e.target.value }))}
                  />
                </label>
                <label className="course-field">
                  <span>Email</span>
                  <input
                    name="email"
                    type="email"
                    placeholder="Email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                  />
                </label>
                <label className="course-field">
                  <span>WhatsApp Number</span>
                  <input
                    name="whatsapp_number"
                    inputMode="tel"
                    placeholder="WhatsApp Number"
                    required
                    value={form.whatsapp_number}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        whatsapp_number: e.target.value.replace(/\D/g, ""),
                      }))
                    }
                  />
                </label>
                <label className="course-field">
                  <span>City</span>
                  <input
                    name="city"
                    placeholder="City"
                    required
                    value={form.city}
                    onChange={(e) => setForm((prev) => ({ ...prev, city: e.target.value }))}
                  />
                </label>
              </div>
              {errorMessage ? (
                <p
                  role="alert"
                  style={{ color: "var(--course-red)", fontSize: "0.85rem", margin: 0 }}
                >
                  {errorMessage}
                </p>
              ) : null}
              <AddToCartButton
                className="course-action course-form-submit"
                disabled={isSubmitting}
                label={isSubmitting ? "Processing..." : content.hero.submitLabel}
                product={product}
                type="submit"
              />
            </form>
            <p className="course-whatsapp-note">{content.hero.whatsappNote}</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
