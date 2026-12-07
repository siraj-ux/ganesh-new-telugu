import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { English } from "@/pages/English";
import { Index } from "@/pages/Index";

type ObserverCallback = (entries: IntersectionObserverEntry[]) => void;

describe("YouTube video controls", () => {
  const observerRecords: Array<{ element: Element; callback: ObserverCallback }> = [];
  const originalIntersectionObserver = globalThis.IntersectionObserver;

  beforeEach(() => {
    observerRecords.length = 0;
    class MockIntersectionObserver {
      private callback: ObserverCallback;
      constructor(callback: ObserverCallback) {
        this.callback = callback;
      }
      observe(element: Element) {
        observerRecords.push({ element, callback: this.callback });
      }
      disconnect() {}
      unobserve() {}
      takeRecords() {
        return [];
      }
    }
    vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    if (originalIntersectionObserver) {
      globalThis.IntersectionObserver = originalIntersectionObserver;
    }
  });

  function renderEnglishPage() {
    return render(<English />);
  }

  function mockIframePostMessage(iframe: HTMLIFrameElement) {
    const postMessage = vi.fn();
    Object.defineProperty(iframe, "contentWindow", {
      configurable: true,
      value: { postMessage },
    });
    return postMessage;
  }

  function triggerIntersect(sectionClass: string, isIntersecting: boolean) {
    const record = observerRecords.find((item) => item.element.classList.contains(sectionClass));
    if (!record) {
      throw new Error(`No observer registered for ${sectionClass}`);
    }
    act(() => {
      record.callback([
        {
          target: record.element,
          isIntersecting,
        } as IntersectionObserverEntry,
      ]);
    });
  }

  it("uses the updated English hero video with start=4 and pauses videos on switch and scroll-out", () => {
    renderEnglishPage();

    const heroPlayBtn = screen.getByRole("button", {
      name: /Play Stock Market Masterclass introduction video/i,
    });
    const heroThumb = heroPlayBtn.querySelector("img");
    expect(heroThumb?.getAttribute("src")).toBe(
      "https://i.ytimg.com/vi/eNUfnbzLr7M/maxresdefault.jpg",
    );

    fireEvent.click(heroPlayBtn);
    const heroIframe = screen.getByTitle(
      "Stock Market Masterclass introduction video",
    ) as HTMLIFrameElement;
    expect(heroIframe.src).toContain("https://www.youtube.com/embed/eNUfnbzLr7M?");
    expect(heroIframe.src).toContain("start=4");
    expect(heroIframe.src).toContain("enablejsapi=1");

    const heroPostMessage = mockIframePostMessage(heroIframe);

    // Scrolling into and then out of the hero section pauses the hero video.
    triggerIntersect("course-hero-section", true);
    triggerIntersect("course-hero-section", false);
    expect(heroPostMessage).toHaveBeenCalledWith(
      JSON.stringify({ event: "command", func: "pauseVideo", args: [] }),
      "*",
    );

    heroPostMessage.mockClear();

    // Playing testimonial video 1 pauses hero video.
    const review1Btn = screen.getByRole("button", {
      name: /Play Webinar attendee review video 1/i,
    });
    fireEvent.click(review1Btn);
    expect(heroPostMessage).toHaveBeenCalledWith(
      JSON.stringify({ event: "command", func: "pauseVideo", args: [] }),
      "*",
    );

    const review1Iframe = screen.getByTitle("Webinar attendee review video 1") as HTMLIFrameElement;
    const review1PostMessage = mockIframePostMessage(review1Iframe);

    // Playing testimonial video 2 pauses testimonial video 1.
    const review2Btn = screen.getByRole("button", {
      name: /Play Webinar attendee review video 2/i,
    });
    fireEvent.click(review2Btn);
    expect(review1PostMessage).toHaveBeenCalledWith(
      JSON.stringify({ event: "command", func: "pauseVideo", args: [] }),
      "*",
    );

    const review2Iframe = screen.getByTitle("Webinar attendee review video 2") as HTMLIFrameElement;
    const review2PostMessage = mockIframePostMessage(review2Iframe);

    // Scrolling out of the testimonial section pauses active testimonial video.
    triggerIntersect("course-attendee-section", true);
    triggerIntersect("course-attendee-section", false);
    expect(review2PostMessage).toHaveBeenCalledWith(
      JSON.stringify({ event: "command", func: "pauseVideo", args: [] }),
      "*",
    );
  });

  it.each([
    ["telugu (/)", Index],
    ["english (/english)", English],
  ])(
    "places CTA in hero and runs 5-minute countdown + CTA in bottom sticky banner on %s",
    (_label, Component) => {
      vi.useFakeTimers();
      try {
        const { container } = render(<Component />);

        const heroSection = container.querySelector(".course-hero-section");
        expect(heroSection?.querySelector(".course-countdown")).toBeNull();

        const heroMetaCta = heroSection?.querySelector<HTMLAnchorElement>(".course-hero-meta-cta");
        expect(heroMetaCta).not.toBeNull();
        expect(heroMetaCta?.getAttribute("href")).toBe("#hero-3");

        const bottomSticky = container.querySelector(".course-bottom-sticky");
        expect(bottomSticky).not.toBeNull();

        const countdownValue = bottomSticky?.querySelector(".course-countdown-value");
        expect(countdownValue?.textContent?.trim()).toBe("00 : 05 : 00");

        act(() => {
          vi.advanceTimersByTime(1000);
        });
        expect(countdownValue?.textContent?.trim()).toBe("00 : 04 : 59");

        act(() => {
          vi.advanceTimersByTime(299 * 1000);
        });
        expect(countdownValue?.textContent?.trim()).toBe("00 : 00 : 00");

        act(() => {
          const event = new Event("pageshow") as PageTransitionEvent;
          Object.defineProperty(event, "persisted", { value: true });
          window.dispatchEvent(event);
        });
        expect(countdownValue?.textContent?.trim()).toBe("00 : 05 : 00");

        act(() => {
          vi.advanceTimersByTime(1000);
        });
        expect(countdownValue?.textContent?.trim()).toBe("00 : 04 : 59");

        const bottomCta = bottomSticky?.querySelector<HTMLAnchorElement>(
          ".course-bottom-sticky-cta",
        );
        expect(bottomCta).not.toBeNull();
        expect(bottomCta?.getAttribute("href")).toBe("#hero-3");
      } finally {
        vi.useRealTimers();
      }
    },
  );
});
