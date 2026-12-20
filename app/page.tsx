import { Shell } from "@/components/marketing/Shell";
import { Hero } from "@/components/home/Hero";
import { AgentTabs } from "@/components/home/AgentTabs";
import { ContextGraph } from "@/components/home/ContextGraph";
import { Compare } from "@/components/home/Compare";
import { Rulebook } from "@/components/home/Rulebook";
import { Loops } from "@/components/home/Loops";
import { Tribal } from "@/components/home/Tribal";
import { Connect } from "@/components/home/Connect";
import { UseCases } from "@/components/home/UseCases";
import { Integrations } from "@/components/home/Integrations";
import { Accuracy } from "@/components/home/Accuracy";
import { Security } from "@/components/home/Security";
import { Faq } from "@/components/home/Faq";

export default function Home() {
  return (
    <Shell>
      <Hero /><AgentTabs /><ContextGraph /><Compare /><Rulebook /><Loops /><Tribal /><Connect />
      <UseCases /><Integrations /><Accuracy /><Security /><Faq />
    </Shell>
  );
}
