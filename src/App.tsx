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
import SustainabilityLanding from "./pages/SustainabilityLanding";
import SustainabilityDashboard from "./pages/SustainabilityDashboard";
import SustainabilityInsights from "./pages/SustainabilityInsights";
import SustainabilityScore from "./pages/SustainabilityScore";
import FutureScope from "./pages/FutureScope";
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
          <Route path="/sustainability" element={<SustainabilityLanding />} />
          <Route path="/sustainability/dashboard" element={<SustainabilityDashboard />} />
          <Route path="/sustainability/insights" element={<SustainabilityInsights />} />
          <Route path="/sustainability/score" element={<SustainabilityScore />} />
          <Route path="/sustainability/future" element={<FutureScope />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
