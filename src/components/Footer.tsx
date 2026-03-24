
export function Footer() {
  return (
    <footer className="py-12 border-t border-border bg-background">
      <div className="container px-6 mx-auto text-center">
        <div className="font-headline font-black text-2xl tracking-tight text-primary mb-4">
          PIONEER OVEN
        </div>
        <p className="text-muted-foreground text-sm mb-8">
          541 E Carr Ave, Cripple Creek, CO 80813 • (719) 555-0199
        </p>
        <div className="flex justify-center gap-8 text-xs font-bold uppercase tracking-widest text-muted-foreground/60 mb-8">
          <a href="#" className="hover:text-primary">Facebook</a>
          <a href="#" className="hover:text-primary">Instagram</a>
          <a href="#" className="hover:text-primary">Twitter</a>
        </div>
        <div className="text-[10px] text-muted-foreground/40 uppercase tracking-widest">
          © {new Date().getFullYear()} Pioneer Take & Bake Pizza. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
