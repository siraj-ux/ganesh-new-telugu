import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  GOOGLE_SHEET_URL,
  INTAKE_GA_URL,
  THANKYOU_ENGLISH_URL,
  THANKYOU_TELUGU_URL,
} from "@/config/funnel";
import { English } from "@/pages/English";
import { Index } from "@/pages/Index";
import { ThankYouEnglish } from "@/pages/ThankYouEnglish";
import { ThankYouTelugu } from "@/pages/ThankYouTelugu";

describe("GTM, Google Sheet, Pabbly, and Thank You integration", () => {
  const fetchMock = vi.fn();
  const originalLocation = window.location;

  function createMemoryStorage() {
    const store = new Map<string, string>();
    return {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => {
        store.set(key, String(value));
      },
      removeItem: (key: string) => {
        store.delete(key);
      },
      clear: () => {
        store.clear();
      },
    };
  }

  beforeEach(() => {
    window.dataLayer = [];
    vi.stubGlobal("sessionStorage", createMemoryStorage());
    vi.stubGlobal("localStorage", createMemoryStorage());
    fetchMock.mockReset();
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({ data: { wAGroupJoiningLink: "https://chat.whatsapp.com/testgroup" } }),
    });
    vi.stubGlobal("fetch", fetchMock);
    Object.defineProperty(window, "location", {
      configurable: true,
      value: {
        ...originalLocation,
        href: "https://example.com/?utm_source=google&utm_campaign=ffc",
        pathname: "/",
        search: "?utm_source=google&utm_campaign=ffc",
      },
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    Object.defineProperty(window, "location", {
      configurable: true,
      value: originalLocation,
    });
  });

  it("pushes GTM subscribe event when clicking a Register CTA", () => {
    render(<Index />);

    const cta = screen.getAllByRole("link", { name: /REGISTER NOW FOR FREE/i })[0];
    if (!cta) throw new Error("Register CTA not found");
    fireEvent.click(cta);

    expect(window.dataLayer).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          event: "subscribe",
          cta_location: "hero_meta",
          utm_source: "google",
        }),
      ]),
    );
  });

  it("sends lead to Pabbly, Google Sheet, fires GTM events, and redirects Telugu / to /ty", async () => {
    render(<Index />);

    fireEvent.change(screen.getByPlaceholderText("First Name"), {
      target: { value: "Ravi" },
    });
    fireEvent.change(screen.getByPlaceholderText("Email"), {
      target: { value: "ravi@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText("WhatsApp Number"), {
      target: { value: "9876543210" },
    });
    fireEvent.change(screen.getByPlaceholderText("City"), {
      target: { value: "Hyderabad" },
    });

    fireEvent.click(screen.getByRole("button", { name: /SIGN UP FOR FREE NOW/i }));

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledTimes(2);
    });

    expect(fetchMock).toHaveBeenCalledWith(
      INTAKE_GA_URL,
      expect.objectContaining({ method: "POST", mode: "no-cors" }),
    );
    expect(fetchMock).toHaveBeenCalledWith(
      GOOGLE_SHEET_URL,
      expect.objectContaining({ method: "POST", mode: "no-cors" }),
    );
    expect(window.dataLayer).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ event: "add_to_cart" }),
        expect.objectContaining({ event: "_form_submit", lead_email: "ravi@example.com" }),
      ]),
    );
    expect(window.location.href).toContain(`${THANKYOU_TELUGU_URL}?`);
    expect(window.location.href).toContain("first_name=Ravi");
    expect(window.location.href).toContain("utm_campaign=ffc");
  });

  it("redirects /english form submission to /ty-english", async () => {
    render(<English />);

    fireEvent.change(screen.getByPlaceholderText("First Name"), {
      target: { value: "Anita" },
    });
    fireEvent.change(screen.getByPlaceholderText("Email"), {
      target: { value: "anita@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText("WhatsApp Number"), {
      target: { value: "9123456789" },
    });
    fireEvent.change(screen.getByPlaceholderText("City"), {
      target: { value: "Bengaluru" },
    });

    fireEvent.click(screen.getByRole("button", { name: /SIGN UP FOR FREE NOW/i }));

    await waitFor(() => {
      expect(window.location.href).toContain(`${THANKYOU_ENGLISH_URL}?`);
    });
  });

  it("fires GTM purchase once and loads WhatsApp group link on ThankYouTelugu and ThankYouEnglish", async () => {
    Object.defineProperty(window, "location", {
      configurable: true,
      value: {
        ...originalLocation,
        href: "https://example.com/ty?payment_id=pay_123",
        pathname: "/ty",
        search: "?payment_id=pay_123",
      },
    });

    const { unmount } = render(<ThankYouTelugu />);

    await waitFor(() => {
      const link = screen.getByRole("link", { name: /Join WhatsApp Group/i });
      expect(link.getAttribute("href")).toBe("https://chat.whatsapp.com/testgroup");
    });

    expect(window.dataLayer).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          event: "purchase",
          transaction_id: "pay_123",
          items: expect.arrayContaining([expect.objectContaining({ item_id: "FFC Telugu GA" })]),
        }),
      ]),
    );

    unmount();

    Object.defineProperty(window, "location", {
      configurable: true,
      value: {
        ...originalLocation,
        href: "https://example.com/ty-english?payment_id=pay_456",
        pathname: "/ty-english",
        search: "?payment_id=pay_456",
      },
    });

    render(<ThankYouEnglish />);

    await waitFor(() => {
      expect(window.dataLayer).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            event: "purchase",
            transaction_id: "pay_456",
            items: expect.arrayContaining([expect.objectContaining({ item_id: "FFC English GA" })]),
          }),
        ]),
      );
    });
  });
});
