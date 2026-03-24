
"use client";

import { Star, Quote } from "lucide-react";
import { useEffect, useRef } from "react";

const REVIEWS = [
  {
    text: "The best take-and-bake I've ever had. That crust is something special!",
    author: "Sarah J.",
    location: "Cripple Creek Local",
    stars: 5
  },
  {
    text: "Perfect for our mountain getaway. Picked it up on the way home, popped it in the oven, and it was better than delivery.",
    author: "Mark T.",
    location: "Colorado Springs",
    stars: 5
  },
  {
    text: "Incredible value and even better taste. Our Friday night tradition is now Pioneer Oven.",
    author: "The Miller Family",
    location: "Divide, CO",
    stars: 5
  }
];

export function Reviews() {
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
    <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
      <div className="absolute top-0 right-0 p-10 opacity-10">
        <Quote className="w-64 h-64" />
      </div>

      <div ref={sectionRef} className="container px-6 mx-auto relative z-10">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-4xl md:text-5xl font-black mb-4 uppercase tracking-tighter">Word From The Peak</h2>
          <div className="h-1 w-24 bg-accent mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {REVIEWS.map((review, idx) => (
            <div 
              key={idx} 
              className="bg-background/10 backdrop-blur-sm p-8 rounded-sm border border-white/10 scroll-reveal"
              style={{ transitionDelay: `${idx * 150}ms` }}
            >
              <div className="flex gap-1 mb-6">
                {[...Array(review.stars)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-lg italic mb-6 leading-relaxed">"{review.text}"</p>
              <div className="border-t border-white/10 pt-4">
                <p className="font-bold font-headline">{review.author}</p>
                <p className="text-sm opacity-60 uppercase tracking-widest">{review.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
