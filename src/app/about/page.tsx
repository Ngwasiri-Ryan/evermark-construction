import { Card, CardContent, CardHeader } from "@/components/ui/card";
import Image from "next/image";
import { Award, Goal, Users, ShieldCheck } from "lucide-react";

const teamMembers = [
  { name: "John Doe", title: "Lead Architect", image: "https://placehold.co/400x400.png", hint: "male architect" },
  { name: "Jane Smith", title: "Project Manager", image: "https://placehold.co/400x400.png", hint: "female engineer" },
  { name: "Mike Johnson", title: "Lead Engineer", image: "https://placehold.co/400x400.png", hint: "male engineer" },
  { name: "Emily White", title: "Interior Designer", image: "https://placehold.co/400x400.png", hint: "female designer" },
];

const companyValues = [
    { icon: <ShieldCheck className="h-8 w-8 text-accent" />, title: "Integrity", description: "We uphold the highest standards of integrity in all of our actions." },
    { icon: <Users className="h-8 w-8 text-accent" />, title: "Teamwork", description: "We work together, across boundaries, to meet the needs of our customers." },
    { icon: <Award className="h-8 w-8 text-accent" />, title: "Quality", description: "We provide outstanding products and unsurpassed service that deliver premium value." },
    { icon: <Goal className="h-8 w-8 text-accent" />, title: "Commitment", description: "We are personally accountable for delivering on our commitments." },
];


export default function AboutPage() {
  return (
    <>
      <section className="bg-primary text-primary-foreground py-20">
        <div className="container max-w-7xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">About Evermark Construction</h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-primary-foreground/80">Building the future on a foundation of trust and quality.</p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container max-w-7xl">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 className="text-3xl font-bold font-headline text-primary mb-4">Our Mission & History</h2>
                    <p className="text-muted-foreground mb-4">
                        Founded over a decade ago, Evermark Construction started with a simple mission: to build structures that last generations. We believe in combining timeless craftsmanship with modern technology to deliver projects that are not only aesthetically pleasing but also structurally sound and sustainable.
                    </p>
                    <p className="text-muted-foreground">
                        Our journey began with small residential projects, and through a relentless commitment to quality and client satisfaction, we have grown into a leading construction firm capable of handling large-scale commercial and residential developments. Our history is built on every successful project and every satisfied client.
                    </p>
                </div>
                <div>
                    <Image src="https://placehold.co/600x400.png" alt="Company history" width={600} height={400} className="rounded-lg shadow-md" data-ai-hint="construction team meeting"/>
                </div>
            </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-secondary text-secondary-foreground">
        <div className="container max-w-7xl">
           <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold font-headline">Our Core Values</h2>
                <p className="mt-4 max-w-2xl mx-auto text-secondary-foreground/80">The principles that guide our work and define our company.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {companyValues.map(value => (
                    <div key={value.title} className="text-center p-6 bg-background/10 rounded-lg">
                        <div className="inline-block p-4 bg-accent/10 rounded-full mb-4">{value.icon}</div>
                        <h3 className="text-xl font-bold font-headline mb-2">{value.title}</h3>
                        <p className="text-secondary-foreground/80">{value.description}</p>
                    </div>
                ))}
            </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">Meet Our Team</h2>
            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
              The dedicated professionals behind our success.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {teamMembers.map((member) => (
              <Card key={member.name} className="text-center border-0 shadow-none">
                <CardHeader className="p-0">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={400}
                    height={400}
                    className="rounded-full w-40 h-40 mx-auto object-cover"
                    data-ai-hint={member.hint}
                  />
                </CardHeader>
                <CardContent className="mt-4">
                  <h3 className="text-lg font-bold font-headline">{member.name}</h3>
                  <p className="text-accent">{member.title}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
