export const POSTS = [
  { slug: "why-null-beats-a-guess", title: "Why a null beats a confident guess", date: "2026-05-02", read: "4 min",
    excerpt: "In document extraction, the dangerous error is the one that looks right.",
    body: ["Most extraction failures are not blank fields. They are fields that were filled with something plausible. A PO number pulled from the wrong box, a date read in the wrong format.", "ExtractEase is designed to return null when a value is not visibly present. A blank gets routed to a person; a wrong value gets posted to your ledger.", "Pair that with typed validation (numbers must be numbers, dates must be ISO dates) and the failure modes become visible, which is what makes a workflow safe to automate."] },
  { slug: "designing-an-extraction-schema", title: "How to design an extraction schema that survives real documents", date: "2026-05-16", read: "5 min",
    excerpt: "Start from what your downstream system needs, not from what the document contains.",
    body: ["Begin with the destination: which fields does your ERP or spreadsheet actually require? Those are your schema.", "Give each field a short description when the name alone is ambiguous. “Total” might mean subtotal or amount due; say which.", "Capture line items only when you need them. They cost nothing extra, but they make review slower."] },
  { slug: "from-20-percent-to-straight-through", title: "From 20% automation to straight-through processing", date: "2026-06-01", read: "6 min",
    excerpt: "Most teams plateau because exceptions are handled by hand and never fed back.",
    body: ["Rules-based automation handles the easy 20–40%. The rest stalls on edge cases that nobody wrote down.", "The way through is a loop: capture the exception, decide it once, store the rule, and let the next occurrence clear itself.", "That is the idea behind Rulebook, and why every correction you make in ExtractEase is saved on the record."] },
];
