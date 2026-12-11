"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";
import { ImplementationStatus } from "@/data/reportData";

export function StatusBadge({ status }: { status: ImplementationStatus | string }) {
  let cls = "status-future";
  if (status === "Implemented" || status === "Active" || status === "Measured (Scoped)") {
    cls = "status-implemented";
  } else if (status === "Experimentally Tested") {
    cls = "status-tested";
  } else if (
    status.includes("Experimental") ||
    status.includes("Partial") ||
    status.includes("Dev OK")
  ) {
    cls = "status-experimental";
  } else if (status.includes("Proposed") || status.includes("Reference")) {
    cls = "status-proposed";
  }

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium tracking-wide ${cls}`}
    >
      {status}
    </span>
  );
}

export function CopyCodeBlock({
  label,
  code,
  url,
}: {
  label: string;
  code: string;
  url?: string | null;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-xl overflow-hidden border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between px-3.5 py-2 border-b border-slate-200 bg-slate-100/80">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="font-mono text-xs font-semibold text-sky-700 truncate">
            {label}
          </span>
          {url && (
            <span className="hidden sm:inline-block font-mono text-[10px] text-slate-600 px-2 py-0.5 rounded bg-white border border-slate-200">
              {url}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-mono text-slate-600 hover:text-slate-900 hover:bg-white transition"
          aria-label={`Copy ${label} commands`}
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-emerald-700">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-3 overflow-x-auto text-xs font-mono text-slate-800 bg-slate-50 leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}
