import Navbar from "@/components/navbar"
import HeroSection from "@/components/hero-section"
import FeaturesSection from "@/components/features-section"
import SocialProofSection from "@/components/social-proof-section"
import Footer from "@/components/footer"

export default function Home() {
  const handleAudit = async () => {
    const decision = prompt("Enter decision for opBNB Audit (Global Challenge 2026):");
    if (!decision) return;

    try {
      // Replace with your n8n Production Webhook URL
      await fetch("https://bridgebaseai.app.n8n.cloud/webhook/9d8b3016-4e36-44bc-ae7f-09943e2e28d4", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ decision: decision }),
      });
      alert("BRIDGE SUCCESS: Decision reasoning anchored to opBNB.");
    } catch (err) {
      alert("Connection failed. Ensure n8n workflow is ACTIVE.");
    }
  };
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <SocialProofSection />
      <Footer />
    </main>
  )
}
