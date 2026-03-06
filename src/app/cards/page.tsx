"use client";

import { useState, useEffect } from "react";
import { Icon } from "@iconify/react";
import Link from "next/link";
import WaitlistModal from "../components/WaitlistModal";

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

const cardTiers = [
  {
    name: "Virtual",
    subtitle: "Start for free",
    price: "$0",
    priceNote: "Free forever",
    color: "emerald",
    gradient: "from-emerald-400/20 to-sky-400/20",
    borderColor: "border-emerald-500/30",
    badge: "FREE",
    popular: false,
    description: "Perfect for getting started with crypto payments",
    features: [
      "Virtual card for online purchases",
      "Apple Pay & Google Pay support",
      "$2,000 monthly spending limit",
      "Basic cashback (0.5%)",
      "Instant card freezing",
      "Multi-currency support",
    ],
    cta: "Get Free Card",
    tier: "standard" as const,
  },
  {
    name: "Standard",
    subtitle: "Physical card",
    price: "$0",
    priceNote: "No monthly fee",
    color: "sky",
    gradient: "from-sky-400/20 to-blue-400/20",
    borderColor: "border-sky-500/30",
    badge: "POPULAR",
    popular: true,
    description: "The full Muld experience with a physical card",
    features: [
      "Physical & virtual cards",
      "Contactless payments",
      "$10,000 monthly spending limit",
      "Enhanced cashback (1%)",
      "ATM withdrawals ($500/month free)",
      "Priority customer support",
      "Travel insurance coverage",
    ],
    cta: "Get Standard Card",
    tier: "standard" as const,
  },
  {
    name: "Black",
    subtitle: "Premium metal",
    price: "10,000 USDT",
    priceNote: "Staked to unlock",
    color: "purple",
    gradient: "from-purple-400/20 to-pink-400/20",
    borderColor: "border-purple-500/30",
    badge: "PREMIUM",
    popular: false,
    description: "Exclusive benefits for high-volume users",
    features: [
      "Premium metal card",
      "Unlimited spending",
      "Premium cashback (2-5%)",
      "Unlimited free ATM withdrawals",
      "24/7 concierge service",
      "Airport lounge access",
      "Zero-fee OTC trading",
      "Dedicated account manager",
    ],
    cta: "Join Black Waitlist",
    tier: "black" as const,
  },
];

