
"use client";

import { ShoppingBag, Home, Flame } from "lucide-react";
import { useEffect, useRef } from "react";

export function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll(".scroll-reveal");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const steps = [
    {
      icon: <ShoppingBag className="w-12 h-12" />,
      title: "Pick Your Pizza",
      description: "Choose from our selection of fresh, handcrafted artisan pizzas made with premium local ingredients.",
    },
    {
      icon: <Home className="w-12 h-12" />,
      title: "Take It Home",
      description: "We prepare it, you grab it. Easy to transport and ready for your oven whenever the craving hits.",
    },
    {
      icon: <Flame className="w-12 h-12" />,
      title: "Bake & Enjoy",
      description: "Follow our simple instructions to get that perfect hot, bubbly crust right in your own kitchen.",
    },
  ];

  return (
    <section id="how-it-works" ref={sectionRef} className="py-24 bg-card/50">
      <div className="container px-6 mx-auto">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-4xl md:text-5xl font-black text-primary mb-4 uppercase tracking-tighter">The Pioneer Way</h2>
          <div className="h-1 w-24 bg-accent mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
          {steps.map((step, idx) => (
            <div key={idx} className="text-center group scroll-reveal" style={{ transitionDelay: `${idx * 200}ms` }}>
              <div className="relative mb-8 inline-block">
                <div className="w-24 h-24 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto transition-transform group-hover:scale-110 group-hover:rotate-6 duration-300 shadow-xl">
                  {step.icon}
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent text-accent-foreground font-black rounded-full flex items-center justify-center border-2 border-background shadow-md">
                  {idx + 1}
                </div>
              </div>
              <h3 className="text-2xl font-headline font-bold mb-4 text-foreground">{step.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
