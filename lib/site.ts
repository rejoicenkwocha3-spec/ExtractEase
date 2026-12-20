export const BRAND = "ExtractEase";
export const CONTACT = { email: "hello@extractease.com", phone: "", address: "" };

export const NAV = {
  products: [
    { href: "/products/agents", title: "Extraction Agents", desc: "Agents that run your document workflows end to end" },
    { href: "/products/rulebook", title: "Rulebook", desc: "Governed business rules, traced to their source" },
    { href: "/products/data-extraction", title: "Data Extraction", desc: "Structured data from PDFs and images, via UI or API" },
    { href: "/products/integrations", title: "Integrations", desc: "Push results into your ERP, inbox and storage" },
    { href: "/pricing", title: "Pricing", desc: "Pay for what runs. Nothing else" },
  ],
  solutions: [
    { href: "/solutions/accounts-payable", title: "Accounts Payable" },
    { href: "/solutions/order-management", title: "Order Management" },
    { href: "/solutions/logistics", title: "Logistics" },
    { href: "/solutions/healthcare", title: "Healthcare" },
    { href: "/solutions/erp-integration", title: "ERP Integration" },
  ],
  resources: [
    { href: "/docs", title: "Documentation" },
    { href: "/blog", title: "Blog" },
    { href: "/free-ai-tools", title: "Free AI Tools" },
    { href: "/about", title: "About" },
    { href: "/contact", title: "Contact" },
  ],
};

export const FOOTER = [
  { title: "Products", links: [["Extraction Agents", "/products/agents"], ["Rulebook", "/products/rulebook"], ["Data Extraction", "/products/data-extraction"], ["Integrations", "/products/integrations"], ["Pricing", "/pricing"]] },
  { title: "Solutions", links: NAV.solutions.map((s) => [s.title, s.href]) },
  { title: "Resources", links: [["Documentation", "/docs"], ["Blog", "/blog"], ["Free AI Tools", "/free-ai-tools"], ["Use cases", "/customers"], ["About", "/about"]] },
  { title: "Company", links: [["Contact", "/contact"], ["Sign in", "/login"], ["Get started", "/signup"]] },
];

