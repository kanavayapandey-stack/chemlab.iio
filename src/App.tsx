import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "@/components/Navbar";
import Index from "./pages/Index";
import VirtualLab from "./pages/VirtualLab";
import PeriodicTable from "./pages/PeriodicTable";
import AtomExplorer from "./pages/AtomExplorer";
import Challenges from "./pages/Challenges";
import Quizzes from "./pages/Quizzes";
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
          <Route path="/lab" element={<VirtualLab />} />
          <Route path="/periodic-table" element={<PeriodicTable />} />
          <Route path="/atom-explorer" element={<AtomExplorer />} />
          <Route path="/challenges" element={<Challenges />} />
          <Route path="/quiz" element={<Quizzes />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
