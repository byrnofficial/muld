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

export default function EcosystemPage() {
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
              <Link href="/ecosystem" className="text-sm font-medium text-white font-geist">
                Ecosystem
              </Link>
              <Link href="/cards" className="text-sm font-medium text-white/60 hover:text-white font-geist transition-colors">
                Cards
              </Link>
              <Link href="/support" className="text-sm font-medium text-white/60 hover:text-white font-geist transition-colors">
                Support
              </Link>
              <Link href="/about" className="text-sm font-medium text-white/60 hover:text-white font-geist transition-colors">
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
                <Link href="/ecosystem" className="text-sm font-medium text-white font-geist px-3 py-2">
                  Ecosystem
                </Link>
                <Link href="/cards" className="text-sm font-medium text-white/60 hover:text-white font-geist px-3 py-2">
                  Cards
                </Link>
                <Link href="/support" className="text-sm font-medium text-white/60 hover:text-white font-geist px-3 py-2">
                  Support
                </Link>
                <Link href="/about" className="text-sm font-medium text-white/60 hover:text-white font-geist px-3 py-2">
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
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium font-geist mb-6">
              <Icon icon="solar:stars-linear" width={14} height={14} />
              The Muld Ecosystem
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-geist tracking-tighter text-white">
              Everything you need for modern finance
            </h1>
            <p className="mt-6 text-lg text-white/60 font-geist">
              A comprehensive suite of financial tools designed to bridge traditional finance 
              and the on-chain world. One app, endless possibilities.
            </p>
          </div>
        </div>
      </section>

      {/* Ecosystem Grid */}
      <section className="relative py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* On/Off Ramp */}
            <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 animate-on-scroll animate-fade-slide-in hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4">
                <Icon icon="solar:banknote-linear" width={24} height={24} className="text-emerald-400" />
              </div>
              <h3 className="text-xl font-geist tracking-tight text-white mb-2">
                Fiat On/Off Ramp
              </h3>
              <p className="text-sm text-white/60 font-geist">
                Instantly convert between fiat currencies and stablecoins. 
                Connect your bank account and move money in seconds with competitive rates.
              </p>
            </div>

            {/* Payment Cards */}
            <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 animate-on-scroll animate-fade-slide-in hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center mb-4">
                <Icon icon="solar:card-linear" width={24} height={24} className="text-sky-400" />
              </div>
              <h3 className="text-xl font-geist tracking-tight text-white mb-2">
                Crypto Payment Cards
              </h3>
              <p className="text-sm text-white/60 font-geist">
                Virtual and physical cards that let you spend your crypto anywhere 
                Mastercard/Visa is accepted. Automatic conversion at point of sale.
              </p>
            </div>

            {/* OTC Trading */}
            <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 animate-on-scroll animate-fade-slide-in hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mb-4">
                <Icon icon="solar:chart-2-linear" width={24} height={24} className="text-purple-400" />
              </div>
              <h3 className="text-xl font-geist tracking-tight text-white mb-2">
                OTC Trading Desk
              </h3>
              <p className="text-sm text-white/60 font-geist">
                Execute large block trades with zero slippage. Access deep liquidity 
                and personalized service for trades over $50,000.
              </p>
            </div>

            {/* RWA Staking */}
            <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 animate-on-scroll animate-fade-slide-in hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-4">
                <Icon icon="solar:buildings-linear" width={24} height={24} className="text-amber-400" />
              </div>
              <h3 className="text-xl font-geist tracking-tight text-white mb-2">
                Real-World Asset Staking
              </h3>
              <p className="text-sm text-white/60 font-geist">
                Earn yields from tokenized treasury bills, real estate, and commodities. 
                Stake your stablecoins for consistent, regulated returns.
              </p>
            </div>

            {/* AI Agent */}
            <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 animate-on-scroll animate-fade-slide-in hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center mb-4">
                <Icon icon="solar:cpu-linear" width={24} height={24} className="text-rose-400" />
              </div>
              <h3 className="text-xl font-geist tracking-tight text-white mb-2">
                AI Financial Agent
              </h3>
              <p className="text-sm text-white/60 font-geist">
                Your personal AI wealth manager. Get portfolio optimization suggestions, 
                execute trades via natural language, and automate your finances.
              </p>
            </div>

            {/* E-Commerce */}
            <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 animate-on-scroll animate-fade-slide-in hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-4">
                <Icon icon="solar:shop-linear" width={24} height={24} className="text-cyan-400" />
              </div>
              <h3 className="text-xl font-geist tracking-tight text-white mb-2">
                Merchant Solutions
              </h3>
              <p className="text-sm text-white/60 font-geist">
                Accept crypto payments globally with automatic stablecoin conversion. 
                Simple APIs and plugins for e-commerce platforms.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="relative py-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-on-scroll animate-fade-slide-in">
            <h2 className="text-3xl sm:text-4xl font-geist tracking-tighter text-white">
              How Muld Works
            </h2>
            <p className="mt-4 text-white/60 font-geist max-w-2xl mx-auto">
              Getting started is simple. Join thousands of users already managing their wealth with Muld.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center animate-on-scroll animate-fade-slide-in">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-geist font-bold text-emerald-400">1</span>
              </div>
              <h3 className="text-lg font-geist text-white mb-2">Create Account</h3>
              <p className="text-sm text-white/60 font-geist">
                Sign up in minutes with email verification. No lengthy KYC for basic features.
              </p>
            </div>

            <div className="text-center animate-on-scroll animate-fade-slide-in">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-geist font-bold text-emerald-400">2</span>
              </div>
              <h3 className="text-lg font-geist text-white mb-2">Fund Your Wallet</h3>
              <p className="text-sm text-white/60 font-geist">
                Deposit crypto directly or connect your bank for instant fiat-to-crypto conversion.
              </p>
            </div>

            <div className="text-center animate-on-scroll animate-fade-slide-in">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-geist font-bold text-emerald-400">3</span>
              </div>
              <h3 className="text-lg font-geist text-white mb-2">Start Growing</h3>
              <p className="text-sm text-white/60 font-geist">
                Spend, trade, stake, and manage your wealth—all from one powerful app.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-white/10 mt-20">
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
