import React from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Send, Instagram, Facebook, Twitter } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-background text-foreground selection:bg-primary/30">
      <div className="max-w-md w-full space-y-10 text-center animate-in fade-in duration-700">
        
        {/* Branding & Slogan */}
        <div className="space-y-3">
          <h1 className="text-5xl font-bold tracking-tighter text-primary">Plonbli</h1>
          <p className="text-2xl font-semibold tracking-tight text-stone-600 dark:text-stone-400">
            plon blisko Ciebie!
          </p>
        </div>

        {/* Informational Message */}
        <Card className="border-stone-200 dark:border-stone-800 bg-card/40 backdrop-blur-sm shadow-xl">
          <CardHeader>
            <CardTitle className="text-xl">Aplikacja w przygotowaniu</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Budujemy miejsce, które połączy Cię bezpośrednio z lokalnymi zbiorami. 
              Zanim wystartujemy, zapraszamy do śledzenia naszych kanałów społecznościowych 
              lub zapisu do newslettera, aby nie przegapić premiery.
            </p>
          </CardContent>
        </Card>

        {/* Social Accounts Grid */}
        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" className="border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-900 transition-all" asChild>
            <a href="#"><Send className="mr-2 h-4 w-4" /> Telegram</a>
          </Button>
          <Button variant="outline" className="border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-900 transition-all" asChild>
            <a href="#"><Instagram className="mr-2 h-4 w-4" /> Instagram</a>
          </Button>
          <Button variant="outline" className="border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-900 transition-all" asChild>
            <a href="#"><Facebook className="mr-2 h-4 w-4" /> Facebook</a>
          </Button>
          <Button variant="outline" className="border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-900 transition-all" asChild>
            <a href="#"><Twitter className="mr-2 h-4 w-4" /> X</a>
          </Button>
        </div>

        {/* Newsletter Signup */}
        <div className="space-y-4 pt-4 border-t border-stone-100 dark:border-stone-900">
          <div className="flex flex-col sm:flex-row gap-2">
            <Input 
              type="email" 
              placeholder="Podaj swój email..." 
              className="bg-background/50 border-stone-300 dark:border-stone-700 focus-visible:ring-primary"
            />
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold px-6">
              Dołącz
            </Button>
          </div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground font-medium">
            Stay local • Stay fresh
          </p>
        </div>
      </div>
    </div>
  );
}