"use client";

import { Phone, Mail, Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useEffect, useRef, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { processContactInquiry } from "@/ai/flows/contact-flow";


// This should match COMPANY_EMAIL in contact-flow.ts
const COMPANY_EMAIL = "sudipmanandhar2560@gmail.com";

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      subject: formData.get("subject") as string,
      message: formData.get("message") as string,
    };

    try {
      const result = await processContactInquiry(data);
      setIsSubmitted(true);
      toast({
        title: "Message Received",
        description: result.confirmationMessage,
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Something went wrong. Please try calling us instead.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="order" ref={sectionRef} className="py-24 bg-card/30">
      <div className="container px-6 mx-auto">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div className="scroll-reveal">
              <h2 className="text-4xl md:text-5xl font-black text-primary mb-6 uppercase tracking-tighter">Get Your Pizza</h2>
              <p className="text-xl font-headline mb-10 leading-relaxed italic">
                Ready to taste the difference? Give us a call to place your order for pickup or drop us a line with any questions.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary text-primary-foreground flex items-center justify-center rounded-sm shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold uppercase tracking-widest text-xs text-muted-foreground mb-1">Call To Order</h3>
                    <a href="tel:7195550199" className="text-3xl font-black text-primary hover:text-accent transition-colors">
                      (719) 555-0199
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent text-accent-foreground flex items-center justify-center rounded-sm shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold uppercase tracking-widest text-xs text-muted-foreground mb-1">General Inquiries</h3>
                    <p className="text-2xl font-bold font-headline">{COMPANY_EMAIL}</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-8 border-2 border-primary/20 bg-background/50 rounded-sm italic">
                <p className="text-muted-foreground">
                  "I started Pioneer Oven to bring families back to the dinner table with the smell of fresh pizza baking in the oven. It's about taking a moment, slowing down, and enjoying something real."
                </p>
                <p className="mt-4 font-bold">— Proprietor, Pioneer Oven</p>
              </div>
            </div>

            <div className="scroll-reveal" style={{ transitionDelay: "200ms" }}>
              <div className="bg-white p-10 shadow-xl rustic-border min-h-[500px] flex flex-col justify-center">
                {isSubmitted ? (
                  <div className="text-center py-12 animate-fade-in">
                    <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h3 className="text-3xl font-headline font-black mb-4 uppercase">Message Sent!</h3>
                    <p className="text-muted-foreground mb-8 italic">
                      Thanks for reaching out. We've received your inquiry at hello@pioneeroven.com and we'll get back to you shortly.
                    </p>
                    <Button onClick={() => setIsSubmitted(false)} variant="outline" className="rounded-none border-primary text-primary font-bold">
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <>
                    <h3 className="text-2xl font-headline font-black mb-8 border-b border-border pb-4 uppercase tracking-tight">Drop Us A Line</h3>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="name" className="uppercase tracking-widest text-[10px] font-bold">Your Name</Label>
                          <Input name="name" id="name" required className="rounded-none border-primary/20 focus-visible:ring-accent" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email" className="uppercase tracking-widest text-[10px] font-bold">Your Email</Label>
                          <Input name="email" id="email" type="email" required className="rounded-none border-primary/20 focus-visible:ring-accent" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="subject" className="uppercase tracking-widest text-[10px] font-bold">Subject</Label>
                        <Input name="subject" id="subject" required className="rounded-none border-primary/20 focus-visible:ring-accent" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="message" className="uppercase tracking-widest text-[10px] font-bold">How can we help?</Label>
                        <Textarea name="message" id="message" required className="min-h-[150px] rounded-none border-primary/20 focus-visible:ring-accent" />
                      </div>
                      <Button type="submit" disabled={isSubmitting} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-black uppercase tracking-widest py-6 rounded-none h-auto transition-all">
                        {isSubmitting ? "Sending..." : (
                          <>
                            <Send className="w-4 h-4 mr-2" />
                            Send Message
                          </>
                        )}
                      </Button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
