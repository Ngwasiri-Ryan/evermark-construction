import ContactForm from "@/components/contact/ContactForm";
import { Mail, Phone, MapPin } from "lucide-react";
import Image from "next/image";

export default function ContactPage() {
  return (
    <>
      <section className="bg-primary text-primary-foreground py-20 md:py-32">
        <div className="container max-w-7xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">Get in Touch</h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-primary-foreground/80">
            We're here to answer your questions and start planning your next project.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container max-w-7xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-3xl font-bold font-headline text-primary">Contact Information</h2>
                <p className="text-muted-foreground mt-2 text-lg">Reach out to us via phone, email, or our contact form.</p>
              </div>
              <div className="space-y-6">
                 <a href="mailto:evermarkconstruction0@gmail.com" className="flex items-center gap-4 text-lg group">
                   <Mail className="h-6 w-6 text-accent"/>
                   <span className="group-hover:text-primary transition-colors">evermarkconstruction0@gmail.com</span>
                 </a>
                  <a href="tel:+237670933320" className="flex items-center gap-4 text-lg group">
                    <Phone className="h-6 w-6 text-accent"/>
                    <span className="group-hover:text-primary transition-colors">+237 670 933 320</span>
                  </a>
                  <div className="flex items-start gap-4 text-lg">
                    <MapPin className="h-6 w-6 text-accent mt-1 shrink-0"/>
                    <span>Cameroon, West Africa</span>
                  </div>
              </div>
              <div className="h-80 bg-muted rounded-lg overflow-hidden relative">
                 <Image src="https://picsum.photos/seed/15/600/400" layout="fill" objectFit="cover" alt="Map of Cameroon" data-ai-hint="world map" />
              </div>
            </div>

            <div className="lg:col-span-3">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}