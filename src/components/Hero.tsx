"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";

export function Hero() {
  const heroImg = PlaceHolderImages?.find((img) => img.id === "hero-pizza");

  if (!heroImg) {
    return (
      <section className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden bg-background">
        <div className="container relative z-10 px-6 text-center animate-fade-in">
          <div className="inline-block mb-6 px-4 py-1 border-y border-primary/30 uppercase tracking-[0.2em] text-xs font-bold text-muted-foreground">
            Established in Cripple Creek
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-primary mb-6 leading-none">
            Pioneer Take & Bake
          </h1>
          <p className="text-xl md:text-3xl font-headline italic text-foreground/80 mb-10 max-w-2xl mx-auto">
            "Fresh. Unbaked. Yours to finish."
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-7 h-auto font-headline rounded-none shadow-[6px_6px_0px_0px_rgba(219,126,13,1)] hover:-translate-y-1 transition-all">
              <Link href="#menu">Order Your Pizza</Link>
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src={heroImg.imageUrl}
          alt={heroImg.description}
          fill
          className="object-cover opacity-20 sepia-[0.3]"
          priority
          data-ai-hint={heroImg.imageHint}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background"></div>
      </div>

      <div className="container relative z-10 px-6 text-center animate-fade-in">
        <div className="inline-block mb-6 px-4 py-1 border-y border-primary/30 uppercase tracking-[0.2em] text-xs font-bold text-muted-foreground">
          Established in Cripple Creek
        </div>
        <h1 className="text-5xl md:text-8xl font-black text-primary mb-6 leading-none">
          Pioneer Take & Bake
        </h1>
        <p className="text-xl md:text-3xl font-headline italic text-foreground/80 mb-10 max-w-2xl mx-auto">
          "Fresh. Unbaked. Yours to finish."
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-7 h-auto font-headline rounded-none shadow-[6px_6px_0px_0px_rgba(219,126,13,1)] hover:-translate-y-1 transition-all">
            <Link href="#menu">Order Your Pizza</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="border-primary text-primary hover:bg-primary/5 text-lg px-8 py-7 h-auto font-headline rounded-none transition-all">
            <Link href="#how-it-works">How It Works</Link>
          </Button>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <Link href="#how-it-works" className="text-primary opacity-50 hover:opacity-100">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </Link>
      </div>
    </section>
  );
}
