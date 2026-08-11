import type { QuotationRecord } from "./firebase/types";

const COLUMNS = ["Name", "Phone", "Email", "Quotation", "Submitted"] as const;

function toRows(quotations: QuotationRecord[]) {
  return quotations.map((q) => [
    q.name,
    q.phone,
    q.email,
    q.details,
    new Date(q.createdAt).toLocaleString(),
  ]);
}

function downloadBlob(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function escapeCsvField(value: string) {
  if (/[",\n\r]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

/** CSV — the format Google Sheets natively imports (File → Import), and opens directly in Excel too. */
export function exportQuotationsToCsv(quotations: QuotationRecord[]) {
  const rows = [COLUMNS as unknown as string[], ...toRows(quotations)];
  const csv = rows.map((row) => row.map(escapeCsvField).join(",")).join("\r\n");
  // Leading BOM so Excel/Sheets read non-ASCII characters (e.g. ₹, names) correctly.
  downloadBlob("\ufeff" + csv, "quotations.csv", "text/csv;charset=utf-8;");
}

function escapeHtml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/** A .xls Excel workbook built as an HTML table — no external library, so no supply-chain risk from a file-parsing package. */
export function exportQuotationsToExcel(quotations: QuotationRecord[]) {
  const rows = toRows(quotations);
  const headerHtml = `<tr>${COLUMNS.map((c) => `<th>${c}</th>`).join("")}</tr>`;
  const bodyHtml = rows
    .map(
      (row) =>
        `<tr>${row
          .map((cell) => `<td>${escapeHtml(cell).replace(/\n/g, "<br/>")}</td>`)
          .join("")}</tr>`,
    )
    .join("");
  const html = `<html><head><meta charset="utf-8"></head><body><table border="1">${headerHtml}${bodyHtml}</table></body></html>`;
  downloadBlob(html, "quotations.xls", "application/vnd.ms-excel");
}
