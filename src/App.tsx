import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Index from "./pages/Index";
import CropDetection from "./pages/CropDetection";
import AIAssistant from "./pages/AIAssistant";
import Weather from "./pages/Weather";
import FarmMap from "./pages/FarmMap";
import Community from "./pages/Community";
import YieldPrediction from "./pages/YieldPrediction";
import Marketplace from "./pages/Marketplace";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/crop-detection" element={<CropDetection />} />
          <Route path="/ai-assistant" element={<AIAssistant />} />
          <Route path="/weather" element={<Weather />} />
          <Route path="/farm-map" element={<FarmMap />} />
          <Route path="/community" element={<Community />} />
          <Route path="/yield-prediction" element={<YieldPrediction />} />
          <Route path="/marketplace" element={<Marketplace />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
