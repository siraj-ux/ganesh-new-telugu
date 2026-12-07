import {
  ArrowRight,
  BellRing,
  CheckCircle2,
  Clock,
  Gift,
  Loader2,
  MessageCircle,
} from "lucide-react";

export interface ThankYouCopy {
  step1Label: string;
  step2Label: string;
  title: string;
  subtitle: string;
  infoTitle: string;
  infoDetail: string;
  badgeSession: string;
  badgeFreebies: string;
  ctaLabel: string;
  loadingLabel: string;
  unavailableMessage: string;
  redirectCountdownPrefix: string;
  redirectOpeningLabel: string;
  fallbackHint: string;
}

interface ThankYouSectionProps {
  waLink: string;
  loading: boolean;
  secondsLeft: number;
  copy: ThankYouCopy;
}

export function ThankYouSection({ waLink, loading, secondsLeft, copy }: ThankYouSectionProps) {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center py-10 px-4 overflow-hidden"
      style={{
        background:
          "radial-gradient(60rem 28rem at 50% 0%, color-mix(in oklab, var(--course-gold) 12%, transparent), transparent 70%), var(--background)",
      }}
    >
      <div
        className="relative z-10 w-full max-w-xl rounded-3xl overflow-hidden shadow-2xl"
        style={{
          background: "var(--course-surface)",
          border: "1px solid color-mix(in oklab, var(--course-gold) 45%, var(--border))",
        }}
      >
        {/* Top Header */}
        <div
          className="px-6 py-8 text-center"
          style={{
            borderBottom: "1px solid var(--border)",
            background:
              "linear-gradient(135deg, color-mix(in oklab, var(--course-gold) 18%, var(--course-surface)), var(--course-surface))",
          }}
        >
          <div
            className="mx-auto w-14 h-14 rounded-2xl flex items-center justify-center"
            style={{
              background: "color-mix(in oklab, var(--course-gold) 18%, transparent)",
              border: "1px solid color-mix(in oklab, var(--course-gold) 55%, transparent)",
            }}
          >
            <CheckCircle2 className="w-8 h-8" style={{ color: "var(--course-gold)" }} />
          </div>

          <div
            className="mt-4 inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold"
            style={{
              background: "color-mix(in oklab, var(--course-gold) 14%, transparent)",
              border: "1px solid color-mix(in oklab, var(--course-gold) 40%, transparent)",
              color: "var(--course-gold)",
            }}
          >
            <span>✓ {copy.step1Label}</span>
            <span style={{ opacity: 0.5 }}>•</span>
            <span style={{ color: "var(--foreground)" }}>{copy.step2Label}</span>
          </div>

          <h1
            className="mt-3 text-2xl sm:text-3xl font-extrabold"
            style={{ color: "var(--course-gold)" }}
          >
            {copy.title}
          </h1>
          <p
            className="mt-1.5 text-sm max-w-md mx-auto"
            style={{ color: "var(--muted-foreground)" }}
          >
            {copy.subtitle}
          </p>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 text-center space-y-6">
          <div
            className="rounded-2xl p-5 space-y-3"
            style={{
              background: "var(--background)",
              border: "1px solid var(--border)",
            }}
          >
            <div
              className="mx-auto w-11 h-11 rounded-xl flex items-center justify-center"
              style={{ background: "color-mix(in oklab, #25D366 15%, transparent)" }}
            >
              <MessageCircle className="w-6 h-6" style={{ color: "#25D366" }} />
            </div>

            <p className="text-sm sm:text-base font-bold" style={{ color: "var(--foreground)" }}>
              {copy.infoTitle}
            </p>
            <p className="text-xs sm:text-sm" style={{ color: "var(--muted-foreground)" }}>
              {copy.infoDetail}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1 text-xs font-semibold">
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1"
                style={{
                  background: "var(--course-surface)",
                  border: "1px solid var(--border)",
                  color: "var(--foreground)",
                }}
              >
                <BellRing className="w-3.5 h-3.5" style={{ color: "var(--course-gold)" }} />
                {copy.badgeSession}
              </span>
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1"
                style={{
                  background: "var(--course-surface)",
                  border: "1px solid var(--border)",
                  color: "var(--foreground)",
                }}
              >
                <Gift className="w-3.5 h-3.5" style={{ color: "var(--course-gold)" }} />
                {copy.badgeFreebies}
              </span>
            </div>
          </div>

          {/* WhatsApp CTA */}
          <div>
            <a
              href={waLink || "#"}
              target="_blank"
              rel="noreferrer"
              aria-disabled={!waLink}
              className={`w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-4 text-base font-extrabold text-white shadow-lg transition-all active:scale-[0.99] ${
                !waLink ? "opacity-60 pointer-events-none" : "hover:-translate-y-0.5"
              }`}
              style={{ backgroundColor: "#00c614" }}
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  {copy.loadingLabel}
                </>
              ) : (
                <>
                  {copy.ctaLabel}
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </a>

            {!loading && !waLink ? (
              <p className="mt-4 text-xs font-semibold" style={{ color: "var(--course-red)" }}>
                {copy.unavailableMessage}
              </p>
            ) : (
              <div className="mt-4 space-y-2">
                {waLink ? (
                  <div
                    className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs sm:text-sm font-bold"
                    style={{
                      background: "color-mix(in oklab, var(--course-gold) 14%, transparent)",
                      color: "var(--course-gold)",
                    }}
                  >
                    <Clock className="w-4 h-4" />
                    <span>
                      {secondsLeft > 0
                        ? `${copy.redirectCountdownPrefix} ${secondsLeft} sec...`
                        : copy.redirectOpeningLabel}
                    </span>
                  </div>
                ) : null}
                <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>
                  {copy.fallbackHint}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
