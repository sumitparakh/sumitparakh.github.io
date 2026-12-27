"use client";

import { Check, Copy } from "lucide-react";
import { useCopy } from "@/hooks/useCopy";
import { showToast } from "@/lib/ui-events";

interface CopyEmailButtonProps {
  email: string;
  className?: string;
}

export function CopyEmailButton({
  email,
  className = "btn btn-secondary",
}: CopyEmailButtonProps) {
  const { copied, error, copy } = useCopy();

  async function handleCopy() {
    const ok = await copy(email);
    showToast(ok ? "Email copied to clipboard" : "Could not copy. Select the email manually.");
  }

  return (
    <button type="button" className={className} onClick={handleCopy}>
      {copied ? (
        <Check size={16} strokeWidth={1.8} aria-hidden="true" />
      ) : (
        <Copy size={16} strokeWidth={1.8} aria-hidden="true" />
      )}
      <span>{copied ? "Email copied" : error ? "Copy failed" : "Copy email"}</span>
    </button>
  );
}
