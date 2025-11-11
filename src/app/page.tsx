import { Hero } from "@/components/home/Hero";
import { ProjectsPreview } from "@/components/home/ProjectsPreview";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { Stats } from "@/components/home/Stats";
import { Testimonials } from "@/components/home/Testimonials";
import { CtaBanner } from "@/components/home/CtaBanner";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <ServicesOverview />
      <Stats />
      <ProjectsPreview />
      <Testimonials />
      <CtaBanner />
    </div>
  );
}