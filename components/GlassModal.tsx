"use client";

import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

const emptySubscribe = () => () => {};

function isElementFocusable(el: HTMLElement): boolean {
  if ("disabled" in el && (el as HTMLButtonElement | HTMLInputElement).disabled) {
    return false;
  }
  if (el.tabIndex === -1) return false;
  const style = window.getComputedStyle(el);
  return style.display !== "none" && style.visibility !== "hidden";
}

export interface GlassModalProps {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  motionKey: string;
  dialogClassName?: string;
  closeLabel?: string;
  returnFocusTarget?: HTMLElement | null;
  children: ReactNode;
}

/**
 * Accessible liquid-glass dialog portaled into `document.body` with focus
 * trapping, Escape/backdrop dismissal, body scroll locking, and focus restore.
 */
export function GlassModal({
  open,
  onClose,
  labelledBy,
  motionKey,
  dialogClassName = "",
  closeLabel = "Close",
  returnFocusTarget,
  children,
}: GlassModalProps) {
  const shouldReduceMotion = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const reduce = Boolean(shouldReduceMotion);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const onCloseRef = useRef(onClose);
  const returnFocusRef = useRef(returnFocusTarget);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    returnFocusRef.current = returnFocusTarget;
  }, [returnFocusTarget]);

  useEffect(() => {
    if (!open) return;

    const panel = panelRef.current;
    const previouslyFocused =
      returnFocusRef.current ?? (document.activeElement as HTMLElement | null);
    const frame = window.requestAnimationFrame(() => {
      panelRef.current?.focus({ preventScroll: true });
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab" || !panel) return;

      const focusable = [
        ...panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ].filter(isElementFocusable);

      if (focusable.length === 0) {
        event.preventDefault();
        panel.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      const index = focusable.indexOf(active as HTMLElement);
      event.preventDefault();

      if (event.shiftKey) {
        const previous = index <= 0 ? last : focusable[index - 1];
        previous.focus();
        return;
      }

      const next =
        index === -1 || index >= focusable.length - 1
          ? first
          : focusable[index + 1];
      next.focus();
    };

    document.addEventListener("keydown", onKeyDown);

    const root = document.documentElement;
    const body = document.body;
    const gap = Math.max(0, window.innerWidth - root.clientWidth);
    const scrollY = window.scrollY;
    const previousBody = {
      overflow: body.style.overflow,
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      paddingRight: body.style.paddingRight,
    };
    root.style.setProperty("--scrollbar-gap", `${gap}px`);
    root.dataset.modalOpen = "true";
    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    if (gap > 0) body.style.paddingRight = `${gap}px`;

    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKeyDown);
      body.style.overflow = previousBody.overflow;
      body.style.position = previousBody.position;
      body.style.top = previousBody.top;
      body.style.left = previousBody.left;
      body.style.right = previousBody.right;
      body.style.width = previousBody.width;
      body.style.paddingRight = previousBody.paddingRight;
      delete root.dataset.modalOpen;
      root.style.removeProperty("--scrollbar-gap");
      window.scrollTo({ top: scrollY, left: 0, behavior: "instant" as ScrollBehavior });
      const restoreTarget = returnFocusRef.current ?? previouslyFocused;
      restoreTarget?.focus({ preventScroll: true });
    };
  }, [open]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          key={motionKey}
          className="chapter-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.22 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelledBy}
            tabIndex={-1}
            className={`chapter-dialog ${dialogClassName}`.trim()}
            initial={reduce ? false : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
            transition={{
              duration: reduce ? 0 : 0.28,
              ease: [0.16, 1, 0.3, 1],
            }}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={closeLabel}
              className="chapter-close"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            {children}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
