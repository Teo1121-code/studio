import { Facebook, Instagram, MessageCircle } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#F9F6F3] py-20 border-t border-border/40">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <h2 className="text-xl font-bold tracking-widest text-primary font-headline mb-4">
              TOBIAS LAB
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              用真實體驗，測試一種不內捲、不內耗卻持續前進的生活方式。
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-bold text-foreground/80 uppercase tracking-widest">探索</h3>
            <nav className="flex flex-col space-y-2">
              <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">首頁</a>
              <a href="#about" className="text-sm text-muted-foreground hover:text-primary transition-colors">關於我</a>
              <a href="#cases" className="text-sm text-muted-foreground hover:text-primary transition-colors">案例庫</a>
            </nav>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-bold text-foreground/80 uppercase tracking-widest">連結</h3>
            <div className="flex gap-4">
              <a href="#" className="w-8 h-8 rounded-full border border-primary/10 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full border border-primary/10 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-all">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full border border-primary/10 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-all">
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-bold text-foreground/80 uppercase tracking-widest">聯絡</h3>
            <p className="text-sm text-muted-foreground">hello@tobiaslab.com</p>
          </div>
        </div>

        <div className="pt-8 border-t border-primary/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            © {currentYear} Tobias Lab. All Rights Reserved.
          </p>
          <p className="text-xs text-muted-foreground flex items-center gap-2">
            Stay steady, keep growing.
          </p>
        </div>
      </div>
    </footer>
  );
}