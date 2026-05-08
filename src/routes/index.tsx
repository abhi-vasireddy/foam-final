import { createFileRoute } from "@tanstack/react-router";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Products } from "@/components/site/Products";
import { Industries } from "@/components/site/Industries";
import { Cinematic } from "@/components/site/Cinematic";
import { WhyUs } from "@/components/site/WhyUs";
import { LiveActivity } from "@/components/site/LiveActivity";
import { SampleOrder } from "@/components/site/SampleOrder";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { Cart } from "@/components/site/Cart";
import { FloatingWidgets } from "@/components/site/FloatingWidgets";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NovaFoam — Engineered Foam Solutions for Modern Industry" },
      { name: "description", content: "Precision-engineered polyurethane, memory, acoustic and industrial foams. Customizable density, color, thickness. Trusted by furniture, automotive, packaging and bedding leaders." },
      { property: "og:title", content: "NovaFoam — Engineered Foam Solutions" },
      { property: "og:description", content: "Precision. Durability. Performance. Customize and order premium foam at scale." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative">
      <SmoothScroll />
      <Nav />
      <Hero />
      <Products />
      <Industries />
      <Cinematic />
      <WhyUs />
      <LiveActivity />
      <SampleOrder />
      <Contact />
      <Footer />
      <Cart />
      <FloatingWidgets />
    </main>
  );
}
