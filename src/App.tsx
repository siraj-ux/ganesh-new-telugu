import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import { usePageViewGTM } from "@/hooks/use-pageview-gtm";
import EnglishFb from "@/pages/EnglishFb";
import EnglishGa from "@/pages/EnglishGa";
import NotFound from "@/pages/NotFound";
import TeluguFb from "@/pages/TeluguFb";
import TeluguGa from "@/pages/TeluguGa";
import ThankYouEnglishFb from "@/pages/ThankYouEnglishFb";
import ThankYouEnglishGa from "@/pages/ThankYouEnglishGa";
import ThankYouTeluguFb from "@/pages/ThankYouTeluguFb";
import ThankYouTeluguGa from "@/pages/ThankYouTeluguGa";

const queryClient = new QueryClient();

function GTMTracker() {
  usePageViewGTM();
  return null;
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<TeluguGa />} />
      <Route path="/tel-ga" element={<TeluguGa />} />
      <Route path="/tel-fb" element={<TeluguFb />} />
      <Route path="/english" element={<EnglishGa />} />
      <Route path="/en-ga" element={<EnglishGa />} />
      <Route path="/en-fb" element={<EnglishFb />} />

      <Route path="/ty-tel-ga" element={<ThankYouTeluguGa />} />
      <Route path="/ty-tel-fb" element={<ThankYouTeluguFb />} />
      <Route path="/ty-en-ga" element={<ThankYouEnglishGa />} />
      <Route path="/ty-en-fb" element={<ThankYouEnglishFb />} />

      <Route path="/ty" element={<ThankYouTeluguGa />} />
      <Route path="/tytelugu" element={<ThankYouTeluguGa />} />
      <Route path="/tyfbtelugu" element={<ThankYouTeluguFb />} />
      <Route path="/ty-english" element={<ThankYouEnglishGa />} />
      <Route path="/tyfb" element={<ThankYouEnglishFb />} />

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
