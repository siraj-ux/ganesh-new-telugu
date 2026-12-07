import { useEffect, useId, useRef, useState } from "react";

import { loadYouTubeIframeApi, type YouTubePlayerInstance } from "@/utils/youtube";

interface YouTubeEmbedProps {
  instanceId: string;
  videoId: string;
  startSeconds?: number | undefined;
  title: string;
  priority?: boolean;
  registerPause: (id: string, pause: () => void) => () => void;
  onPlayStarted: (id: string) => void;
}

/** Lite facade that defers mounting the YouTube player until click and exposes pause control. */
export function YouTubeEmbed({
  instanceId,
  videoId,
  startSeconds,
  title,
  priority = false,
  registerPause,
  onPlayStarted,
}: YouTubeEmbedProps) {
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
