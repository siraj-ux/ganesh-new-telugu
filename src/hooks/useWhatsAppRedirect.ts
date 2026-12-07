import { useEffect, useState } from "react";

// Counts down from `seconds` and then sends the visitor to the WhatsApp group.
// If the link arrives after the countdown ends, redirects as soon as it loads.
export function useWhatsAppRedirect(waLink: string, seconds = 10) {
  const [secondsLeft, setSecondsLeft] = useState(seconds);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = window.setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [secondsLeft]);

  useEffect(() => {
    if (secondsLeft <= 0 && waLink) window.location.href = waLink;
  }, [secondsLeft, waLink]);

  return secondsLeft;
}
