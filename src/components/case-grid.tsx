import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowUpRight } from "lucide-react";

const caseData = [
  {
    id: 1,
    category: "報章投稿",
    description: "針對社會現象與政治趨勢的深度解析。",
    items: [
      {
        title: "菱傳媒網路民調專欄",
        image: PlaceHolderImages.find(img => img.id === "op-ed-1")?.imageUrl,
        hint: "news analysis"
      },
      {
        title: "Taipei Times：Taiwan should learn from Canada 2025",
        image: PlaceHolderImages.find(img => img.id === "op-ed-2")?.imageUrl,
        hint: "newspaper article"
      }
    ]
  },
  {
    id: 2,
    category: "觀點",
    description: "關於生活美學與成長策略的個人見解。",
    items: [
      {
        title: "測試一種不內捲的前進方式",
        image: PlaceHolderImages.find(img => img.id === "viewpoint-1")?.imageUrl,
        hint: "meditation focus"
      },
      {
        title: "社群媒體的兩面刃：連接與孤立",
        image: PlaceHolderImages.find(img => img.id === "viewpoint-2")?.imageUrl,
        hint: "digital connection"
      }
    ]
  },
  {
    id: 3,
    category: "雜記",
    description: "靈感、科技趨勢與人文碎片隨手筆記。",
    items: [
      {
        title: "AI時代的倫理挑戰與人文關懷",
        image: PlaceHolderImages.find(img => img.id === "note-1")?.imageUrl,
        hint: "artificial intelligence"
      },
      {
        title: "如何在資訊爆炸時代保持清醒思考",
        image: PlaceHolderImages.find(img => img.id === "note-2")?.imageUrl,
        hint: "brain map"
      }
    ]
  }
];

export function CaseGrid() {
  return (
    <section id="cases" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        {caseData.map((section) => (
          <div key={section.id} className="mb-24 last:mb-0">
            <div className="flex flex-col mb-12">
              <h2 className="text-2xl font-bold text-primary mb-2 font-headline">
                {section.category}
              </h2>
              <div className="w-12 h-0.5 bg-primary/20 mb-4" />
              <p className="text-muted-foreground">{section.description}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
              {section.items.map((item, idx) => (
                <Card key={idx} className="group border-none shadow-none bg-transparent overflow-hidden">
                  <CardContent className="p-0 space-y-4">
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-muted border border-border/40">
                      <Image
                        src={item.image || `https://picsum.photos/seed/${item.title}/800/600`}
                        alt={item.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        data-ai-hint={item.hint}
                      />
                      <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-500" />
                    </div>
                    <div className="flex items-end justify-between gap-4">
                      <h3 className="text-xl font-medium leading-snug group-hover:text-primary transition-colors">
                        {item.title}
                      </h3>
                      <Button variant="ghost" size="sm" className="shrink-0 text-primary hover:text-primary hover:bg-secondary/30 rounded-full pr-2">
                        查看案例 <ArrowUpRight className="ml-2 w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}