import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";

import { AppRoutes } from "@/App";

vi.mock("@/hooks/useWhatsAppRedirect", () => ({
  useWhatsAppRedirect: () => 5,
}));

function renderRoute(path: string) {
  const queryClient = new QueryClient();
  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={[path]}>
        <AppRoutes />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe("App routing", () => {
  it("renders Telugu landing page on /", () => {
    renderRoute("/");
    expect(screen.getByText(/స్టాక్స్ కొనడం మాత్రమే కాదు/i)).toBeInTheDocument();
  });

  it("renders English landing page on /english", () => {
    renderRoute("/english");
    expect(screen.getByText(/Don't Just Buy Stocks/i)).toBeInTheDocument();
  });

  it.each(["/ty", "/tytelugu"])("renders Telugu thank-you page on %s", (path) => {
    renderRoute(path);
    expect(screen.getByText(/మీ రిజిస్ట్రేషన్ పూర్తయింది/i)).toBeInTheDocument();
  });

  it("renders English thank-you page on /ty-english", () => {
    renderRoute("/ty-english");
    expect(screen.getByText(/You’re all set\. Please join WhatsApp/i)).toBeInTheDocument();
  });

  it("renders NotFound page on unknown routes", () => {
    renderRoute("/does-not-exist");
    expect(screen.getByText("404")).toBeInTheDocument();
    expect(screen.getByText(/Page not found/i)).toBeInTheDocument();
  });
});
