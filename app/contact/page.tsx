import type { Metadata } from "next";
import { Shell } from "@/components/marketing/Shell";
import { PageHero } from "@/components/marketing/Bits";
import { CONTACT } from "@/lib/site";
export const metadata: Metadata = { title: "Contact" };
export default function Contact() {
  return (<Shell cta={false}><PageHero eyebrow="Contact" title="Get in touch." sub="Questions about plans, volumes or your workflow? Email us and we will reply within one business day." cta={false} />
    <section className="bg-white"><div className="mx-auto max-w-page px-5 pb-28 sm:px-8 lg:px-12"><a href={`mailto:${CONTACT.email}`} className="btn-primary px-7 py-4 text-lg">{CONTACT.email}</a></div></section></Shell>);
}
