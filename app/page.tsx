import React from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Send } from "lucide-react"; // Only keeping the functional icon

// Custom Brand Icons (Mimicking Lucide style)
const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);

const XIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l11.733 16h4.267l-11.733 -16z"/><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"/></svg>
);

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-background text-foreground">
      <div className="max-w-md w-full space-y-10 text-center">
        
        <div className="space-y-3">
          <h1 className="text-5xl font-bold tracking-tighter text-primary">Plonbli</h1>
          <p className="text-2xl font-semibold tracking-tight text-muted-foreground">
            plon blisko Ciebie!
          </p>
        </div>

        <Card className="border-stone-200 dark:border-stone-800 bg-card/40 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-xl">Aplikacja w przygotowaniu</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Budujemy miejsce, które połączy Cię bezpośrednio z lokalnymi zbiorami. 
              Obecnie możesz śledzić nasze konta lub zapisać się do newslettera.
            </p>
          </CardContent>
        </Card>

        {/* Updated Social Grid using Custom SVGs */}
        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" className="h-12" asChild>
            <a href="#"><Send className="mr-2 h-5 w-5" /> Telegram</a>
          </Button>
          <Button variant="outline" className="h-12" asChild>
            <a href="#"><InstagramIcon /> <span className="ml-2">Instagram</span></a>
          </Button>
          <Button variant="outline" className="h-12" asChild>
            <a href="#"><FacebookIcon /> <span className="ml-2">Facebook</span></a>
          </Button>
          <Button variant="outline" className="h-12" asChild>
            <a href="#"><XIcon /> <span className="ml-2">X</span></a>
          </Button>
        </div>

        <div className="space-y-4 pt-4 border-t border-stone-100 dark:border-stone-900">
          <div className="flex flex-col sm:flex-row gap-2">
            <Input type="email" placeholder="Twój email..." className="h-12" />
            <Button className="h-12 px-6 font-bold">Zapisz się</Button>
          </div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground font-medium">
            Stay local • Stay fresh
          </p>
        </div>
      </div>
    </div>
  );
}