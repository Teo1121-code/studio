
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
        hint: "news website",
        link: "https://rwnews.tw/article.php?news=12858"
      },
      {
        title: "Taipei Times：Taiwan should learn from Canada 2025",
        image: PlaceHolderImages.find(img => img.id === "op-ed-2")?.imageUrl,
        hint: "editorial layout",
        link: "https://www.taipeitimes.com/News/editorials/archives/2025/05/06/2003836383"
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
                    <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-muted border border-border/40 shadow-sm">
                      <Image
                        src={item.image || `https://picsum.photos/seed/${item.title}/800/600`}
                        alt={item.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        data-ai-hint={item.hint}
                      />
                      <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500" />
                    </div>
                    <div className="flex items-end justify-between gap-4">
                      <h3 className="text-xl font-medium leading-snug group-hover:text-primary transition-colors">
                        {item.title}
                      </h3>
                      <Button variant="ghost" size="sm" className="shrink-0 text-primary hover:text-primary hover:bg-secondary/30 rounded-full pr-2" asChild>
                        <a href={item.link} target="_blank" rel="noopener noreferrer">
                          查看案例 <ArrowUpRight className="ml-2 w-4 h-4" />
                        </a>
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
