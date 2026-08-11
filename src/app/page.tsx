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

export default function Home() {
  return (
    <>
      <Hero />
      <CapabilityGrid />
      <PebHighlight />
      <PebSpecs />
      <MaterialsSolutions />
      <ExecutionStats />
      <DeliveryRoadmap />
      <WarehousingHighlight />
      <WhyPartner />
      <ContactCta />
    </>
  );
}
