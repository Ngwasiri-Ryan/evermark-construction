import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

export function CtaBanner() {
  return (
    <section className="relative py-20 md:py-32 bg-secondary text-secondary-foreground overflow-hidden">
      <Image 
        src="https://picsum.photos/seed/30/1920/1080" 
        alt="Blueprint background" 
        layout="fill" 
        objectFit="cover" 
        className="opacity-10" 
        data-ai-hint="blueprint background"
      />
      <div className="container max-w-7xl text-center relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold font-headline">Let's Build Your Vision Together</h2>
        <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-secondary-foreground/80">
          Ready to turn your dream project into a reality? Contact us today for a free consultation and quote.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button asChild size="lg" variant="default" className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Link href="/quote">Get a Quote</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-primary text-primary bg-transparent hover:bg-primary hover:text-primary-foreground">
            <Link href="/contact">Contact Us</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}