import type { Metadata } from "next";
import { Shell } from "@/components/marketing/Shell";
import { PageHero, Prose } from "@/components/marketing/Bits";
export const metadata: Metadata = { title: "Data Processing Addendum" };
export default function Page() {
  return (<Shell cta={false}><PageHero title="Data Processing Addendum" cta={false} />
    <Prose>
      <p><i>Template placeholder: have this reviewed by qualified counsel and replaced with your final legal text before launch.</i></p>
      <h2>Scope</h2><p>This page describes how ExtractEase handles accounts, uploaded documents and extracted data.</p>
      <h2>Your data</h2><p>Documents you upload and the data extracted from them belong to you. We process them only to provide the service, and documents are sent to our AI provider solely to perform extraction.</p>
      <h2>Contact</h2><p>Questions: hello@extractease.com</p>
    </Prose></Shell>);
}
