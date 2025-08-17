import { useEffect, useRef } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import { Navbar } from "@/components/Navbar";
import Index from "./pages/Index";
import { Auth } from "./pages/Auth";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => {
  const fxRef = useRef<HTMLDivElement | null>(null);

  // Track cursor for neon effects
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      document.documentElement.style.setProperty("--cursor-x", `${e.clientX}px`);
      document.documentElement.style.setProperty("--cursor-y", `${e.clientY}px`);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Lightweight global particles (few only)
  useEffect(() => {
    const colors = ["blue", "purple", "pink", "cyan"] as const;
    const spawn = () => {
      if (!fxRef.current) return;
      const count = Math.floor(Math.random() * 2) + 1; // 1-2 particles per tick
      for (let i = 0; i < count; i++) {
        const p = document.createElement("div");
        p.className = `fx-particle ${colors[Math.floor(Math.random() * colors.length)]}`;
        p.style.left = Math.random() * 100 + "vw";
        p.style.animationDuration = (5 + Math.random() * 4).toFixed(2) + "s"; // 5-9s
        p.style.opacity = (0.25 + Math.random() * 0.5).toFixed(2);
        p.style.width = p.style.height = `${4 + Math.floor(Math.random() * 4)}px`;
        p.style.filter = "blur(0.2px)";
        fxRef.current.appendChild(p);
        setTimeout(() => p.remove(), 9000);
      }
    };
    const id = setInterval(spawn, 1800);
    return () => clearInterval(id);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            {/* Fixed Glass Navbar */}
            <Navbar />
            {/* Spacer to avoid content under navbar */}
            <div className="h-16" />

            {/* Global neon cursor overlays */}
            <div className="cursor-glow" />
            <div className="cursor-core" />

            {/* Global background particles */}
            <div ref={fxRef} className="fx-particles" />

            {/* Neutral soft glows (no color gradients) */}
            <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
              <div className="absolute -top-20 -left-10 w-[40vw] h-[40vw] rounded-full blur-3xl opacity-10 animate-aurora bg-white/10" />
              <div className="absolute -bottom-24 -right-16 w-[35vw] h-[35vw] rounded-full blur-3xl opacity-10 animate-aurora bg-white/10" />
            </div>

            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
};

export default App;
