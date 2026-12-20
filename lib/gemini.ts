import { z } from "zod";

export const FieldSchema = z.object({
  name: z.string().min(1).max(60),
  type: z.enum(["string", "number", "date", "boolean"]).default("string"),
  description: z.string().max(300).optional().default(""),
});
export type Field = z.infer<typeof FieldSchema>;
export const FieldsSchema = z.array(FieldSchema).min(1).max(40);

export const ACCEPTED = ["application/pdf", "image/png", "image/jpeg", "image/webp"];
export const MAX_BYTES = 10 * 1024 * 1024;

const typeMap = { string: "STRING", number: "NUMBER", date: "STRING", boolean: "BOOLEAN" } as const;
const key = (n: string) => n.trim().replace(/[^a-zA-Z0-9]+/g, "_").replace(/^_|_$/g, "").toLowerCase() || "field";

/** Calls Gemini with the document inline and a structured-output schema built from the user's fields. */
export async function extractWithGemini(opts: { base64: string; mimeType: string; fields: Field[]; lineItems: boolean }) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("AI extraction is not configured (missing GEMINI_API_KEY).");
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";

  const properties: Record<string, unknown> = {};
  opts.fields.forEach((f) => {
    properties[key(f.name)] = { type: typeMap[f.type], nullable: true,
      description: `${f.description || f.name}${f.type === "date" ? " (ISO 8601, YYYY-MM-DD)" : ""}` };
  });
  if (opts.lineItems) {
    properties["line_items"] = { type: "ARRAY", nullable: true, description: "Every row of the main table in the document.",
      items: { type: "OBJECT", properties: { description: { type: "STRING", nullable: true }, quantity: { type: "NUMBER", nullable: true },
        unit_price: { type: "NUMBER", nullable: true }, amount: { type: "NUMBER", nullable: true } } } };
  }
  const body = {
    systemInstruction: { parts: [{ text:
      "You are a precise document data-extraction engine. Extract only values that are visibly present in the document. " +
      "Never guess: return null when a value is absent or illegible. Copy numbers exactly; do not do arithmetic. Strip currency symbols from numbers." }] },
    contents: [{ role: "user", parts: [
      { inline_data: { mime_type: opts.mimeType, data: opts.base64 } },
      { text: "Extract the requested fields from this document." }] }],
    generationConfig: { temperature: 0, responseMimeType: "application/json",
      responseSchema: { type: "OBJECT", properties, required: Object.keys(properties).filter((k) => k !== "line_items") } },
  };
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey }, body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`AI provider error (${res.status}). ${(await res.text()).slice(0, 200)}`);
  const json = await res.json();
  const text: string | undefined = json?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error("The AI returned no content for this document.");
  let parsed: unknown;
  try { parsed = JSON.parse(text); } catch { throw new Error("The AI returned malformed data."); }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) throw new Error("Unexpected AI output shape.");
  // Deterministic post-validation: coerce types per the declared schema.
  const out: Record<string, unknown> = {};
  const raw = parsed as Record<string, unknown>;
  for (const f of opts.fields) {
    const v = raw[key(f.name)];
    if (v === null || v === undefined || v === "") { out[f.name] = null; continue; }
    if (f.type === "number") { const n = typeof v === "number" ? v : Number(String(v).replace(/[^0-9.\-]/g, "")); out[f.name] = Number.isFinite(n) ? n : null; }
    else if (f.type === "boolean") out[f.name] = v === true || v === "true";
    else out[f.name] = String(v);
  }
  if (opts.lineItems && Array.isArray(raw.line_items)) out["line_items"] = raw.line_items;
  return { data: out, model };
}
