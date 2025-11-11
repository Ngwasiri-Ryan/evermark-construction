import Image from "next/image";
import { PenTool, Calculator, ClipboardList, HardHat } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const services = [
  {
    icon: <PenTool className="h-8 w-8 text-accent" />,
    title: "Drawing of Architectural Plans",
    description: "Our team of experienced architects crafts innovative and functional designs tailored to your unique needs. We transform your vision into detailed blueprints, ensuring every aspect of the design is both beautiful and practical. From initial sketches to final construction documents, we guide you through the entire process.",
    image: "https://picsum.photos/seed/16/600/400",
    hint: "architectural blueprints"
  },
  {
    icon: <Calculator className="h-8 w-8 text-accent" />,
    title: "Structural Calculations and Details",
    description: "Safety and stability are paramount. Our structural engineers perform rigorous calculations and develop detailed structural plans to ensure your building is sound, secure, and built to last. We utilize the latest software and adhere to strict building codes to guarantee structural integrity.",
    image: "https://picsum.photos/seed/17/600/400",
    hint: "structural engineering"
  },
  {
    icon: <ClipboardList className="h-8 w-8 text-accent" />,
    title: "Cost and Quantity Estimates",
    description: "We provide transparent and accurate cost and material quantity estimates to help you plan your budget effectively. Our detailed breakdowns prevent unexpected costs and ensure your project stays on financial track. We leverage our experience to provide realistic and comprehensive costings.",
    image: "https://picsum.photos/seed/18/600/400",
    hint: "construction budget"
  },
  {
    icon: <HardHat className="h-8 w-8 text-accent" />,
    title: "Site Supervision and Consultation",
    description: "Our expert supervisors oversee every phase of construction, ensuring the highest standards of quality and adherence to the architectural plans. We act as your eyes and ears on-site, managing timelines, coordinating trades, and resolving any issues that arise to deliver a flawless final product.",
    image: "https://picsum.photos/seed/19/600/400",
    hint: "construction site supervision"
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="bg-primary text-primary-foreground py-20 md:py-32">
        <div className="container max-w-7xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">Our Expertise</h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-primary-foreground/80">Comprehensive services for every stage of your construction project.</p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container max-w-7xl">
          <div className="space-y-20">
            {services.map((service, index) => (
              <div
                key={service.title}
                className={`grid md:grid-cols-2 gap-12 items-center`}
              >
                <div className={` ${index % 2 !== 0 ? "md:order-last" : ""}`}>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="bg-accent/10 p-3 rounded-full">{service.icon}</div>
                    <h2 className="text-3xl font-bold font-headline text-primary">{service.title}</h2>
                  </div>
                  <p className="text-muted-foreground text-lg">{service.description}</p>
                </div>
                <div className={`relative h-96 rounded-lg overflow-hidden shadow-lg ${index % 2 !== 0 ? "md:order-first" : ""}`}>
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    objectFit="cover"
                    data-ai-hint={service.hint}
                  />
                </div>
              </div>
            ))}
          </div>

           <div className="text-center mt-20">
                <h2 className="text-3xl font-bold font-headline text-primary mb-4">Ready to Start Your Project?</h2>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">Let's discuss how our expertise can bring your vision to life. Get in touch with us for a personalized quote.</p>
                <Button asChild size="lg">
                    <Link href="/quote">Request a Free Quote</Link>
                </Button>
            </div>
        </div>
      </section>
    </>
  );
}