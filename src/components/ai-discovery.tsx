"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { personalizedContentDiscovery, type PersonalizedContentDiscoveryOutput } from "@/ai/flows/personalized-content-discovery-flow";
import { Loader2, Sparkles, BookOpen, Send } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

export function AIDiscovery() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PersonalizedContentDiscoveryOutput | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    try {
      const response = await personalizedContentDiscovery({ userInterests: input });
      setResult(response);
    } catch (error) {
      console.error("Discovery failed", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="py-24 bg-accent/30 relative overflow-hidden">
      <div className="absolute inset-0 geometric-pattern opacity-10 pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" /> AI 靈感發現器
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 font-headline">
              Tobias 的智能推薦
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              告訴我你最近正在思考的問題、遇到的挑戰或感興趣的主題，讓我從我的案例庫中為你挑選最適合的觀點。
            </p>
          </div>

          <Card className="border-none shadow-xl bg-background/80 backdrop-blur-sm rounded-3xl overflow-hidden">
            <CardContent className="p-8 md:p-12">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="relative">
                  <Textarea
                    placeholder="例如：我最近在思考如何在遠距工作中保持專注，或者我對 AI 與人文結合的主題感興趣..."
                    className="min-h-[120px] rounded-2xl border-primary/10 focus-visible:ring-primary/20 p-6 text-lg placeholder:text-muted-foreground/50 bg-white/50"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                  />
                  <Button 
                    type="submit" 
                    disabled={loading || !input.trim()}
                    className="absolute bottom-4 right-4 rounded-full px-6 bg-primary hover:bg-primary/90"
                  >
                    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Send className="w-4 h-4 mr-2" /> 獲得啟發</>}
                  </Button>
                </div>
              </form>

              {result && (
                <div className="mt-16 space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
                  <div className="grid md:grid-cols-2 gap-6">
                    {result.recommendations.map((rec, i) => (
                      <div key={i} className="p-6 rounded-2xl bg-secondary/20 border border-secondary/30 hover:border-primary/20 transition-all group">
                        <div className="flex justify-between items-start mb-4">
                          <span className="text-xs font-bold text-primary/60 uppercase tracking-widest">{rec.type}</span>
                          <BookOpen className="w-4 h-4 text-primary/40 group-hover:text-primary transition-colors" />
                        </div>
                        <h4 className="text-lg font-bold mb-3 text-foreground">{rec.title}</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">{rec.summary}</p>
                      </div>
                    ))}
                  </div>

                  <Alert className="bg-primary/5 border-primary/10 rounded-2xl p-6">
                    <AlertDescription className="text-foreground leading-relaxed italic">
                      「{result.explanation}」
                    </AlertDescription>
                  </Alert>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}