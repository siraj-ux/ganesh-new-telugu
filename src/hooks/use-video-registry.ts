import { useCallback, useEffect, useRef, type RefObject } from "react";

/** Triggers a callback when a previously visible section scrolls out of the viewport. */
export function usePauseOnScrollOut(ref: RefObject<HTMLElement | null>, onExit: () => void) {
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

/** Coordinates playback across multiple embedded YouTube players on the page. */
export function useVideoRegistry() {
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

  return {
    registerPause,
    handlePlayStarted,
    pauseHeroVideo,
    pauseTestimonialVideos,
  };
}
