import type { Metadata } from "next";
import { Shell } from "@/components/marketing/Shell";
import { PageHero } from "@/components/marketing/Bits";
export const metadata: Metadata = { title: "Documentation" };
const code = (s: string) => <pre className="overflow-x-auto rounded-lg bg-[#0b1020] p-5 font-mono text-[13px] leading-relaxed text-white/90">{s}</pre>;
export default function Docs() {
  return (
    <Shell>
      <PageHero eyebrow="Documentation" title="Get from document to data in minutes." cta={false} />
      <section className="bg-white"><div className="mx-auto max-w-4xl space-y-12 px-5 pb-24 sm:px-8 [&_h2]:text-3xl [&_h2]:font-medium [&_p]:mt-3 [&_p]:text-lg [&_p]:leading-8 [&_p]:text-ink/80">
        <div><h2>1. Create a workflow</h2><p>In your dashboard open <b>Workflows</b> and add the fields you want, such as <code>vendor</code>, <code>invoice_date</code> and <code>total</code>. Give each field a type (string, number, date, boolean) and an optional description to guide the model. Switch on <b>line items</b> to capture table rows.</p></div>
        <div><h2>2. Extract a document</h2><p>Open <b>Extract</b>, pick a workflow and upload a PDF, PNG, JPG or WebP file up to 10 MB. A successful run costs 1 credit and is saved to Documents; a failed run costs nothing.</p></div>
        <div><h2>3. Review and export</h2><p>Open any document to review values, correct them and download JSON or CSV.</p></div>
        <div><h2>REST API</h2><p>Authenticate with your session cookie (browser) or a Supabase access token, then POST multipart form data:</p>
          {code(`curl -X POST https://YOUR-DOMAIN/api/extract \\
  -H "Authorization: Bearer <supabase_access_token>" \\
  -F "schema_id=<workflow uuid>" \\
  -F "file=@invoice.pdf"`)}<p>Response: <code>{`{ "id": "…", "data": { … }, "credits_remaining": 49 }`}</code></p></div>
        <div><h2>Limits</h2><p>10 MB per file. Supported types: PDF, PNG, JPEG, WebP. Up to 40 fields per workflow.</p></div>
      </div></section>
    </Shell>
  );
}
