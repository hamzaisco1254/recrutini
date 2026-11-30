"use client";

import { useState } from "react";

/** A read-only link with a copy button, for pasting into WhatsApp. */
export default function CopyField({ value }: { value: string }) {
  const [done, setDone] = useState(false);
  return (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      <input
        className="field"
        readOnly
        value={value}
        onFocus={(e) => e.currentTarget.select()}
        style={{ flex: "1 1 320px", fontFamily: "ui-monospace, monospace", fontSize: 13.5 }}
        aria-label="Private space link"
      />
      <button
        type="button"
        className="btn btn-primary"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(value);
            setDone(true);
            setTimeout(() => setDone(false), 2000);
          } catch {
            setDone(false);
          }
        }}
      >
        {done ? "Copied" : "Copy link"}
      </button>
    </div>
  );
}
