"use client";

/** "Save as PDF" is the browser's own print dialog, which every device has. */
export default function PrintButton({ label }: { label: string }) {
  return (
    <button type="button" className="btn btn-primary btn-block-sm" onClick={() => window.print()}>
      {label}
    </button>
  );
}
