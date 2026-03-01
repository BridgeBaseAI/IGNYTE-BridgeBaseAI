"use client"

import dynamic from "next/dynamic"
import { ArrowRight } from "lucide-react"
import { useState } from "react" // Added for state management

const BridgeScene = dynamic(() => import("@/components/bridge-scene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 z-0" />
  ),
})

export default function HeroSection() {
  const [isAuditing, setIsAuditing] = useState(false);

  // THE ACTION LOGIC
  const handleAuditRequest = async (e: React.MouseEvent) => {
    e.preventDefault();

    const decision = prompt("SYSTEM_INPUT: Enter the AI decision to anchor to opBNB (e.g., 'Authorize $10k transfer'):");

    if (!decision) return;

    setIsAuditing(true);

    try {

      const response = await fetch("https://bridgebaseai.app.n8n.cloud/webhook/9d8b3016-4e36-44bc-ae7f-09943e2e28d4", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          decision: decision,
          timestamp: new Date().toISOString(),
          context: "Global Challenge 2026"
        }),
      });

      if (response.ok) {
        alert("PROTOCOL_SUCCESS: Decision reasoning anchored to opBNB Testnet.");
      } else {
        alert("PROTOCOL_ERROR: Check n8n production status.");
      }
    } catch (err) {
      alert("INFRASTRUCTURE_OFFLINE: Connection timed out.");
    } finally {
      setIsAuditing(false);
    }
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background">
      <BridgeScene />

      {/* Scan line effect */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        <div className="animate-scan-line absolute left-0 right-0 h-px bg-primary/10" />
      </div>

      <div className="relative z-20 mx-auto max-w-5xl px-6 text-center">
        {/* Tag */}
        <div className="mb-8 inline-flex items-center gap-2 border border-border px-4 py-2">
          <div className="h-1.5 w-1.5 bg-primary animate-pulse-glow" />
          <span className="text-[10px] uppercase tracking-[0.3em] text-foreground font-mono">
            Decision Intelligence Infrastructure
          </span>
        </div>

        {/* Main headline */}
        <h1 className="mb-6 text-balance text-4xl font-bold uppercase leading-[0.95] tracking-tight text-card-foreground sm:text-5xl md:text-7xl lg:text-8xl">
          Bridge the gap
          <br />
          <span className="text-primary">from code</span>
          <br />
          to outcome.
        </h1>

        {/* Subtext */}
        <p className="mx-auto mb-12 max-w-xl text-sm leading-relaxed text-foreground md:text-base">
          Decision Intelligence infrastructure for high-stakes organizational learning.
        </p>

        {/* CTAs */}
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button
            onClick={handleAuditRequest}
            disabled={isAuditing}
            className="group flex items-center gap-3 bg-primary px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground transition-all hover:shadow-[0_0_30px_rgba(0,255,224,0.3)] disabled:opacity-50"
          >
            {isAuditing ? "Anchoring..." : "Request Audit"}
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </button>

          <a
            href="#features"
            className="flex items-center gap-3 border border-card-foreground/30 px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-card-foreground transition-all hover:border-primary hover:text-primary"
          >
            View Protocol
          </a>
        </div>

        {/* Bottom metric bar */}
        <div className="mt-16 flex items-center justify-center gap-8 md:gap-16">
          {[
            { value: "99.97%", label: "Uptime SLA" },
            { value: "<12ms", label: "Latency" },
            { value: "SOC2", label: "Compliant" },
          ].map((metric) => (
            <div key={metric.label} className="text-center">
              <div className="text-lg font-bold text-primary md:text-xl font-mono">
                {metric.value}
              </div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 z-30 h-32"
        style={{ background: "linear-gradient(to top, #000000 0%, transparent 100%)" }}
      />
    </section>
  )
}