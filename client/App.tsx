import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import SubmitClaim from "./pages/SubmitClaim";
import ClaimStatus from "./pages/ClaimStatus";
import ClientDashboard from "./pages/ClientDashboard";
import PendingReview from "./pages/PendingReview";
import ClaimReview from "./pages/ClaimReview";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/submit-claim" element={<SubmitClaim />} />
          <Route path="/claim-status" element={<ClaimStatus />} />
          <Route path="/client/dashboard" element={<ClientDashboard />} />
          <Route path="/client/pending" element={<PendingReview />} />
          <Route path="/client/review/:claimId" element={<ClaimReview />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
