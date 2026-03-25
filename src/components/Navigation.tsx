"use client";

import { Phone, Utensils } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 flex items-center justify-between",
        isScrolled ? "bg-background/95 backdrop-blur-sm border-b shadow-sm py-3" : "bg-transparent"
      )}
    >
      <Link href="/" className="flex items-center gap-2 group">
        <div className="bg-primary p-1.5 rounded-sm rotate-3 group-hover:rotate-0 transition-transform">
          <Utensils className="text-primary-foreground h-5 w-5" />
        </div>
        <span className="font-headline font-bold text-xl tracking-tight text-primary">
          PIONEER OVEN
        </span>
      </Link>

      <div className="hidden md:flex items-center gap-8">
        <Link href="#how-it-works" className="text-sm font-medium hover:text-accent transition-colors">How It Works</Link>
        <Link href="#menu" className="text-sm font-medium hover:text-accent transition-colors">Menu</Link>
        <Link href="#location" className="text-sm font-medium hover:text-accent transition-colors">Location</Link>
        <Link href="tel:7195550199" className="flex items-center gap-2 text-primary font-bold hover:text-accent transition-colors">
          <Phone className="h-4 w-4" />
          (719) 555-0199
        </Link>
      </div>

      <div className="w-[140px] hidden md:block" aria-hidden="true" />
    </nav>
  );
}
