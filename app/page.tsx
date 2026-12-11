import { CryoHero3D } from "@/components/CryoHero3D";
import { CategoryBento } from "@/components/CategoryBento";
import { SolutionsHub } from "@/components/SolutionsHub";
import { PerspirexMatcher } from "@/components/PerspirexMatcher";
import { ClinicalTrustBand } from "@/components/ClinicalTrustBand";

export default function HomePage() {
  return (
    <>
      <CryoHero3D />
      <CategoryBento />
      <SolutionsHub />
      <PerspirexMatcher />
      <ClinicalTrustBand />
    </>
  );
}
