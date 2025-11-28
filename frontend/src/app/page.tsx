"use client";

import { Navbar } from "@/components/layout/Navbar";
import { motion } from "framer-motion";
import { Shield, Lock, Globe, Zap, Check } from "lucide-react";
import { DomainSearch } from "@/components/features/DomainSearch";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-blue-500/30">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-black to-black pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
              Privacy. Redefined.
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-10">
              Military-grade encryption meets blockchain identity.
              The most secure mail app for the decentralized web.
            </p>

            <div className="mb-12">
              <DomainSearch />
            </div>

            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <button className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-full text-lg font-medium transition-all shadow-lg shadow-blue-900/20">
                Claim Your Domain
              </button>
              <button className="glass px-8 py-4 rounded-full text-lg font-medium hover:bg-white/10 transition-all">
                View Pricing
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-zinc-950/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Why SecureMail?</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Lock className="w-8 h-8 text-blue-400" />,
                title: "E2E Encryption",
                desc: "Your data is encrypted before it leaves your device. Even we can't read it."
              },
              {
                icon: <Globe className="w-8 h-8 text-purple-400" />,
                title: "Blockchain Domains",
                desc: "Send mail to .eth and .crypto domains directly. No more long addresses."
              },
              {
                icon: <Zap className="w-8 h-8 text-yellow-400" />,
                title: "Instant Delivery",
                desc: "Lightning fast infrastructure powered by edge computing."
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="glass p-8 rounded-2xl hover:bg-white/5 transition-colors"
              >
                <div className="mb-4 p-3 bg-white/5 w-fit rounded-xl">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">Simple, Transparent Pricing</h2>
          <p className="text-center text-muted-foreground mb-16">Start for free, upgrade for power.</p>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free Tier */}
            <div className="border border-white/10 rounded-3xl p-8 hover:border-white/20 transition-colors">
              <h3 className="text-xl font-medium mb-2">Starter</h3>
              <div className="text-4xl font-bold mb-6">$0<span className="text-lg text-muted-foreground font-normal">/mo</span></div>
              <ul className="space-y-4 mb-8">
                {["1 Secure Domain", "1GB Encrypted Storage", "Basic Spam Protection"].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm">
                    <Check className="w-4 h-4 text-green-500" /> {item}
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 rounded-xl border border-white/20 hover:bg-white/10 transition-colors font-medium">
                Get Started
              </button>
            </div>

            {/* Pro Tier */}
            <div className="border border-blue-500/50 bg-blue-950/10 rounded-3xl p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-blue-600 text-xs font-bold px-3 py-1 rounded-bl-xl">POPULAR</div>
              <h3 className="text-xl font-medium mb-2">Pro</h3>
              <div className="text-4xl font-bold mb-6">$12<span className="text-lg text-muted-foreground font-normal">/mo</span></div>
              <ul className="space-y-4 mb-8">
                {["Custom Domains", "50GB Encrypted Storage", "Priority Support", "VPN Included"].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm">
                    <Check className="w-4 h-4 text-blue-400" /> {item}
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 transition-colors font-medium">
                Upgrade to Pro
              </button>
            </div>

            {/* Enterprise Tier */}
            <div className="border border-white/10 rounded-3xl p-8 hover:border-white/20 transition-colors">
              <h3 className="text-xl font-medium mb-2">Business</h3>
              <div className="text-4xl font-bold mb-6">$49<span className="text-lg text-muted-foreground font-normal">/mo</span></div>
              <ul className="space-y-4 mb-8">
                {["Unlimited Domains", "1TB Storage", "Admin Console", "Audit Logs"].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm">
                    <Check className="w-4 h-4 text-green-500" /> {item}
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 rounded-xl border border-white/20 hover:bg-white/10 transition-colors font-medium">
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
