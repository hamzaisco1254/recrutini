"use client";

import { useFormStatus } from "react-dom";

/**
 * A submit button that locks while its form is being sent.
 *
 * It matters most on "Start the assessment": two quick clicks would open two
 * sittings, and the pass written for one could replace the pass for the other,
 * leaving the candidate locked out of the sitting they are looking at. Before
 * any script loads it is a plain submit button, so the forms still work.
 */
export default function SubmitButton({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className={className} disabled={pending} aria-busy={pending || undefined}>
      {children}
    </button>
  );
}
