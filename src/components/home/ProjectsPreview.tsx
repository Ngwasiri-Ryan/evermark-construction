import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    title: "Modern Family Home",
    description: "A stunning residential property with contemporary design.",
    image: "https://picsum.photos/seed/1/600/400",
    hint: "modern house"
  },
  {
    title: "Commercial Office Complex",
    description: "State-of-the-art office spaces for growing businesses.",
    image: "https://picsum.photos/seed/2/600/400",
    hint: "office building"
  },
  {
    title: "Downtown Retail Store",
    description: "An inviting retail space in a bustling urban center.",
    image: "https://picsum.photos/seed/4/600/400",
    hint: "retail store"
  },
];

export function ProjectsPreview() {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">Latest Projects</h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground text-lg">
            Explore some of our recently completed and proudest work.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Card key={project.title} className="overflow-hidden group border-2 border-transparent hover:border-primary transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-2">
              <div className="relative h-60 w-full">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  objectFit="cover"
                  className="transition-transform duration-300 group-hover:scale-105"
                  data-ai-hint={project.hint}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                    <h3 className="text-xl font-bold font-headline text-white">{project.title}</h3>
                </div>
              </div>
              <CardContent className="p-6 bg-background">
                <p className="text-muted-foreground">{project.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="text-center mt-12">
          <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
            <Link href="/projects">View All Projects</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}