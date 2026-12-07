import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import { usePageViewGTM } from "@/hooks/use-pageview-gtm";
import English from "@/pages/English";
import Index from "@/pages/Index";
import NotFound from "@/pages/NotFound";
import ThankYouEnglish from "@/pages/ThankYouEnglish";
import ThankYouTelugu from "@/pages/ThankYouTelugu";

const queryClient = new QueryClient();

function GTMTracker() {
  usePageViewGTM();
  return null;
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/english" element={<English />} />
      <Route path="/ty" element={<ThankYouTelugu />} />
      <Route path="/tytelugu" element={<ThankYouTelugu />} />
      <Route path="/ty-english" element={<ThankYouEnglish />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <GTMTracker />
      <AppRoutes />
    </BrowserRouter>
  </QueryClientProvider>
);

export default App;
