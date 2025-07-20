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
    image: "https://placehold.co/100x100.png",
    hint: "happy couple"
  },
  {
    name: "Mike Ross",
    title: "Business Owner",
    quote: "The team at Evermark built our new office space on time and within budget. Their communication was excellent, and the quality of work is top-notch. Highly recommended.",
    image: "https://placehold.co/100x100.png",
    hint: "smiling businessman"
  },
  {
    name: "Sarah Lee",
    title: "Investor",
    quote: "I've worked with many construction companies, and Evermark stands out for their integrity and commitment to quality. They are a reliable partner for any construction project.",
    image: "https://placehold.co/100x100.png",
    hint: "professional woman"
  },
];

export function Testimonials() {
  return (
    <section className="py-16 lg:py-24 bg-secondary text-secondary-foreground">
      <div className="container max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">What Our Clients Say</h2>
          <p className="mt-4 max-w-2xl mx-auto text-secondary-foreground/80">
            Real stories from satisfied clients who trusted us with their vision.
          </p>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/1">
                <div className="p-1">
                  <Card className="bg-background text-foreground">
                    <CardContent className="flex flex-col items-center text-center p-8">
                       <Image
                          src={testimonial.image}
                          alt={testimonial.name}
                          width={80}
                          height={80}
                          className="rounded-full mb-4"
                          data-ai-hint={testimonial.hint}
                        />
                      <p className="text-muted-foreground italic mb-4">"{testimonial.quote}"</p>
                      <h3 className="font-bold font-headline text-lg">{testimonial.name}</h3>
                      <p className="text-sm text-accent">{testimonial.title}</p>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  );
}
