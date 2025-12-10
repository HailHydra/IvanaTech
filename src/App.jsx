import { Toaster } from "sonner";
import { TooltipProvider } from "@radix-ui/react-tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import CRMs from "./pages/CRMs";
import EHR from "./pages/EHR";
import LandingPages from "./pages/Landing-Pages";
import AISolutions from "./pages/AI-Solutions";
import WhatsAppAutomation from "./pages/WhatsApp-Automation";
import ECommerce from "./pages/E-Commerce";
import useScrollToTop from "./hooks/useScrollToTop";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster position="top-center" richColors />
      <BrowserRouter>
        <useScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/CRMs" element={<CRMs />} />
          <Route path="/EHR" element={<EHR />} />
          <Route path="/Landing-Pages" element={<LandingPages />} />
          <Route path="/AI-Solutions" element={<AISolutions />} />
          <Route path="/WhatsApp-Automation" element={<WhatsAppAutomation />} />
          <Route path="/E-Commerce" element={<ECommerce />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

// Ensure scroll to top on initial page load
if (typeof window !== 'undefined') {
  window.addEventListener('load', () => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  });
}

export default App;
