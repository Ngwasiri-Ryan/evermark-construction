"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";

const testimonials = [
  {
    name: "John & Jane Doe",
    title: "Homeowners",
    quote: "Evermark Construction turned our dream home into a reality. Their attention to detail and professionalism were outstanding from start to finish. We couldn't be happier!",
    image: "https://picsum.photos/seed/20/100/100",
    hint: "happy couple"
  },
  {
    name: "Mike Ross",
    title: "Business Owner",
    quote: "The team at Evermark built our new office space on time and within budget. Their communication was excellent, and the quality of work is top-notch. Highly recommended.",
    image: "https://picsum.photos/seed/21/100/100",
    hint: "smiling businessman"
  },
  {
    name: "Sarah Lee",
    title: "Investor",
    quote: "I've worked with many construction companies, and Evermark stands out for their integrity and commitment to quality. They are a reliable partner for any construction project.",
    image: "https://picsum.photos/seed/22/100/100",
    hint: "professional woman"
  },
    {
    name: "David Chen",
    title: "Architect",
    quote: "A truly collaborative and skilled team. Evermark's execution of our complex architectural designs was flawless. Their craftsmanship is second to none.",
    image: "https://picsum.photos/seed/23/100/100",
    hint: "male architect"
  },
];

export function Testimonials() {
  return (
    <section className="py-16 lg:py-24 bg-secondary text-secondary-foreground">
      <div className="container max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">What Our Clients Say</h2>
          <p className="mt-4 max-w-2xl mx-auto text-secondary-foreground/80 text-lg">
            Real stories from satisfied clients who trusted us with their vision.
          </p>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-5xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2">
                <div className="p-4">
                  <Card className="bg-background/80 text-foreground shadow-lg backdrop-blur-sm border-white/20 h-full">
                    <CardContent className="flex flex-col items-center text-center p-8">
                       <Image
                          src={testimonial.image}
                          alt={testimonial.name}
                          width={80}
                          height={80}
                          className="rounded-full mb-4 border-4 border-accent/50"
                          data-ai-hint={testimonial.hint}
                        />
                      <p className="text-muted-foreground italic mb-4 text-base">"{testimonial.quote}"</p>
                      <h3 className="font-bold font-headline text-lg">{testimonial.name}</h3>
                      <p className="text-sm text-accent">{testimonial.title}</p>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden xl:flex" />
          <CarouselNext className="hidden xl:flex" />
        </Carousel>
      </div>
    </section>
  );
}