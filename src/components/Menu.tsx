
"use client";

import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useEffect, useRef, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";


interface PriceOption {
  label: string;
  price: string;
}

interface MenuItemData {
  name: string;
  desc: string;
  sizes?: PriceOption[];
  price?: string;
  img: string;
}

const MENU_DATA: Record<string, MenuItemData[]> = {
  "Classic Pizzas": [
    {
      name: "Old Reliable Pepperoni",
      desc: "Loaded with thick-cut pepperoni and our signature 3-cheese blend.",
      sizes: [
        { label: "Medium 12\"", price: "$14.00" },
        { label: "Large 16\"", price: "$18.00" }
      ],
      img: "classic-pepperoni"
    },
    {
      name: "Cripple Creek Cheese",
      desc: "A rustic blend of aged mozzarella, parmesan, and provolone on hand-stretched dough.",
      sizes: [
        { label: "Medium 12\"", price: "$12.00" },
        { label: "Large 16\"", price: "$16.00" }
      ],
      img: "margherita"
    },
    {
      name: "The Miner's Meat",
      desc: "Italian sausage, smoky bacon, ham, and pepperoni for the hardworking soul.",
      sizes: [
        { label: "Medium 12\"", price: "$18.00" },
        { label: "Large 16\"", price: "$24.00" }
      ],
      img: "specialty-meat"
    },
    {
      name: "Scooby",
      desc: "Loaded with meat, cheese and toppings for a massive appetite.",
      price: "$14.99",
      img: "specialty-meat"
    },
    {
      name: "14\" Combos",
      desc: "Loaded with toppings of your choice. A perfect balanced meal.",
      price: "$20.00",
      img: "14-combos"
    }
  ],
  "Pioneer Subs": [
    {
      name: "Pizza Sub",
      desc: "Salami, Pepperoni, black Olives, Onion, Pepperoncini and Pizza sauce with Mozzarella.",
      price: "$11.99",
      img: "pioneer-sub"
    },
    {
      name: "Roast Beef and Cheddar Melt",
      desc: "6oz of Beef, Cheddar Cheese, Horseradish Cream, Sriracha and Tangy BBQ.",
      price: "$13.99",
      img: "pioneer-sub"
    },
    {
      name: "Club Sub",
      desc: "Ham, Turkey, Bacon and Cheddar Cheese topped with Lettuce, Tomato and Mayo.",
      price: "$12.99",
      img: "pioneer-sub"
    },
    {
      name: "Tangy Turkey Sub",
      desc: "Turkey, Bacon and cranberry Sauce with Lettuce, Tomato and Sage Mayo.",
      price: "$11.99",
      img: "pioneer-sub"
    },
    {
      name: "Italian Sub",
      desc: "Pastrami, Salami, Ham, Provolone, Pepperoncini, Onion, Olives and Lettuce.",
      price: "$11.99",
      img: "pioneer-sub"
    },
    {
      name: "Meatball Sub",
      desc: "Meatballs, Pizza Sauce and Mozzarella Cheese on a Toasted Bun.",
      price: "$12.99",
      img: "pioneer-sub"
    }
  ],
  "Catering & Kids": [
    {
      name: "Submarine Platter",
      desc: "Variety of subs for catering events. Perfect for parties.",
      price: "Call for Pricing",
      img: "submarine-platter"
    },
    {
      name: "Kids Choice",
      desc: "Ham or Turkey with your choice of cheese and dressing.",
      price: "$7.99",
      img: "pioneer-kids"
    },
    {
      name: "Veggie Sub",
      desc: "Portobello Mushrooms, Olives, Onion, Green Peppers, Tomatoes and Provolone.",
      price: "$11.99",
      img: "specialty-veggie"
    }
  ]
};

function MenuItemCard({ item, index }: { item: MenuItemData; index: number }) {
  const [selectedSize, setSelectedSize] = useState(0);
  const imgData = PlaceHolderImages.find(p => p.id === item.img) || PlaceHolderImages[0];
  const currentPrice = item.sizes ? item.sizes[selectedSize].price : item.price;

  return (
    <Card className="overflow-hidden border-none shadow-xl bg-white scroll-reveal" style={{ transitionDelay: `${index * 50}ms` }}>
      <div className="relative aspect-[3/2] w-full overflow-hidden">
        {imgData && (
          <Image 
            src={imgData.imageUrl} 
            alt={item.name} 
            fill 
            className="object-cover transition-transform duration-500 hover:scale-105"
            data-ai-hint={imgData.imageHint}
          />
        )}
      </div>
      <CardContent className="p-6">
        <h4 className="text-2xl font-black font-headline text-primary mb-2 uppercase tracking-tight">{item.name}</h4>
        <p className="text-muted-foreground text-sm leading-relaxed mb-6 h-12 line-clamp-2">
          {item.desc}
        </p>
        
        {item.sizes && (
          <div className="flex gap-2 mb-6">
            {item.sizes.map((size, idx) => (
              <Button
                key={idx}
                variant="outline"
                size="sm"
                onClick={() => setSelectedSize(idx)}
                className={cn(
                  "flex-1 rounded-none border-primary/20 text-xs font-bold uppercase transition-all",
                  selectedSize === idx 
                    ? "bg-primary text-primary-foreground border-primary" 
                    : "hover:bg-primary/5 text-muted-foreground"
                )}
              >
                {size.label.split(' ')[0]}
              </Button>
            ))}
          </div>
        )}

        <div className="flex justify-between items-center mt-auto">
          <span className="text-2xl font-black text-primary">{currentPrice}</span>
        </div>
      </CardContent>
    </Card>
  );
}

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
    <section id="menu" ref={sectionRef} className="py-24 bg-background">
      <div className="container px-6 mx-auto">
        <div className="text-center mb-20 scroll-reveal">
          <span className="text-accent font-bold uppercase tracking-widest text-sm mb-4 block">Our Artisan Kitchen</span>
          <h2 className="text-5xl md:text-7xl font-black text-primary mb-6 uppercase tracking-tighter">The Menu</h2>
          <div className="h-1.5 w-32 bg-accent mx-auto mb-8"></div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto italic font-headline">
            Crafted with passion in the heart of Cripple Creek. Freshly prepared mountain flavors, yours to bake and enjoy at home.
          </p>
        </div>

        {Object.entries(MENU_DATA).map(([category, items], catIdx) => (
          <div key={category} className="mb-24 last:mb-0">
            <div className="text-center mb-12 scroll-reveal">
              <h3 className="text-4xl font-black font-headline text-primary uppercase tracking-tight">{category}</h3>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
              {items.map((item, idx) => (
                <MenuItemCard key={item.name} item={item} index={idx} />
              ))}
            </div>
          </div>
        ))}

        <div className="mt-20 text-center scroll-reveal">
          <div className="inline-block p-10 border-4 border-double border-accent/40 bg-accent/5 rounded-sm">
            <h4 className="text-2xl font-black font-headline text-primary mb-4 uppercase tracking-tight">Custom Creations</h4>
            <p className="text-muted-foreground max-w-md mx-auto italic">
              Don't see exactly what you're looking for? Start with our classic cheese base and add any of our premium toppings to build your own masterpiece.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
