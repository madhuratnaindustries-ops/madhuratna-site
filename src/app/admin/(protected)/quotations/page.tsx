"use client";

import { useEffect, useState } from "react";
import { Download, Eye, FileSpreadsheet, Mail, Phone, Trash2, X } from "lucide-react";
import { deleteQuotation, getQuotations } from "@/lib/firebase/quotations";
import type { QuotationRecord } from "@/lib/firebase/types";
import { exportQuotationsToCsv, exportQuotationsToExcel } from "@/lib/export";

function truncate(text: string, max: number) {
  return text.length > max ? `${text.slice(0, max).trimEnd()}…` : text;
}

export default function QuotationsPage() {
  const [quotations, setQuotations] = useState<QuotationRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [viewing, setViewing] = useState<QuotationRecord | null>(null);

  async function refresh() {
    setLoading(true);
    setQuotations(await getQuotations());
    setLoading(false);
  }

  useEffect(() => {
    (async () => {
      setQuotations(await getQuotations());
      setLoading(false);
    })();
  }, []);

  async function handleDelete(id: string) {
    if (!confirm("Delete this quotation request?")) return;
    setDeletingId(id);
    try {
      await deleteQuotation(id);
      if (viewing?.id === id) setViewing(null);
      await refresh();
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Quotations</h1>
          <p className="mt-1 text-sm text-slate-500">
            Quotation requests submitted through the website&apos;s contact
            form.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => exportQuotationsToCsv(quotations)}
            disabled={quotations.length === 0}
            className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
          >
            <FileSpreadsheet className="h-3.5 w-3.5" />
            CSV / Google Sheets
          </button>
          <button
            type="button"
            onClick={() => exportQuotationsToExcel(quotations)}
            disabled={quotations.length === 0}
            className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
          >
            <Download className="h-3.5 w-3.5" />
            Excel
          </button>
        </div>
      </div>

      {loading ? (
        <p className="mt-10 text-sm text-slate-500">Loading…</p>
      ) : quotations.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-sm text-slate-600">
            No quotation requests submitted yet.
          </p>
        </div>
      ) : (
        <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold tracking-wide text-slate-500 uppercase">
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Quotation</th>
                <th className="px-4 py-3">Submitted</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {quotations.map((quotation) => (
                <tr key={quotation.id} className="border-b border-slate-100 last:border-0">
                  <td className="px-4 py-3 font-semibold text-slate-900">
                    {quotation.name}
                  </td>
                  <td className="px-4 py-3 text-slate-600">{quotation.phone}</td>
                  <td className="px-4 py-3 text-slate-600">{quotation.email}</td>
                  <td className="px-4 py-3 text-slate-600">
                    {truncate(quotation.details, 50)}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-slate-500">
                    {new Date(quotation.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setViewing(quotation)}
                        className="flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        View
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(quotation.id)}
                        disabled={deletingId === quotation.id}
                        className="flex items-center gap-1.5 rounded-full border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 disabled:opacity-60"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {viewing ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
          onClick={() => setViewing(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900">{viewing.name}</h2>
                <p className="mt-1 text-xs text-slate-400">
                  Submitted {new Date(viewing.createdAt).toLocaleString()}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setViewing(null)}
                aria-label="Close"
                className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <a
                href={`tel:${viewing.phone}`}
                className="flex items-center gap-1.5 text-slate-600 hover:text-orange-600"
              >
                <Phone className="h-4 w-4" />
                {viewing.phone}
              </a>
              <a
                href={`mailto:${viewing.email}`}
                className="flex items-center gap-1.5 text-slate-600 hover:text-orange-600"
              >
                <Mail className="h-4 w-4" />
                {viewing.email}
              </a>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-5">
              <p className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
                Quotation Request
              </p>
              <p className="mt-2 text-sm leading-relaxed whitespace-pre-wrap text-slate-700">
                {viewing.details}
              </p>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => handleDelete(viewing.id)}
                disabled={deletingId === viewing.id}
                className="flex items-center gap-2 rounded-full border border-red-200 px-4 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 disabled:opacity-60"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete Quotation
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
