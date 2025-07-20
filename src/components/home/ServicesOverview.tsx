import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PenTool, Calculator, ClipboardList, HardHat } from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: <PenTool className="h-10 w-10 text-accent" />,
    title: "Architectural Plans",
    description: "Creative and functional architectural designs tailored to your vision.",
  },
  {
    icon: <Calculator className="h-10 w-10 text-accent" />,
    title: "Structural Calculations",
    description: "Precise engineering calculations to ensure stability and safety.",
  },
  {
    icon: <ClipboardList className="h-10 w-10 text-accent" />,
    title: "Cost & Quantity Estimates",
    description: "Detailed cost analysis and material quantity estimation for your project.",
  },
  {
    icon: <HardHat className="h-10 w-10 text-accent" />,
    title: "Site Supervision",
    description: "Professional oversight to guarantee quality and adherence to plans.",
  },
];

export function ServicesOverview() {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">Our Services</h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            We provide a comprehensive range of construction services to bring your projects to life.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <Link href="/services" key={service.title}>
                <Card className="text-center h-full hover:shadow-lg hover:-translate-y-2 transition-transform duration-300">
                  <CardHeader>
                    <div className="mx-auto bg-accent/10 p-4 rounded-full w-fit">
                      {service.icon}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardTitle className="text-xl font-headline mb-2">{service.title}</CardTitle>
                    <p className="text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
