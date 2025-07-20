import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative h-[calc(100vh-4rem)] w-full">
      <Image
        src="https://placehold.co/1920x1080.png"
        alt="Construction site background"
        layout="fill"
        objectFit="cover"
        className="brightness-50"
        data-ai-hint="construction site"
      />
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white p-4">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-headline text-shadow-lg animate-fade-in-down">
          Evermark Construction
        </h1>
        <p className="mt-4 text-lg md:text-2xl max-w-2xl text-shadow animate-fade-in-up delay-200">
          If you dream it; We can build it.
        </p>
        <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90 animate-fade-in-up delay-400">
          <Link href="/quote">Request a Quote</Link>
        </Button>
      </div>
    </section>
  );
}
