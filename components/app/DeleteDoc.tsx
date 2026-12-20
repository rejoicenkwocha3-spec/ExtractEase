"use client";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
export function DeleteDoc({ id, path }: { id: string; path: string | null }) {
  const r = useRouter();
  async function del() {
    if (!confirm("Delete this document and its extracted data?")) return;
    const sb = createClient(); if (path) await sb.storage.from("documents").remove([path]);
    await sb.from("documents").delete().eq("id", id); r.replace("/dashboard/documents"); r.refresh();
  }
  return <button onClick={del} className="btn-outline !py-2 text-red-700">Delete</button>;
}
