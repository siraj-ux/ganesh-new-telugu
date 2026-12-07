import { useEffect, useState } from "react";

/** Counts down from `durationSeconds` to zero and resets on load or bfcache restore. */
export function useCountdown(durationSeconds: number) {
  const [secondsLeft, setSecondsLeft] = useState(durationSeconds);

  useEffect(() => {
    let timer = 0;

    const startCountdown = () => {
      window.clearInterval(timer);
      const deadlineMs = Date.now() + durationSeconds * 1000;
      timer = window.setInterval(() => {
        const remaining = Math.max(0, Math.round((deadlineMs - Date.now()) / 1000));
        setSecondsLeft(remaining);
        if (remaining <= 0) {
          window.clearInterval(timer);
        }
      }, 1000);
    };

    const handlePageShow = (event: PageTransitionEvent) => {
      if (!event.persisted) return;
      setSecondsLeft(durationSeconds);
      startCountdown();
    };

    startCountdown();
    window.addEventListener("pageshow", handlePageShow);

    return () => {
      window.clearInterval(timer);
      window.removeEventListener("pageshow", handlePageShow);
    };
  }, [durationSeconds]);

  const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, "0");
  const seconds = String(secondsLeft % 60).padStart(2, "0");

  return { hours, minutes, seconds, secondsLeft };
}
