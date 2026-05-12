"use client";

import { useState } from "react";
import { LoadingScreen } from "@/components/loading-screen";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { CaseGrid } from "@/components/case-grid";
import { AIDiscovery } from "@/components/ai-discovery";
import { Footer } from "@/components/footer";

export default function Home() {
  const [loading, setLoading] = useState(true);

  if (loading) {
    return <LoadingScreen onComplete={() => setLoading(false)} />;
  }

  return (
    <div className="min-h-screen animate-in fade-in duration-1000 ease-out">
      <header className="fixed top-0 left-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border/20">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-xl font-bold tracking-widest text-primary font-headline">
            TOBIAS LAB
          </div>
          <nav className="hidden md:flex items-center space-x-12">
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors tracking-wide">首頁</a>
            <a href="#about" className="text-sm font-medium hover:text-primary transition-colors tracking-wide">關於我</a>
            <a href="#cases" className="text-sm font-medium hover:text-primary transition-colors tracking-wide">案例庫</a>
            <div className="h-4 w-px bg-border" />
            <a href="#" className="text-sm font-bold text-primary tracking-wide">聯絡實驗室</a>
          </nav>
        </div>
      </header>
      
      <main>
        <Hero />
        <About />
        <CaseGrid />
        <AIDiscovery />
      </main>

      <Footer />
    </div>
  );
}