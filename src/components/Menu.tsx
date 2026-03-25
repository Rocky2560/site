
"use client";

import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useEffect, useRef } from "react";

const MENU_DATA = {
  Pizzas: [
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
    },
    {
      name: "The Miner's Meat",
      desc: "Italian sausage, smoky bacon, ham, and pepperoni for the hardworking soul.",
      price: "$18 / $24",
      img: "specialty-meat"
    },
    {
      name: "Scooby",
      desc: "Loaded with meat, cheese and toppings.",
      price: "$14.99",
      img: "specialty-meat"
    },
    {
      name: "14\" Combos",
      desc: "Loaded with toppings of your choice.",
      price: "$20.00",
      img: "hero-pizza"
    }
  ],
  "Pioneer Subs": [
    {
      name: "Pizza Sub",
      desc: "Salami, Pepperoni, black Olives, Onion, Pepperoncini and Pizza sauce with Mozzarella Cheese on a toasted bun.",
      price: "$11.99",
      img: "pioneer-sub"
    },
    {
      name: "Roast Beef and Cheddar Melt",
      desc: "6oz of Beef, Cheddar Cheese, Horseradish Cream, Sriracha Chili Sauce and Tangy BBQ on a Toasted Bun.",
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
      name: "Prospector Sub",
      desc: "Loaded with Pastrami, Pepper Jack Cheese, Onions and Jalapenos with Mustard and Mayo.",
      price: "$11.99",
      img: "pioneer-sub"
    },
    {
      name: "Outlaw Sub",
      desc: "Roast Beef, Roasted Red Pepper, Pepper Jack Cheese and Onion with Chipotle Mayo.",
      price: "$12.99",
      img: "pioneer-sub"
    },
    {
      name: "American Sub",
      desc: "Turkey, Ham and Cheddar Cheese with Lettuce Tomato and ranch.",
      price: "$11.99",
      img: "pioneer-sub"
    },
    {
      name: "Meatball Sub",
      desc: "Meatballs, Pizza Sauce and Mozzarella Cheese on a Toasted Bun.",
      price: "$12.99",
      img: "pioneer-sub"
    },
    {
      name: "Miner Sub",
      desc: "Roast Beef, Pepper Jack Cheese, Jalapenos and Bell Peppers with Lettuce and Tomato.",
      price: "$12.99",
      img: "pioneer-sub"
    },
    {
      name: "BLT Sub",
      desc: "Bacon, Lettuce and Tomato with Mayo on a toasted bun.",
      price: "$11.99",
      img: "pioneer-sub"
    },
    {
      name: "Reuben Sub",
      desc: "Pastrami, Swiss Cheese and Sauerkraut with Thousand Island Dressing on a Toasted Bun.",
      price: "$11.99",
      img: "pioneer-sub"
    },
    {
      name: "Italian Sub",
      desc: "Pastrami, Salami, Ham, Provolone Cheese, Pepperoncini, Onion, Olives and Lettuce topped with Balsamic Dressing and Basil Pesto.",
      price: "$11.99",
      img: "pioneer-sub"
    },
    {
      name: "Aloha Sub",
      desc: "Ham, Bacon, Pineapple, Jalapenos, Lettuce and Tomato with Tangy BBQ Sauce.",
      price: "$11.99",
      img: "pioneer-sub"
    },
    {
      name: "Chicken Salad Sub",
      desc: "Shredded Chicken, Celery, Dill Pickles, Water Chestnuts and Onion mixed with Mayo and topped with Lettuce and Tomato.",
      price: "$12.99",
      img: "pioneer-sub"
    },
    {
      name: "Veggie Sub",
      desc: "Portobello Mushrooms, Black Olives, Onion, Green Peppers, Tomatoes, Lettuce, Artichoke Hearts and Provolone Cheese served with Balsamic Dressing and Basil Pesto.",
      price: "$11.99",
      img: "pioneer-sub"
    }
  ],
  "Catering & Kids": [
    {
      name: "Submarine Platter",
      desc: "Variety of subs for catering events.",
      price: "Call for Pricing",
      img: "hero-pizza"
    },
    {
      name: "Kids Choice",
      desc: "Ham or Turkey with your choice of cheese and dressing.",
      price: "$7.99",
      img: "pioneer-kids"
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
            Freshly prepared, rustic mountain flavors. 
            All pizzas available in 12" Medium or 16" Large sizes (unless noted).
          </p>
        </div>

        {Object.entries(MENU_DATA).map(([category, items], catIdx) => (
          <div key={category} className="mb-20 last:mb-0">
            <div className="flex items-center gap-4 mb-10 scroll-reveal">
              <h3 className="text-3xl font-headline font-black text-primary whitespace-nowrap">{category}</h3>
              <div className="h-px bg-border flex-1"></div>
            </div>

            <div className="grid md:grid-cols-2 gap-x-12 gap-y-16">
              {items.map((item, idx) => {
                const imgData = PlaceHolderImages.find(p => p.id === item.img) || PlaceHolderImages[0];
                return (
                  <div key={item.name} className="flex gap-6 scroll-reveal" style={{ transitionDelay: `${idx * 50}ms` }}>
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
            <h4 className="text-xl font-bold font-headline mb-2">Build Your Own Pizza</h4>
            <p className="text-muted-foreground text-sm max-w-md">
              Want to get creative? Start with a cheese base and add any of our 20+ fresh toppings for just $1.50 each.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
