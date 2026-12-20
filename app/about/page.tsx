import type { Metadata } from "next";
import { Shell } from "@/components/marketing/Shell";
import { PageHero, Grid3 } from "@/components/marketing/Bits";
export const metadata: Metadata = { title: "About" };
export default function About() {
  return (<Shell><PageHero eyebrow="About" title="We make paperwork stop being anyone's job." sub="ExtractEase exists because skilled people still spend hours retyping documents into systems. We turn those documents into structured data and agents that do the work." cta={false} />
    <Grid3 title="What we believe" items={[{ t: "Accuracy over speed", d: "A wrong value that looks right is worse than a blank. We return null instead of guessing." }, { t: "People stay in control", d: "Every result can be reviewed, corrected and traced to its source file." }, { t: "Pay for what runs", d: "No seat licenses or platform fees. Credits you use, nothing else." }]} /></Shell>);
}
