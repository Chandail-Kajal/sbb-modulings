/** Shared between the enquiry forms (client) and /api/enquiry (server). */

export const ENQUIRY_TYPES = [
  { value: "quote", label: "Request a quote" },
  { value: "injection-moulding", label: "Injection moulding program" },
  { value: "assembly", label: "Assembly program" },
  { value: "moulding-assembly", label: "Moulding + assembly program" },
  { value: "component", label: "Discuss a specific component" },
  { value: "catalogue", label: "Product catalogue" },
  { value: "quality-documents", label: "Quality documentation" },
  { value: "facility-audit", label: "Facility visit / vendor audit" },
  { value: "partnership", label: "Partnership" },
  { value: "industry", label: "Industry-specific requirement" },
  { value: "other", label: "Other" },
] as const;

export type EnquiryType = (typeof ENQUIRY_TYPES)[number]["value"];

export const ENQUIRY_TYPE_VALUES = ENQUIRY_TYPES.map((t) => t.value) as readonly string[];

export const ATTACHMENT = {
  maxBytes: 10 * 1024 * 1024, // 10 MB
  extensions: [".pdf", ".jpg", ".jpeg", ".png", ".dwg", ".dxf", ".step", ".stp", ".doc", ".docx"],
  careersExtensions: [".pdf", ".doc", ".docx"],
} as const;

export type EnquiryResponse = { success: true } | { success: false; error: string };
