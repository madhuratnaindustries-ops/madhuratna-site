import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { CapabilityGrid } from "@/components/home/CapabilityGrid";
import { PebHighlight } from "@/components/home/PebHighlight";
import { PebSpecs } from "@/components/home/PebSpecs";
import { MaterialsSolutions } from "@/components/home/MaterialsSolutions";
import { ExecutionStats } from "@/components/home/ExecutionStats";
import { DeliveryRoadmap } from "@/components/home/DeliveryRoadmap";
import { WarehousingHighlight } from "@/components/home/WarehousingHighlight";
import { WhyPartner } from "@/components/home/WhyPartner";
import { ContactCta } from "@/components/home/ContactCta";
import { getSiteSettings } from "@/lib/firebase/settings";
import { getSiteImages } from "@/lib/firebase/site-images";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function Home() {
  const [settings, images] = await Promise.all([
    getSiteSettings(),
    getSiteImages(),
  ]);

  return (
    <>
      <Hero settings={settings} image={images["home-hero"]} />
      <CapabilityGrid />
      <PebHighlight image={images["home-peb-highlight"]} />
      <PebSpecs image={images["home-peb-specs"]} />
      <MaterialsSolutions />
      <ExecutionStats settings={settings} />
      <DeliveryRoadmap />
      <WarehousingHighlight
        settings={settings}
        image={images["home-warehousing"]}
      />
      <WhyPartner settings={settings} />
      <ContactCta settings={settings} />
    </>
  );
}
