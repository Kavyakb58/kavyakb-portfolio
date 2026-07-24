import Navbar from "@/components/layout/Navbar";
import Hero from "@/sections/resources/Hero";
// import Stats from "@/sections/resources/Stats";

import CategoryGrid from "@/sections/resources/CategoryGrid";

// import FeaturedResource from "@/sections/resources/FeaturedResource";
// import LatestResources from "@/sections/resources/LatestResources";
// import CTA from "@/sections/resources/CTA";

export default function ResourcesPage() {
  return (
    <>
    <Navbar />
      <Hero />
      {/* <Stats /> */}

      <CategoryGrid />
      {/* <FeaturedResource /> */}
      {/* <LatestResources /> */}
      {/* <CTA /> */}
    </>
  );
}