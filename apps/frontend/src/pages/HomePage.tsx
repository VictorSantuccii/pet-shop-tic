import { Hero } from "@/components/home/Hero";
import { ServiceBento } from "@/components/home/ServiceBento";
import { Testimonials } from "@/components/home/Testimonials";

export function HomePage() {
  return (
    <main>
      <Hero />
      <ServiceBento />
      <Testimonials />
    </main>
  );
}
