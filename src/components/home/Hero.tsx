import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown } from "lucide-react";

export function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center">
      <Image
        src="https://picsum.photos/seed/9/1920/1080"
        alt="Construction site background"
        layout="fill"
        objectFit="cover"
        className="brightness-[.4]"
        priority
        data-ai-hint="construction site"
      />
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white p-4">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-headline text-shadow-lg animate-fade-in-down">
          Evermark Construction
        </h1>
        <p className="mt-4 text-lg md:text-2xl max-w-3xl text-shadow animate-fade-in-up delay-200">
          If you dream it; We can build it.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 animate-fade-in-up delay-400">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 transform transition-transform hover:scale-105">
              <Link href="/quote">Request a Quote</Link>
            </Button>
             <Button asChild size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-primary transition-colors">
              <Link href="/projects">View Our Work</Link>
            </Button>
        </div>
      </div>
       <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 animate-bounce">
          <ArrowDown className="w-8 h-8 text-white" />
       </div>
    </section>
  );
}