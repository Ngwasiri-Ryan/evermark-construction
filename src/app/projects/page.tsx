"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

const allProjects = [
  { category: "Residential", title: "Modern Family Home", image: "https://placehold.co/600x400.png", hint: "modern house" },
  { category: "Commercial", title: "Downtown Office Complex", image: "https://placehold.co/600x400.png", hint: "office building" },
  { category: "Residential", title: "Lakeside Villa", image: "https://placehold.co/600x400.png", hint: "luxury villa" },
  { category: "Retail", title: "City Center Boutique", image: "https://placehold.co/600x400.png", hint: "retail store" },
  { category: "Commercial", title: "Tech Park Campus", image: "https://placehold.co/600x400.png", hint: "corporate campus" },
  { category: "Residential", title: "Suburban Townhouses", image: "https://placehold.co/600x400.png", hint: "townhouses" },
  { category: "Retail", title: "Shopping Mall Extension", image: "https://placehold.co/600x400.png", hint: "shopping mall" },
  { category: "Commercial", title: "Skyscraper Hotel", image: "https://placehold.co/600x400.png", hint: "modern hotel" },
];

const categories = ["All", "Residential", "Commercial", "Retail"];

export default function ProjectsPage() {
  const [filter, setFilter] = useState("All");

  const filteredProjects =
    filter === "All"
      ? allProjects
      : allProjects.filter((p) => p.category === filter);

  return (
    <>
      <section className="bg-primary text-primary-foreground py-20">
        <div className="container max-w-7xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">Our Portfolio</h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-primary-foreground/80">
            A showcase of our commitment to quality, craftsmanship, and innovation.
          </p>
        </div>
      </section>
      <section className="py-16 lg:py-24">
        <div className="container max-w-7xl">
          <div className="flex justify-center flex-wrap gap-2 mb-12">
            {categories.map((category) => (
              <Button
                key={category}
                variant={filter === category ? "default" : "outline"}
                onClick={() => setFilter(category)}
                className="capitalize"
              >
                {category}
              </Button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <Card key={`${project.title}-${index}`} className="overflow-hidden group">
                 <div className="relative h-60 w-full">
                    <Image
                    src={project.image}
                    alt={project.title}
                    layout="fill"
                    objectFit="cover"
                    className="transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint={project.hint}
                    />
                 </div>
                <CardContent className="p-6">
                  <p className="text-sm text-accent font-semibold mb-1">{project.category}</p>
                  <h3 className="text-xl font-bold font-headline">{project.title}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
