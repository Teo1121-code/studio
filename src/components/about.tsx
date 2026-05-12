import { Facebook, Instagram, MessageCircle } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <span className="text-sm tracking-[0.2em] text-primary/60 uppercase font-semibold mb-4 block">
              About Me
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-8 font-headline">
              Tobias 托比亞斯
            </h2>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                Tobias是一位社會觀察家，相信
                <span className="text-primary font-medium"> 自我覺察✕理性選擇 </span>
                可以為每個人通往心之所向。
              </p>
              <p>
                這個時代很吵雜，我想為那些容易被忽略、卻很有價值的想法留個位置！
                這裡分享創意靈感、行銷與科技趨勢及人文觀點等主題。
              </p>
              <p className="italic">
                "我們不只是在觀察社會，我們是在參與一場關於如何活得更完整的實驗。"
              </p>
            </div>
          </div>

          <div className="bg-secondary/10 p-12 rounded-2xl border border-secondary/20 relative">
            <div className="absolute -top-4 -right-4 text-6xl text-primary/10 font-bold select-none">
              “
            </div>
            <h3 className="text-xl font-bold mb-4 text-primary">實驗核心</h3>
            <ul className="space-y-4">
              {[
                { label: "精準投入", desc: "專注於真正產生影響力的行動" },
                { label: "穩定成長", desc: "建立可持續的系統，而非瞬間的爆發" },
                { label: "心之所向", desc: "回歸本質，找尋內在最真實的驅動力" },
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5" />
                  <div>
                    <span className="font-bold text-foreground block">{item.label}</span>
                    <span className="text-sm text-muted-foreground">{item.desc}</span>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-12 flex gap-6 border-t border-primary/10 pt-8">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="w-5 h-5 stroke-[1.5]" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="w-5 h-5 stroke-[1.5]" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <MessageCircle className="w-5 h-5 stroke-[1.5]" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}