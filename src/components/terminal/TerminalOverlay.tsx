"use client";

import { TerminalSquare, X } from "lucide-react";
import { Dialog } from "@/components/ui/Dialog";
import { Terminal } from "./Terminal";

interface TerminalOverlayProps {
  open: boolean;
  onClose: () => void;
}

export function TerminalOverlay({ open, onClose }: TerminalOverlayProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      labelledBy="terminal-overlay-title"
      className="terminal-dialog"
    >
      <div className="terminal-overlay-head">
        <h2 id="terminal-overlay-title" className="terminal-overlay-title">
          <TerminalSquare size={15} strokeWidth={1.8} aria-hidden="true" />
          sumit@portfolio: ~
        </h2>
        <button
          type="button"
          className="terminal-overlay-close"
          onClick={onClose}
          aria-label="Close terminal"
        >
          <X size={16} strokeWidth={1.8} aria-hidden="true" />
        </button>
      </div>
      <Terminal variant="overlay" autoFocus />
      <p className="terminal-overlay-hint">
        Ctrl+` toggles this terminal. Type help for commands. Up and Down browse
        history.
      </p>
    </Dialog>
  );
}
