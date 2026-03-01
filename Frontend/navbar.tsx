"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [isAuditing, setIsAuditing] = useState(false)

  // THE ACTION LOGIC (Same as Hero for consistency)
  const handleAuditRequest = async (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false); // Close mobile menu if open

    const decision = prompt("SYSTEM_INPUT: Enter the AI decision to anchor to opBNB:");

    if (!decision) return;

    setIsAuditing(true);

    try {
      // REPLACE with your Production Webhook URL from n8n
      const response = await fetch("https://bridgebaseai.app.n8n.cloud/webhook/9d8b3016-4e36-44bc-ae7f-09943e2e28d4", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          decision: decision,
          timestamp: new Date().toISOString()
        }),
      });

      if (response.ok) {
        alert("PROTOCOL_SUCCESS: Decision reasoning anchored to opBNB.");
      } else {
        alert("PROTOCOL_ERROR: Check n8n status.");
      }
    } catch (err) {
      alert("INFRASTRUCTURE_OFFLINE: Connection timed out.");
    } finally {
      setIsAuditing(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 bg-primary" />
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-card-foreground">
            BridgeBaseAI
          </span>
        </div>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 md:flex">
          <a href="#features" className="text-xs uppercase tracking-[0.15em] text-foreground transition-colors hover:text-primary font-mono">
            Protocol
          </a>
          <a href="#proof" className="text-xs uppercase tracking-[0.15em] text-foreground transition-colors hover:text-primary font-mono">
            Challenge
          </a>
          <button
            onClick={handleAuditRequest}
            disabled={isAuditing}
            className="border border-primary px-4 py-2 text-xs uppercase tracking-[0.15em] text-primary transition-all hover:bg-primary hover:text-primary-foreground font-mono disabled:opacity-50"
          >
            {isAuditing ? "Anchoring..." : "Request Audit"}
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="text-foreground md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-border bg-background px-6 py-6 md:hidden">
          <div className="flex flex-col gap-4">
            <a
              href="#features"
              className="text-xs uppercase tracking-[0.15em] text-foreground font-mono"
              onClick={() => setOpen(false)}
            >
              Protocol
            </a>
            <a
              href="#proof"
              className="text-xs uppercase tracking-[0.15em] text-foreground font-mono"
              onClick={() => setOpen(false)}
            >
              Challenge
            </a>
            <button
              onClick={handleAuditRequest}
              disabled={isAuditing}
              className="border border-primary px-4 py-2 text-center text-xs uppercase tracking-[0.15em] text-primary font-mono disabled:opacity-50"
            >
              {isAuditing ? "ANCHORING..." : "REQUEST AUDIT"}
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}