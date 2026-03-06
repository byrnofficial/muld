"use client";

import { useState, useEffect } from "react";
import { Icon } from "@iconify/react";
import Link from "next/link";

function useScrollAnimation() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -10% 0px" }
    );

    document.querySelectorAll(".animate-on-scroll").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);
}

const values = [
  {
    icon: "solar:shield-check-linear",
    title: "Trust First",
    description: "We prioritize the security of your assets above all else, using institutional-grade custodians and MPC technology."
  },
  {
    icon: "solar:global-linear",
    title: "Borderless Finance",
    description: "We believe financial services should be accessible to everyone, everywhere, without arbitrary borders or restrictions."
  },
  {
    icon: "solar:lightbulb-linear",
    title: "Innovation",
    description: "We continuously push the boundaries of what's possible in fintech, from AI agents to real-world asset tokenization."
  },
  {
    icon: "solar:users-group-rounded-linear",
    title: "User Empowerment",
    description: "We build tools that put you in control of your wealth, with transparency and flexibility at every step."
  }
];

const milestones = [
  {
    year: "2023",
    title: "Muld Founded",
    description: "Started with a vision to bridge traditional finance and DeFi."
  },
  {
    year: "2024",
    title: "Beta Launch",
    description: "Released virtual cards and basic fiat on/off ramping to early adopters."
  },
  {
    year: "2025",
    title: "Global Expansion",
    description: "Launched in 50+ countries with full card suite and AI agent."
  },
  {
    year: "2026",
    title: "The Future",
    description: "Introducing RWA staking, advanced merchant solutions, and more."
  }
];

