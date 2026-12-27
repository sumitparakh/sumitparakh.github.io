"use client";

import clsx from "clsx";
import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";

interface DialogProps {
  open: boolean;
  onClose: () => void;
  labelledBy?: string;
  className?: string;
  children: ReactNode;
}

export function Dialog({
  open,
  onClose,
  labelledBy,
  className,
  children,
}: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;

      if (!dialog.open) dialog.showModal();
      const focusTarget = dialog.querySelector<HTMLElement>(
        "[data-dialog-autofocus]",
      );
      focusTarget?.focus({ preventScroll: true });
      document.documentElement.style.overflow = "hidden";
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      document.documentElement.style.overflow = "";
      const previous = previousFocusRef.current;
      previousFocusRef.current = null;
      onCloseRef.current();

      const anotherDialogOpen = Boolean(
        document.querySelector("dialog[open]"),
      );
      if (
        !anotherDialogOpen &&
        previous &&
        document.contains(previous)
      ) {
        previous.focus({ preventScroll: true });
      }
    };

    dialog.addEventListener("close", handleClose);
    return () => {
      dialog.removeEventListener("close", handleClose);
    };
  }, []);

  useEffect(() => {
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, []);

  function handleBackdropMouseDown(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === dialogRef.current) onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      className={clsx("dialog", className)}
      aria-labelledby={labelledBy}
      onMouseDown={handleBackdropMouseDown}
    >
      {open ? children : null}
    </dialog>
  );
}
