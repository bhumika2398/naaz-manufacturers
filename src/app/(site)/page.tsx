import { Capabilities } from "@/components/sections/Capabilities";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { PackagingSteps } from "@/components/sections/PackagingSteps";
import { ProcessStrip } from "@/components/sections/ProcessStrip";
import { QuoteCta } from "@/components/sections/QuoteCta";
import { ServicesCards } from "@/components/sections/ServicesCards";
import { WhyUs } from "@/components/sections/WhyUs";

/**
 * Home. Mostly light, with dark accents:
 * dark hero → white services → dark process strip → off-white capabilities → white packaging (3D)
 * → off-white samples → white why-us → orange CTA → dark footer.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesCards number="01" />
      <ProcessStrip number="02" />
      <Capabilities number="03" />
      <PackagingSteps number="04" />
      <Gallery number="05" />
      <WhyUs number="06" />
      <QuoteCta />
    </>
  );
}
