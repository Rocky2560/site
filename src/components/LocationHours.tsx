
"use client";

import { MapPin, Clock } from "lucide-react";
import { useEffect, useRef } from "react";

const HOURS = [
  { day: "Monday", time: "11:00 AM - 8:00 PM" },
  { day: "Tuesday", time: "11:00 AM - 8:00 PM" },
  { day: "Wednesday", time: "11:00 AM - 8:00 PM" },
  { day: "Thursday", time: "11:00 AM - 9:00 PM" },
  { day: "Friday", time: "11:00 AM - 10:00 PM" },
  { day: "Saturday", time: "11:00 AM - 10:00 PM" },
  { day: "Sunday", time: "12:00 PM - 8:00 PM" },
];

export function LocationHours() {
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
    <section id="location" ref={sectionRef} className="py-24">
      <div className="container px-6 mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <div className="scroll-reveal">
            <div className="flex items-center gap-3 mb-6">
              <MapPin className="text-primary w-8 h-8" />
              <h2 className="text-4xl font-black text-primary uppercase tracking-tighter">Find Us</h2>
            </div>
            <p className="text-xl font-headline mb-8 italic">541 E Carr Ave, Cripple Creek, CO 80813</p>
            
            <div className="rounded-sm overflow-hidden shadow-2xl rustic-border bg-white p-0 h-[400px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3115.589624508216!2d-105.17646392350812!3d38.74558557175713!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8714b78c66e28987%3A0x7d6c8b7c7b8b7b8b!2s541%20E%20Carr%20Ave%2C%20Cripple%20Creek%2C%20CO%2080813!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          <div className="scroll-reveal" style={{ transitionDelay: "200ms" }}>
            <div className="flex items-center gap-3 mb-6">
              <Clock className="text-primary w-8 h-8" />
              <h2 className="text-4xl font-black text-primary uppercase tracking-tighter">Our Hours</h2>
            </div>
            <div className="bg-card p-8 rounded-sm shadow-sm border border-border">
              <table className="w-full text-left">
                <tbody>
                  {HOURS.map((item, idx) => (
                    <tr key={idx} className="border-b last:border-0 border-border/50">
                      <td className="py-4 font-bold font-headline">{item.day}</td>
                      <td className="py-4 text-right text-muted-foreground">{item.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="mt-8 p-4 bg-accent/10 border-l-4 border-accent italic text-sm">
                Holiday hours may vary. Give us a call to confirm!
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
