import { Badge } from "@/components/ui/badge";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden soft-gradient">
      {/* Geometric background elements */}
      <div className="absolute inset-0 geometric-pattern opacity-40 pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-secondary/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -left-24 w-64 h-64 bg-primary/5 rounded-full blur-2xl pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl">
          <Badge variant="outline" className="mb-6 border-primary/20 text-primary font-medium px-4 py-1 rounded-full">
            Tobias Lab | 托比亞斯
          </Badge>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8 text-foreground">
            用真實體驗，測試一種<br />
            <span className="text-primary italic">不內捲、不內耗</span><br />
            卻持續前進的生活方式
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl font-light leading-relaxed">
            跟我一起精準投入、穩定成長。在嘈雜的時代，為那些容易被忽略、卻很有價值的想法留個位置。
          </p>
          <div className="flex flex-wrap gap-4">
            <div className="h-px w-24 bg-primary mt-6 hidden md:block" />
            <span className="text-sm tracking-[0.3em] uppercase text-primary font-medium py-4">
              Social Observation & Strategy
            </span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
        <div className="w-px h-12 bg-primary/30" />
      </div>
    </section>
  );
}