export default function AboutPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [year, setYear] = useState(2025);

  useScrollAnimation();

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <div className="min-h-screen bg-black">
      {/* Background */}
      <div className="fixed inset-0 -z-20 bg-black" />
      <div
        className="fixed inset-0 -z-10 opacity-30"
        style={{
          background: "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(16,185,129,0.15), transparent)",
        }}
      />

      {/* Header */}
      <header className="relative border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex h-16 items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-xl font-bold tracking-tighter text-white font-geist">
                Muld.
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              <Link href="/ecosystem" className="text-sm font-medium text-white/60 hover:text-white font-geist transition-colors">
                Ecosystem
              </Link>
              <Link href="/cards" className="text-sm font-medium text-white/60 hover:text-white font-geist transition-colors">
                Cards
              </Link>
              <Link href="/support" className="text-sm font-medium text-white/60 hover:text-white font-geist transition-colors">
                Support
              </Link>
              <Link href="/about" className="text-sm font-medium text-white font-geist">
                About
              </Link>
            </div>

            <button
              className="md:hidden inline-flex text-sm font-medium font-geist bg-white/5 border border-white/10 rounded-lg px-3 py-2 backdrop-blur items-center gap-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Icon icon="solar:hamburger-menu-linear" width={20} height={20} />
              Menu
            </button>
          </nav>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden absolute top-16 left-4 right-4 bg-neutral-900/95 backdrop-blur-xl border border-white/10 rounded-2xl p-4 z-50 animate-fade-slide-in">
              <div className="flex flex-col gap-2">
                <Link href="/ecosystem" className="text-sm font-medium text-white/60 hover:text-white font-geist px-3 py-2">
                  Ecosystem
                </Link>
                <Link href="/cards" className="text-sm font-medium text-white/60 hover:text-white font-geist px-3 py-2">
                  Cards
                </Link>
                <Link href="/support" className="text-sm font-medium text-white/60 hover:text-white font-geist px-3 py-2">
                  Support
                </Link>
                <Link href="/about" className="text-sm font-medium text-white font-geist px-3 py-2">
                  About
                </Link>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto animate-fade-slide-in">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-medium font-geist mb-6">
              <Icon icon="solar:buildings-linear" width={14} height={14} />
              About Us
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-geist tracking-tighter text-white">
              Building the future of finance
            </h1>
            <p className="mt-6 text-lg text-white/60 font-geist">
              Muld is on a mission to make crypto-powered finance accessible to everyone. 
              We combine the best of traditional banking with the innovation of DeFi.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="relative py-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-on-scroll animate-fade-slide-in">
              <h2 className="text-3xl sm:text-4xl font-geist tracking-tighter text-white mb-6">
                Our Mission
              </h2>
              <p className="text-white/60 font-geist mb-4">
                We believe that everyone deserves access to modern financial tools, regardless 
                of where they live or their financial background. Crypto and blockchain technology 
                have made it possible to build a truly global, inclusive financial system.
              </p>
              <p className="text-white/60 font-geist mb-4">
                Muld exists to bridge the gap between the old world of traditional finance and 
                the new world of decentralized finance. We make it easy to on-ramp from fiat, 
                spend crypto in the real world, and access yields from both traditional and 
                DeFi sources.
              </p>
              <p className="text-white/60 font-geist">
                Our platform is built on the principles of transparency, security, and user 
                empowerment. We're not just building a product—we're building a movement 
                towards financial freedom.
              </p>
            </div>
            <div className="relative animate-on-scroll animate-fade-slide-in">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-emerald-500/20 via-sky-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center">
                <div className="text-center p-8">
                  <Icon icon="solar:globe-linear" width={80} height={80} className="text-white/20 mx-auto mb-4" />
                  <p className="text-5xl font-geist font-bold text-white mb-2">50+</p>
                  <p className="text-white/60 font-geist">Countries Supported</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="relative py-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-on-scroll animate-fade-slide-in">
            <h2 className="text-3xl sm:text-4xl font-geist tracking-tighter text-white">
              Our Values
            </h2>
            <p className="mt-4 text-white/60 font-geist max-w-2xl mx-auto">
              These principles guide everything we do at Muld.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="p-6 rounded-xl border border-white/10 bg-white/5 animate-on-scroll animate-fade-slide-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Icon icon={value.icon} width={32} height={32} className="text-emerald-400 mb-4" />
                <h3 className="text-lg font-geist text-white mb-2">{value.title}</h3>
                <p className="text-sm text-white/60 font-geist">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="relative py-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-on-scroll animate-fade-slide-in">
            <h2 className="text-3xl sm:text-4xl font-geist tracking-tighter text-white">
              Our Journey
            </h2>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-white/10 hidden sm:block" />

            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div
                  key={milestone.year}
                  className={`relative flex items-center gap-8 animate-on-scroll animate-fade-slide-in ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="p-6 rounded-xl border border-white/10 bg-white/5">
                      <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400 font-geist mb-3">
                        {milestone.year}
                      </span>
                      <h3 className="text-xl font-geist text-white mb-2">{milestone.title}</h3>
                      <p className="text-sm text-white/60 font-geist">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="hidden md:flex w-8 h-8 rounded-full bg-emerald-500 border-4 border-black z-10 flex-shrink-0" />
                  <div className="flex-1 hidden md:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="relative py-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-on-scroll animate-fade-slide-in">
            <h2 className="text-3xl sm:text-4xl font-geist tracking-tighter text-white">
              Join Our Team
            </h2>
            <p className="mt-4 text-white/60 font-geist max-w-2xl mx-auto">
              We're always looking for talented individuals who are passionate about 
              building the future of finance.
            </p>
          </div>

          <div className="text-center animate-on-scroll animate-fade-slide-in">
            <a
              href="mailto:careers@muld.finance"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 text-black px-6 py-3 text-sm font-medium font-geist hover:bg-emerald-300 transition-colors"
            >
              <Icon icon="solar:letter-linear" width={18} height={18} />
              View Open Positions
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-white/10 mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid gap-8 md:grid-cols-4">
            <div className="md:col-span-2">
              <Link href="/" className="flex items-center gap-2">
                <span className="text-xl font-bold tracking-tighter text-white font-geist">
                  Muld.
                </span>
              </Link>
              <p className="mt-4 text-sm text-white/70 max-w-md font-geist">
                Muld is a global financial technology company offering seamless
                stablecoin payments, OTC trading, crypto cards, and AI-driven wealth
                management.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-semibold tracking-tight font-geist text-white">
                Product
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-white/70">
                <li>
                  <Link href="/ecosystem" className="hover:text-white font-geist transition-colors">
                    Ecosystem
                  </Link>
                </li>
                <li>
                  <Link href="/cards" className="hover:text-white font-geist transition-colors">
                    Cards
                  </Link>
                </li>
                <li>
                  <Link href="/support" className="hover:text-white font-geist transition-colors">
                    Support
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold tracking-tight font-geist text-white">
                Company
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-white/70">
                <li>
                  <Link href="/about" className="hover:text-white font-geist transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/legal" className="hover:text-white font-geist transition-colors">
                    Legal & Terms
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-white font-geist transition-colors">
                    Privacy
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6">
            <p className="text-xs text-white/50 font-geist">
              © {year} Muld Technologies Ltd. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
