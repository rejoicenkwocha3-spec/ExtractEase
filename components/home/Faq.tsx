"use client";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";
export const HOME_FAQ = [
  ["How is an ExtractEase agent different from a chatbot or copilot?", "Chatbots and copilots assist a person. Agents complete the work end to end: reading inputs, applying your rules and producing structured decisions you can load into your systems. With review gates whenever you want one."],
  ["Where do the agents actually run?", "Agents run in the ExtractEase cloud. You upload documents in the app or call the API, and results are stored in your private workspace."],
  ["What stops an agent from doing the wrong thing?", "Output is validated against your schema, missing values come back as null rather than guesses, and every result is available for human review before you export it."],
  ["What happens when the agent is not sure?", "Uncertain or missing values are surfaced for review rather than silently filled in. Corrections you make are saved on the record."],
  ["What file types are supported?", "PDF, PNG, JPG and WebP files up to 10 MB each."],
  ["How does pricing work?", "Each extraction uses credits. Start with 50 free credits, then choose a plan when you need more. Credit balances never expire while your account is active."],
];
export function Faq({ items = HOME_FAQ, title = "What you might be wondering" }: { items?: string[][]; title?: string }) {
  const [o, setO] = useState(0);
  return (
    <section className="bg-paper">
      <div className="mx-auto grid max-w-page gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1.4fr] lg:px-12 lg:py-28">
        <div><div className="text-ink-muted">FAQ</div><div className="mt-6 flex h-[60px] w-[100px] items-center justify-center gap-3 rounded-full bg-[#171727]"><span className="h-3.5 w-2.5 rounded-full bg-white" /><span className="h-3.5 w-2.5 rounded-full bg-white" /></div><h2 className="h-section mt-8 !text-[44px]">{title}</h2></div>
        <div>{items.map(([q, a], i) => (
          <div key={q} className="border-b border-ink/20">
            <button onClick={() => setO(o === i ? -1 : i)} className="flex w-full items-center justify-between gap-6 py-6 text-left text-xl" aria-expanded={o === i}>{q}{o === i ? <Minus size={18} /> : <Plus size={18} />}</button>
            {o === i && <p className="animate-rise pb-7 text-lg leading-relaxed text-ink-muted">{a}</p>}
          </div>))}</div>
      </div>
    </section>
  );
}
