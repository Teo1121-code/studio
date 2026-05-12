"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const duration = 2000; // 2 seconds simulation
    const interval = 20;
    const step = 100 / (duration / interval);

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsExiting(true);
            setTimeout(onComplete, 800);
          }, 300);
          return 100;
        }
        return Math.min(prev + step, 100);
      });
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div
      className={cn(
        "fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background transition-opacity duration-700 ease-in-out",
        isExiting ? "opacity-0 pointer-events-none" : "opacity-100"
      )}
    >
      <div className="w-full max-w-xs px-6">
        <div className="mb-8 flex flex-col items-center space-y-2">
          <div className="text-2xl font-bold tracking-widest text-primary font-headline">
            TOBIAS LAB
          </div>
          <div className="text-xs tracking-[0.2em] text-muted-foreground uppercase">
            Life Experiment Studio
          </div>
        </div>

        <div className="relative h-[2px] w-full bg-muted overflow-hidden rounded-full">
          <div
            className="absolute left-0 top-0 h-full bg-primary transition-all duration-100 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-4 flex justify-end">
          <span className="text-sm font-medium tabular-nums text-primary/60">
            {Math.floor(progress)}%
          </span>
        </div>
      </div>
    </div>
  );
}