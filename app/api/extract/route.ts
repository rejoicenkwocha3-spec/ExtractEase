import { NextResponse, type NextRequest } from "next/server";
import { createClient as createJs } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";
import { ACCEPTED, MAX_BYTES, FieldsSchema, extractWithGemini } from "@/lib/gemini";
import { CREDITS_PER_EXTRACTION } from "@/lib/plans";

export const runtime = "nodejs";
export const maxDuration = 120;
const err = (m: string, s: number) => NextResponse.json({ error: m }, { status: s });

export async function POST(req: NextRequest) {
  // Auth: session cookie (app) or Bearer access token (API use). RLS applies either way.
  const bearer = req.headers.get("authorization")?.replace(/^Bearer /i, "");
  const sb = bearer
    ? createJs(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { global: { headers: { Authorization: `Bearer ${bearer}` } }, auth: { persistSession: false } })
    : await createClient();
  const { data: { user } } = await sb.auth.getUser(bearer);
  if (!user) return err("Not signed in.", 401);

  let form: FormData;
  try { form = await req.formData(); } catch { return err("Expected multipart form data.", 400); }
  const file = form.get("file"); const schemaId = String(form.get("schema_id") || "");
  if (!(file instanceof File)) return err("Attach a file.", 400);
  if (!ACCEPTED.includes(file.type)) return err("Unsupported file type. Use PDF, PNG, JPG or WebP.", 415);
  if (file.size > MAX_BYTES) return err("File is larger than 10 MB.", 413);
  if (file.size === 0) return err("File is empty.", 400);

  const { data: schema } = await sb.from("schemas").select("*").eq("id", schemaId).maybeSingle();
  if (!schema) return err("Workflow not found.", 404);
  const parsed = FieldsSchema.safeParse(schema.fields);
  if (!parsed.success) return err("This workflow has no valid fields. Edit it and add at least one field.", 422);

  const { data: profile } = await sb.from("profiles").select("credits").eq("id", user.id).single();
  if (!profile || profile.credits < CREDITS_PER_EXTRACTION) return err("You are out of credits. Upgrade your plan on the Billing page.", 402);

  const buf = Buffer.from(await file.arrayBuffer());
  const safe = file.name.replace(/[^\w.\-]+/g, "_").slice(-80);
  const path = `${user.id}/${Date.now()}-${safe}`;
  const up = await sb.storage.from("documents").upload(path, buf, { contentType: file.type });
  const { data: doc, error: insErr } = await sb.from("documents").insert({
    user_id: user.id, schema_id: schema.id, schema_name: schema.name, file_name: file.name, mime_type: file.type,
    size_bytes: file.size, storage_path: up.error ? null : path, status: "processing",
  }).select("id").single();
  if (insErr || !doc) return err("Could not save the document record.", 500);

  try {
    const { data, model } = await extractWithGemini({ base64: buf.toString("base64"), mimeType: file.type, fields: parsed.data, lineItems: !!schema.line_items });
    const { data: remaining, error: spendErr } = await sb.rpc("spend_credits", { p_amount: CREDITS_PER_EXTRACTION, p_note: `Extraction: ${file.name}` });
    if (spendErr) {
      await sb.from("documents").update({ status: "failed", error: "Insufficient credits." }).eq("id", doc.id);
      return err("You are out of credits. Upgrade your plan on the Billing page.", 402);
    }
    await sb.from("documents").update({ status: "completed", result: data, model, credits_used: CREDITS_PER_EXTRACTION }).eq("id", doc.id);
    return NextResponse.json({ id: doc.id, data, credits_remaining: remaining });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Extraction failed.";
    await sb.from("documents").update({ status: "failed", error: message }).eq("id", doc.id);
    return NextResponse.json({ error: message, id: doc.id }, { status: 502 }); // no credit charged
  }
}
