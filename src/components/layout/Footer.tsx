import Link from "next/link";
import { Building2, Mail, Phone, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const navLinks = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
  { href: "/quote", label: "Request a Quote" },
];

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container py-12 lg:py-20 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Building2 className="h-8 w-8 text-accent" />
              <span className="text-2xl font-bold font-headline">Evermark</span>
            </Link>
            <p className="text-sm text-primary-foreground/80">
              Building the future, one project at a time. If you dream it, we can build it.
            </p>
            <div className="flex space-x-4 mt-6">
                <a href="#" className="text-primary-foreground/80 hover:text-accent transition-colors"><Facebook /></a>
                <a href="#" className="text-primary-foreground/80 hover:text-accent transition-colors"><Twitter /></a>
                <a href="#" className="text-primary-foreground/80 hover:text-accent transition-colors"><Instagram /></a>
                <a href="#" className="text-primary-foreground/80 hover:text-accent transition-colors"><Linkedin /></a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold font-headline mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/80 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold font-headline mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
                <li><Link href="/services" className="hover:text-accent transition-colors">Architectural Plans</Link></li>
                <li><Link href="/services" className="hover:text-accent transition-colors">Structural Calculations</Link></li>
                <li><Link href="/services" className="hover:text-accent transition-colors">Cost Estimates</Link></li>
                <li><Link href="/services" className="hover:text-accent transition-colors">Site Supervision</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold font-headline mb-4">Contact Us</h3>
            <div className="space-y-3 text-sm text-primary-foreground/80">
               <a href="mailto:evermarkconstruction0@gmail.com" className="flex items-center gap-2 hover:text-accent transition-colors">
                 <Mail className="h-4 w-4"/>
                 evermarkconstruction0@gmail.com
               </a>
                <a href="tel:+237670933320" className="flex items-center gap-2 hover:text-accent transition-colors">
                  <Phone className="h-4 w-4"/>
                  +237 670 933 320
                </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/20 text-center text-sm text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} Evermark Construction. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}