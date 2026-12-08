import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  DATE_SERVICE_URL,
  ENGLISH_PABBLY_URL,
  GOOGLE_SHEET_URL,
  PAGE_CODE_EN_FB,
  PAGE_CODE_EN_GA,
  PAGE_CODE_FB,
  PAGE_CODE_GA,
  PAGE_CODE_TEL_FB,
  PAGE_CODE_TEL_GA,
  TELUGU_PABBLY_URL,
  THANKYOU_ENGLISH_FB_URL,
  THANKYOU_ENGLISH_GA_URL,
  THANKYOU_TELUGU_FB_URL,
  THANKYOU_TELUGU_GA_URL,
} from "@/config/funnel";
import { EnglishFb } from "@/pages/EnglishFb";
import { EnglishGa } from "@/pages/EnglishGa";
import { TeluguFb } from "@/pages/TeluguFb";
import { TeluguGa } from "@/pages/TeluguGa";
import { ThankYouEnglishFb } from "@/pages/ThankYouEnglishFb";
import { ThankYouEnglishGa } from "@/pages/ThankYouEnglishGa";
import { ThankYouTeluguFb } from "@/pages/ThankYouTeluguFb";
import { ThankYouTeluguGa } from "@/pages/ThankYouTeluguGa";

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

  function fillAndSubmitLeadForm(name: string, email: string, phone: string, city: string) {
    fireEvent.change(screen.getByPlaceholderText("First Name"), { target: { value: name } });
    fireEvent.change(screen.getByPlaceholderText("Email"), { target: { value: email } });
    fireEvent.change(screen.getByPlaceholderText("WhatsApp Number"), { target: { value: phone } });
    fireEvent.change(screen.getByPlaceholderText("City"), { target: { value: city } });
    fireEvent.click(screen.getByRole("button", { name: /SIGN UP FOR FREE NOW/i }));
  }

  function getParsedJsonBody(url: string) {
    const match = fetchMock.mock.calls.find(([calledUrl]) => calledUrl === url);
    expect(match).toBeDefined();
    return JSON.parse(String(match?.[1]?.body)) as Record<string, string>;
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
    render(<TeluguGa />);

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

  it("sends lead JSON to Pabbly, Google Sheet, fires GTM events, and redirects TeluguGa to /ty-tel-ga", async () => {
    render(<TeluguGa />);
    fillAndSubmitLeadForm("Ravi", "ravi@example.com", "9876543210", "Hyderabad");

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledTimes(2);
    });

    expect(fetchMock).toHaveBeenCalledWith(
      TELUGU_PABBLY_URL,
      expect.objectContaining({
        method: "POST",
        mode: "cors",
        headers: { "Content-Type": "application/json" },
      }),
    );
    const pabblyJson = getParsedJsonBody(TELUGU_PABBLY_URL);
    expect(pabblyJson).toMatchObject({
      page_code: PAGE_CODE_TEL_GA,
      language: "Telugu",
      source: "GA",
      name: "Ravi",
      email: "ravi@example.com",
      phone: "919876543210",
      city: "Hyderabad",
      utm_source: "google",
      utm_campaign: "ffc",
      page_url: "https://example.com/?utm_source=google&utm_campaign=ffc",
    });
    expect(pabblyJson["received_at"]).toMatch(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/);

    expect(fetchMock).toHaveBeenCalledWith(
      GOOGLE_SHEET_URL,
      expect.objectContaining({ method: "POST", mode: "no-cors" }),
    );
    const sheetJson = getParsedJsonBody(GOOGLE_SHEET_URL);
    expect(sheetJson).toMatchObject({
      name: "Ravi",
      email: "ravi@example.com",
      phone: "9876543210",
      city: "Hyderabad",
      workshop_name: PAGE_CODE_GA,
    });

    expect(window.dataLayer).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          event: "add_to_cart",
          items: expect.arrayContaining([expect.objectContaining({ item_id: "FFC Telugu GA" })]),
        }),
        expect.objectContaining({
          event: "_form_submit",
          form_name: PAGE_CODE_GA,
          lead_email: "ravi@example.com",
        }),
      ]),
    );
    expect(window.location.href).toContain(`${THANKYOU_TELUGU_GA_URL}?`);
    expect(window.location.href).toContain("first_name=Ravi");
    expect(window.location.href).toContain("utm_campaign=ffc");
  });

  it("sends lead JSON to Pabbly, Google Sheet, fires FB GTM events, and redirects TeluguFb to /ty-tel-fb", async () => {
    Object.defineProperty(window, "location", {
      configurable: true,
      value: {
        ...originalLocation,
        href: "https://example.com/tel-fb",
        pathname: "/tel-fb",
        search: "",
      },
    });

    render(<TeluguFb />);
    fillAndSubmitLeadForm("Kiran", "kiran@example.com", "9876501234", "Vijayawada");

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledTimes(2);
    });

    const pabblyJson = getParsedJsonBody(TELUGU_PABBLY_URL);
    expect(pabblyJson).toMatchObject({
      page_code: PAGE_CODE_TEL_FB,
      language: "Telugu",
      source: "FB",
      phone: "919876501234",
      utm_source: "fb",
      page_url: "https://example.com/tel-fb",
    });

    expect(fetchMock).toHaveBeenCalledWith(
      GOOGLE_SHEET_URL,
      expect.objectContaining({ method: "POST", mode: "no-cors" }),
    );
    expect(window.dataLayer).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          event: "add_to_cart",
          items: expect.arrayContaining([expect.objectContaining({ item_id: "FFC Telugu FB" })]),
        }),
        expect.objectContaining({
          event: "_form_submit",
          form_name: PAGE_CODE_FB,
          lead_email: "kiran@example.com",
        }),
      ]),
    );
    expect(window.location.href).toContain(`${THANKYOU_TELUGU_FB_URL}?`);
  });

  it("sends English GA and English FB leads to Pabbly + Google Sheet and redirects cleanly", async () => {
    expect(ENGLISH_PABBLY_URL).not.toBe(TELUGU_PABBLY_URL);
    const { unmount } = render(<EnglishGa />);
    fillAndSubmitLeadForm("Anita", "anita@example.com", "9123456789", "Bengaluru");

    await waitFor(() => {
      expect(window.location.href).toContain(`${THANKYOU_ENGLISH_GA_URL}?`);
    });
    expect(getParsedJsonBody(ENGLISH_PABBLY_URL)).toMatchObject({
      page_code: PAGE_CODE_EN_GA,
      language: "Telugu",
      source: "GA",
      phone: "919123456789",
    });
    expect(fetchMock).toHaveBeenCalledWith(
      GOOGLE_SHEET_URL,
      expect.objectContaining({ method: "POST", mode: "no-cors" }),
    );

    unmount();
    fetchMock.mockClear();

    Object.defineProperty(window, "location", {
      configurable: true,
      value: {
        ...originalLocation,
        href: "https://example.com/en-fb",
        pathname: "/en-fb",
        search: "",
      },
    });

    render(<EnglishFb />);
    fillAndSubmitLeadForm("Suresh", "suresh@example.com", "9123456780", "Chennai");

    await waitFor(() => {
      expect(window.location.href).toContain(`${THANKYOU_ENGLISH_FB_URL}?`);
    });
    expect(getParsedJsonBody(ENGLISH_PABBLY_URL)).toMatchObject({
      page_code: PAGE_CODE_EN_FB,
      language: "Telugu",
      source: "FB",
      phone: "919123456780",
    });
    expect(fetchMock).toHaveBeenCalledWith(
      GOOGLE_SHEET_URL,
      expect.objectContaining({ method: "POST", mode: "no-cors" }),
    );
  });

  it("fires GTM purchase once and loads matching WhatsApp group link on GA and FB thank-you pages", async () => {
    const cases = [
      {
        Component: ThankYouTeluguGa,
        path: "/ty-tel-ga?payment_id=pay_tel_ga",
        txnId: "pay_tel_ga",
        itemId: "FFC Telugu GA",
        programCode: PAGE_CODE_GA,
      },
      {
        Component: ThankYouTeluguFb,
        path: "/ty-tel-fb?payment_id=pay_tel_fb",
        txnId: "pay_tel_fb",
        itemId: "FFC Telugu FB",
        programCode: PAGE_CODE_FB,
      },
      {
        Component: ThankYouEnglishGa,
        path: "/ty-en-ga?payment_id=pay_en_ga",
        txnId: "pay_en_ga",
        itemId: "FFC English GA",
        programCode: PAGE_CODE_GA,
      },
      {
        Component: ThankYouEnglishFb,
        path: "/ty-en-fb?payment_id=pay_en_fb",
        txnId: "pay_en_fb",
        itemId: "FFC English FB",
        programCode: PAGE_CODE_FB,
      },
    ];

    for (const testCase of cases) {
      window.dataLayer = [];
      fetchMock.mockClear();

      Object.defineProperty(window, "location", {
        configurable: true,
        value: {
          ...originalLocation,
          href: `https://example.com${testCase.path}`,
          pathname: testCase.path.split("?")[0],
          search: `?${testCase.path.split("?")[1]}`,
        },
      });

      const { unmount } = render(<testCase.Component />);

      await waitFor(() => {
        const link = screen.getByRole("link", { name: /Join WhatsApp Group/i });
        expect(link.getAttribute("href")).toBe("https://chat.whatsapp.com/testgroup");
      });

      expect(fetchMock).toHaveBeenCalledWith(
        `${DATE_SERVICE_URL}?programCode=${encodeURIComponent(testCase.programCode)}`,
      );
      expect(window.dataLayer).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            event: "purchase",
            transaction_id: testCase.txnId,
            items: expect.arrayContaining([expect.objectContaining({ item_id: testCase.itemId })]),
          }),
        ]),
      );

      unmount();
    }
  });
});
