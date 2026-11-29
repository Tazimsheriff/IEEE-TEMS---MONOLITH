"use client";

import { useCallback, useEffect, useState, type MouseEvent } from "react";
import { TermsModal } from "@/components/TermsModal";

export function FooterTermsLink() {
  const [open, setOpen] = useState(false);
  const [sessionKey, setSessionKey] = useState(0);
  const [returnTarget, setReturnTarget] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === "#terms") {
        setSessionKey((prev) => prev + 1);
        setOpen(true);
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const handleClose = useCallback(() => {
    setOpen(false);
    if (window.location.hash === "#terms") {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search,
      );
    }
  }, []);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    if (window.location.hash !== "#terms") {
      window.history.replaceState(null, "", "#terms");
    }
    setReturnTarget(event.currentTarget);
    setSessionKey((prev) => prev + 1);
    setOpen(true);
  };

  return (
    <>
      <a
        href="#terms"
        onClick={handleClick}
        className="text-dusk hover:text-mist transition-colors"
      >
        Terms &amp; Conditions
      </a>
      <TermsModal
        open={open}
        onClose={handleClose}
        mode="readonly"
        sessionKey={sessionKey}
        returnFocusTarget={returnTarget}
      />
    </>
  );
}