export default function CardsPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTier, setModalTier] = useState<"standard" | "black">("standard");
  const [year, setYear] = useState(2025);

  useScrollAnimation();

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const openWaitlist = (tier: "standard" | "black" = "standard") => {
    setModalTier(tier);
    setIsModalOpen(true);
  };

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
              <Link href="/cards" className="text-sm font-medium text-white font-geist">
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
                <Link href="/ecosystem" className="text-sm font-medium text-white/60 hover:text-white font-geist px-3 py-2">
                  Ecosystem
                </Link>
                <Link href="/cards" className="text-sm font-medium text-white font-geist px-3 py-2">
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
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-medium font-geist mb-6">
              <Icon icon="solar:card-linear" width={14} height={14} />
              Muld Cards
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-geist tracking-tighter text-white">
              Spend crypto like cash
            </h1>
            <p className="mt-6 text-lg text-white/60 font-geist">
              Three card tiers designed for every type of user. From free virtual cards 
              to premium metal cards with exclusive benefits.
            </p>
          </div>
        </div>
      </section>

      {/* Card Tiers */}
      <section className="relative py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            {cardTiers.map((tier, index) => (
              <div
                key={tier.name}
                className={`relative overflow-hidden rounded-2xl border ${tier.popular ? 'border-emerald-500/30' : 'border-white/10'} bg-white/5 backdrop-blur-xl p-6 sm:p-8 animate-on-scroll animate-fade-slide-in flex flex-col ${
                  tier.popular ? 'ring-1 ring-emerald-500/20' : ''
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Gradient background */}
                <div
                  className="absolute inset-0 pointer-events-none opacity-50"
                  style={{
                    background: `radial-gradient(80% 120% at 50% 0%, ${
                      tier.color === 'emerald' ? 'rgba(16,185,129,0.15)' : 
                      tier.color === 'sky' ? 'rgba(14,165,233,0.15)' : 
                      'rgba(168,85,247,0.15)'
                    } 0%, rgba(0,0,0,0) 55%)`,
                  }}
                />

                {/* Popular badge */}
                {tier.popular && (
                  <div className="absolute -top-px left-1/2 -translate-x-1/2">
                    <div className="bg-gradient-to-r from-emerald-400 to-sky-400 text-black text-xs font-medium px-4 py-1 rounded-b-lg font-geist">
                      Most Popular
                    </div>
                  </div>
                )}

                <div className="relative">
                  {/* Badge */}
                  <span className={`inline-flex items-center rounded-lg border ${tier.borderColor} bg-${tier.color}-500/10 px-3 py-1 text-xs font-medium text-${tier.color}-400 font-geist mb-4`}>
                    {tier.badge}
                  </span>

                  {/* Card Name */}
                  <h3 className="text-2xl font-geist tracking-tight text-white">
                    {tier.name}
                  </h3>
                  <p className="text-sm text-white/50 font-geist mt-1">
                    {tier.subtitle}
                  </p>

                  {/* Price */}
                  <div className="mt-6">
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl sm:text-4xl font-geist tracking-tighter text-white">
                        {tier.price}
                      </span>
                    </div>
                    <p className="text-sm text-white/50 font-geist mt-1">
                      {tier.priceNote}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-white/60 font-geist mt-4">
                    {tier.description}
                  </p>

                  {/* Features */}
                  <ul className="mt-6 space-y-3">
                    {tier.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <span className="h-5 w-5 flex items-center justify-center rounded-full bg-white/5 border border-white/10 flex-shrink-0">
                          <Icon
                            icon="solar:check-circle-linear"
                            className={`text-${tier.color}-400`}
                            style={{ color: tier.color === 'emerald' ? '#34d399' : tier.color === 'sky' ? '#38bdf8' : '#c084fc' }}
                            width={14}
                            height={14}
                          />
                        </span>
                        <span className="text-sm text-white/80 font-geist">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <button
                    onClick={() => openWaitlist(tier.tier)}
                    className={`mt-8 w-full inline-flex items-center justify-center gap-2 h-12 rounded-xl text-sm font-medium transition font-geist ${
                      tier.popular
                        ? 'bg-emerald-400 text-black hover:bg-emerald-300'
                        : tier.name === 'Black'
                        ? 'bg-gradient-to-r from-emerald-400 to-sky-400 text-black hover:from-emerald-300 hover:to-sky-300'
                        : 'bg-white/5 border border-white/10 text-white hover:bg-white/10'
                    }`}
                  >
                    {tier.cta}
                    <Icon icon="solar:arrow-right-up-linear" width={18} height={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="relative py-16 border-t border-white/10 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-on-scroll animate-fade-slide-in">
            <h2 className="text-3xl sm:text-4xl font-geist tracking-tighter text-white">
              Why Muld Cards?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-xl border border-white/10 bg-white/5 animate-on-scroll animate-fade-slide-in">
              <Icon icon="solar:globe-linear" width={32} height={32} className="text-emerald-400 mb-4" />
              <h3 className="text-lg font-geist text-white mb-2">Global Acceptance</h3>
              <p className="text-sm text-white/60 font-geist">
                Use your card anywhere Mastercard/Visa is accepted—over 150 countries worldwide.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-white/10 bg-white/5 animate-on-scroll animate-fade-slide-in">
              <Icon icon="solar:clock-circle-linear" width={32} height={32} className="text-sky-400 mb-4" />
              <h3 className="text-lg font-geist text-white mb-2">Instant Conversion</h3>
              <p className="text-sm text-white/60 font-geist">
                Your crypto is converted to fiat at the point of sale with zero hidden fees.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-white/10 bg-white/5 animate-on-scroll animate-fade-slide-in">
              <Icon icon="solar:shield-check-linear" width={32} height={32} className="text-purple-400 mb-4" />
              <h3 className="text-lg font-geist text-white mb-2">Secure by Design</h3>
              <p className="text-sm text-white/60 font-geist">
                Freeze/unfreeze cards instantly, set spending limits, and get real-time notifications.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-white/10 bg-white/5 animate-on-scroll animate-fade-slide-in">
              <Icon icon="solar:wallet-money-linear" width={32} height={32} className="text-amber-400 mb-4" />
              <h3 className="text-lg font-geist text-white mb-2">Earn Cashback</h3>
              <p className="text-sm text-white/60 font-geist">
                Get up to 5% cashback on every purchase, paid in crypto or stablecoins.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative py-16 border-t border-white/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-on-scroll animate-fade-slide-in">
            <h2 className="text-3xl sm:text-4xl font-geist tracking-tighter text-white">
              Card FAQ
            </h2>
          </div>

          <div className="space-y-3">
            <details className="group bg-white/5 border border-white/10 rounded-xl p-4 sm:p-5 backdrop-blur-sm animate-on-scroll animate-fade-slide-in">
              <summary className="flex cursor-pointer list-none items-center justify-between">
                <div className="text-sm sm:text-base font-medium font-geist text-white">
                  How do I get a free virtual card?
                </div>
                <span className="ml-4 inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition group-open:rotate-45">
                  <Icon icon="solar:add-circle-linear" width={18} height={18} />
                </span>
              </summary>
              <p className="mt-3 text-sm text-white/70 font-geist">
                Simply sign up for a Muld account and complete basic verification. 
                Your virtual card will be available instantly in the app—no deposit required.
              </p>
            </details>

            <details className="group bg-white/5 border border-white/10 rounded-xl p-4 sm:p-5 backdrop-blur-sm animate-on-scroll animate-fade-slide-in">
              <summary className="flex cursor-pointer list-none items-center justify-between">
                <div className="text-sm sm:text-base font-medium font-geist text-white">
                  Can I upgrade my card tier?
                </div>
                <span className="ml-4 inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition group-open:rotate-45">
                  <Icon icon="solar:add-circle-linear" width={18} height={18} />
                </span>
              </summary>
              <p className="mt-3 text-sm text-white/70 font-geist">
                Yes! You can upgrade from Virtual to Standard or Black at any time. 
                Your card number will remain the same, and your new benefits activate immediately.
              </p>
            </details>

            <details className="group bg-white/5 border border-white/10 rounded-xl p-4 sm:p-5 backdrop-blur-sm animate-on-scroll animate-fade-slide-in">
              <summary className="flex cursor-pointer list-none items-center justify-between">
                <div className="text-sm sm:text-base font-medium font-geist text-white">
                  What currencies are supported?
                </div>
                <span className="ml-4 inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition group-open:rotate-45">
                  <Icon icon="solar:add-circle-linear" width={18} height={18} />
                </span>
              </summary>
              <p className="mt-3 text-sm text-white/70 font-geist">
                Muld Cards support USD, EUR, GBP, and 30+ other fiat currencies. 
                You can spend crypto assets including USDT, USDC, BTC, ETH, and SOL.
              </p>
            </details>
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

      {/* Waitlist Modal */}
      <WaitlistModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        tier={modalTier}
      />
    </div>
  );
}
