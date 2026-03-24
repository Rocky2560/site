
"use client";

import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useEffect, useRef } from "react";

const MENU_DATA = {
  Classic: [
    {
      name: "Old Reliable Pepperoni",
      desc: "Loaded with thick-cut pepperoni and our signature 3-cheese blend.",
      price: "$14 / $18",
      img: "classic-pepperoni"
    },
    {
      name: "Cripple Creek Cheese",
      desc: "A rustic blend of aged mozzarella, parmesan, and provolone on hand-stretched dough.",
      price: "$12 / $16",
      img: "margherita"
    }
  ],
  Specialty: [
    {
      name: "The Miner's Meat",
      desc: "Italian sausage, smoky bacon, ham, and pepperoni for the hardworking soul.",
      price: "$18 / $24",
      img: "specialty-meat"
    },
    {
      name: "Pioneer Garden",
      desc: "Fresh bell peppers, red onions, mushrooms, black olives, and garden tomatoes.",
      price: "$16 / $22",
      img: "specialty-veggie"
    },
    {
      name: "Carr Ave Combo",
      desc: "Our house special. Sausage, pepperoni, red onions, and fresh mushrooms.",
      price: "$18 / $24",
      img: "hero-pizza"
    }
  ]
};

export function Menu() {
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

  return (
    <section id="menu" ref={sectionRef} className="py-24">
      <div className="container px-6 mx-auto">
        <div className="text-center mb-16 scroll-reveal">
          <span className="text-accent font-bold uppercase tracking-widest text-sm mb-2 block">Our Kitchen</span>
          <h2 className="text-4xl md:text-5xl font-black text-primary mb-4 uppercase tracking-tighter">The Menu</h2>
          <p className="text-muted-foreground max-w-xl mx-auto italic">
            All pizzas available in 12" Medium or 16" Large sizes. 
            Prepared fresh, you bake it whenever you're ready.
          </p>
        </div>

        {Object.entries(MENU_DATA).map(([category, items], catIdx) => (
          <div key={category} className="mb-20 last:mb-0">
            <div className="flex items-center gap-4 mb-10 scroll-reveal">
              <h3 className="text-3xl font-headline font-black text-primary whitespace-nowrap">{category} Varieties</h3>
              <div className="h-px bg-border flex-1"></div>
            </div>

            <div className="grid md:grid-cols-2 gap-x-12 gap-y-16">
              {items.map((item, idx) => {
                const imgData = PlaceHolderImages.find(p => p.id === item.img) || PlaceHolderImages[0];
                return (
                  <div key={item.name} className="flex gap-6 scroll-reveal" style={{ transitionDelay: `${idx * 100}ms` }}>
                    <div className="relative w-32 h-32 shrink-0 overflow-hidden rustic-border bg-white p-0">
                      {imgData ? (
                        <Image 
                          src={imgData.imageUrl} 
                          alt={item.name} 
                          fill 
                          className="object-cover"
                          data-ai-hint={imgData.imageHint}
                        />
                      ) : (
                        <div className="w-full h-full bg-muted flex items-center justify-center text-[10px] text-center p-2">
                          No Image
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-baseline mb-2 gap-4">
                        <h4 className="text-xl font-bold font-headline leading-tight">{item.name}</h4>
                        <span className="text-accent font-black whitespace-nowrap">{item.price}</span>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-4">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        <div className="mt-16 text-center scroll-reveal">
          <div className="inline-block p-8 border-2 border-dashed border-accent/40 bg-accent/5 rounded-sm">
            <h4 className="text-xl font-bold font-headline mb-2">Build Your Own</h4>
            <p className="text-muted-foreground text-sm max-w-md">
              Want to get creative? Start with a cheese base and add any of our 20+ fresh toppings for just $1.50 each.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
