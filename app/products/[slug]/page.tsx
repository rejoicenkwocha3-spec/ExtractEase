import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Shell } from "@/components/marketing/Shell";
import { PageHero, Grid3, Steps } from "@/components/marketing/Bits";

const P: Record<string, { name: string; eyebrow: string; h: string; sub: string; feats: { t: string; d: string }[]; steps: { t: string; d: string }[] }> = {
  agents: { name: "Extraction Agents", eyebrow: "Product / Agents", h: "Agents that run the document work end to end.", sub: "Define the job once: which documents, which fields, which rules. Agents read each document, apply your schema and return decisions you can review and export.",
    feats: [{ t: "Schema-driven", d: "Describe the fields you need. Output always matches the structure you defined." }, { t: "Review built in", d: "Open any result, correct values and keep the corrected version on the record." }, { t: "Usage you can see", d: "Every run and credit is logged to your ledger." }],
    steps: [{ t: "Define", d: "Create a workflow with the fields you need." }, { t: "Run", d: "Upload documents or call the API." }, { t: "Review", d: "Check and correct results." }, { t: "Export", d: "Download JSON or CSV." }] },
  rulebook: { name: "Rulebook", eyebrow: "Product / Rulebook", h: "Governed business rules, cited to their source.", sub: "Rulebook is where policies, procedures and tribal knowledge become explicit rules your agents can follow and your auditors can trace.",
    feats: [{ t: "Import your documentation", d: "Start from SOPs, policies and instructions." }, { t: "Parsed into rules", d: "Each rule keeps a link to the passage it came from." }, { t: "Approve before it runs", d: "Nothing becomes a rule until a person approves it." }],
    steps: [{ t: "Import", d: "Bring in the source documents." }, { t: "Parse", d: "Rules are proposed from the text." }, { t: "Approve", d: "Accept, edit or reject each rule." }, { t: "Apply", d: "Agents decide from approved rules." }] },
  "data-extraction": { name: "Data Extraction", eyebrow: "Product / Data Extraction", h: "Structured data from PDFs and images.", sub: "Upload a document, choose a schema, and get typed, validated fields back, in the app today and through the API.",
    feats: [{ t: "PDFs and images", d: "PDF, PNG, JPG and WebP up to 10 MB." }, { t: "Typed output", d: "Numbers, dates and booleans are coerced and checked after extraction." }, { t: "Line items", d: "Capture every row of the main table when you need it." }],
    steps: [{ t: "Upload", d: "Drop in a document." }, { t: "Choose schema", d: "Pick or create the fields." }, { t: "Extract", d: "Get structured data in seconds." }, { t: "Export", d: "JSON or CSV." }] },
  integrations: { name: "Integrations", eyebrow: "Product / Integrations", h: "Feed the systems you already run.", sub: "Results export as standard JSON and CSV, ready for your ERP, accounting or data tools' import features, or for your own scripts.",
    feats: [{ t: "JSON & CSV", d: "Standard formats every system can ingest." }, { t: "REST API", d: "Call the extraction endpoint from your own workflows." }, { t: "Native connectors", d: "Direct ERP and inbox connectors are on the roadmap." }],
    steps: [{ t: "Extract", d: "Run your documents." }, { t: "Export", d: "Download results." }, { t: "Import", d: "Use your system's importer." }, { t: "Automate", d: "Script it through the API." }] },
};
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(P).map((slug) => ({ slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { return { title: P[(await params).slug]?.name }; }
export default async function Product({ params }: { params: Promise<{ slug: string }> }) {
  const p = P[(await params).slug]; if (!p) notFound();
  return (<Shell><PageHero eyebrow={p.eyebrow} title={p.h} sub={p.sub} /><Grid3 title={`Why ${p.name}`} items={p.feats} /><Steps title="How it works" items={p.steps} /></Shell>);
}