export interface Solution {
  slug: string; name: string; eyebrow: string; headline: string; sub: string;
  fields: string[]; steps: { t: string; d: string }[]; outcomes: { t: string; d: string }[];
  sample: { title: string; rows: [string, string][] };
}
export const SOLUTIONS: Solution[] = [
  { slug: "accounts-payable", name: "Accounts Payable", eyebrow: "Solution / 01", headline: "Invoices in. Coded, matched and ready to post.",
    sub: "Read every invoice that lands in your inbox, pull the header and line items, and hand clean records to your accounting system, with an exception queue for what needs eyes.",
    fields: ["Vendor", "Invoice number", "Invoice date", "Due date", "Currency", "Subtotal", "Tax", "Total", "Line items", "PO number"],
    steps: [{ t: "Capture", d: "Upload invoices or forward them from a mailbox. PDFs, scans and photos all work." }, { t: "Extract", d: "ExtractEase reads headers and every line item into your schema, with a value for each field or an explicit null." }, { t: "Review", d: "Low-confidence or incomplete invoices are routed to a review queue instead of being guessed at." }, { t: "Export", d: "Download JSON or CSV, or call the API from your own posting workflow." }],
    outcomes: [{ t: "No re-keying", d: "Header and line data arrive as structured fields, not as a PDF to type from." }, { t: "Consistent formats", d: "Dates, currencies and numbers are normalised the same way every time." }, { t: "Fewer chase emails", d: "Missing fields are flagged at intake, not at month-end." }],
    sample: { title: "Invoice · INV-20418", rows: [["Vendor", "Northwind Supplies"], ["Invoice date", "2026-05-14"], ["Due date", "2026-06-13"], ["Total", "4,820.00"], ["PO number", "PO-77310"]] } },
  { slug: "order-management", name: "Order Management", eyebrow: "Solution / 02", headline: "Purchase orders from any format, entered once.",
    sub: "Customers send orders as PDFs, spreadsheets in email bodies and scans. ExtractEase turns each one into a clean order record your team can confirm and release.",
    fields: ["Customer", "PO number", "Order date", "Requested delivery", "Ship-to address", "Item code", "Quantity", "Unit price", "Total"],
    steps: [{ t: "Receive", d: "Drop customer orders into a workspace as they arrive." }, { t: "Extract", d: "Order header, ship-to and each line pulled into structured fields." }, { t: "Validate", d: "Missing quantities or unreadable item codes are flagged for a human." }, { t: "Release", d: "Export to your order system through CSV or API." }],
    outcomes: [{ t: "Faster order cycle", d: "Orders are ready to confirm minutes after they arrive." }, { t: "Fewer entry errors", d: "Values are read from the document, not retyped." }, { t: "Any customer format", d: "No per-customer templates to build or maintain." }],
    sample: { title: "Purchase order · PO-55231", rows: [["Customer", "Harbor Foods Ltd"], ["Order date", "2026-06-02"], ["Delivery", "2026-06-09"], ["Line items", "14"], ["Total", "12,406.50"]] } },
  { slug: "logistics", name: "Logistics", eyebrow: "Solution / 03", headline: "Bills of lading, PODs and freight invoices, read automatically.",
    sub: "Shipping paperwork is high volume and rarely uniform. Extract shipment references, parties, weights and charges so audits and reconciliations stop being manual.",
    fields: ["Shipment ID", "Carrier", "Origin", "Destination", "Weight", "Pieces", "Freight charge", "Delivery date", "Signed by"],
    steps: [{ t: "Collect", d: "Upload BOLs, PODs and carrier invoices from any source." }, { t: "Extract", d: "Shipment references, parties and charges become structured data." }, { t: "Compare", d: "Export rows and reconcile against rate cards in your own tools." }, { t: "Resolve", d: "Route mismatches to the person who owns them." }],
    outcomes: [{ t: "Audit-ready", d: "Every extraction is stored with its source file and timestamp." }, { t: "Catch overcharges", d: "Charges arrive as numbers you can compare, not text you must read." }, { t: "Scales with volume", d: "Pay per document processed." }],
    sample: { title: "Freight invoice · FRT-9921", rows: [["Carrier", "Meridian Freight"], ["Origin", "Rotterdam, NL"], ["Destination", "Lagos, NG"], ["Weight", "1,240 kg"], ["Freight charge", "3,180.00"]] } },
  { slug: "healthcare", name: "Healthcare", eyebrow: "Solution / 04", headline: "Clinical and billing documents, turned into usable records.",
    sub: "Claims, referrals, purchase orders and explanation-of-benefits arrive as paper and PDFs. Extract the fields your revenue-cycle and supply teams actually need.",
    fields: ["Patient reference", "Provider", "Date of service", "Procedure code", "Billed amount", "Payer", "Claim number", "Denial reason"],
    steps: [{ t: "Intake", d: "Upload scanned forms and PDFs from your workflow." }, { t: "Extract", d: "Identifiers, codes and amounts captured into your schema." }, { t: "Review", d: "Staff confirm anything the model flags as uncertain." }, { t: "Hand off", d: "Export to your billing or inventory process." }],
    outcomes: [{ t: "Less manual keying", d: "Staff verify records instead of typing them." }, { t: "Traceable", d: "Each record links to its source document." }, { t: "Human in the loop", d: "Uncertain values are surfaced, not hidden." }],
    sample: { title: "Claim · CLM-30077", rows: [["Provider", "Riverside Clinic"], ["Date of service", "2026-04-22"], ["Procedure code", "99213"], ["Billed amount", "185.00"], ["Payer", "Acme Health"]] } },
  { slug: "erp-integration", name: "ERP Integration", eyebrow: "Solution / 05", headline: "Clean document data for the systems that run your business.",
    sub: "Your ERP is only as good as what goes into it. ExtractEase produces validated, consistently formatted records you can load through its import tools or your own integration.",
    fields: ["Vendor / customer", "Document type", "Reference numbers", "Dates", "Amounts", "Line items", "Tax", "Currency"],
    steps: [{ t: "Define", d: "Create a schema that mirrors the fields your ERP expects." }, { t: "Extract", d: "Run documents through the schema in the app or via API." }, { t: "Validate", d: "Types are enforced: numbers are numbers and dates are ISO dates." }, { t: "Load", d: "Export JSON/CSV and import with your ERP's standard tools." }],
    outcomes: [{ t: "Schema-first", d: "Output always matches the structure you defined." }, { t: "Typed values", d: "Numbers, dates and booleans are coerced and checked." }, { t: "Works with what you have", d: "Standard JSON and CSV, no proprietary format." }],
    sample: { title: "Import record · JSON", rows: [["document_type", "invoice"], ["vendor", "Northwind Supplies"], ["total", "4820"], ["currency", "USD"], ["line_items", "[ 6 rows ]"]] } },
];
