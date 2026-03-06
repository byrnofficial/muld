"use client";

import { useState, useEffect, useRef } from "react";
import { Icon } from "@iconify/react";
import WaitlistModal from "./components/WaitlistModal";
import Dashboard from "./components/Dashboard";

// Animation hook for scroll animations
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

export default function Home() {
  const [showDashboard, setShowDashboard] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTier, setModalTier] = useState<"standard" | "black">("standard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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
    <div className="h-full">
      {/* Background (component) */}
      <div className="aura-background-component -z-10 w-full h-[1040px] absolute top-0">
        <div
          data-us-project="vTTCp5g4cVl9nwjlT56Z"
          className="absolute w-full h-full left-0 top-0 -z-10"
        />
      </div>
      <div className="fixed inset-0 -z-20 bg-black" />

      {/* Landing View */}
      <div
        id="landing-view"
        className={`h-full overflow-y-auto w-full transition-opacity duration-500 ${
          showDashboard ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <header className="relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Nav */}
            <nav className="flex mt-6 items-center justify-between">
              <a href="/" className="flex items-center gap-2">
                <span className="text-2xl font-bold tracking-tighter text-white font-geist">
                  Muld.
                </span>
              </a>

              <div className="hidden md:flex items-center gap-1 bg-white/5 border border-white/10 rounded-full p-1 backdrop-blur-lg">
                <a
                  href="#features"
                  className="text-sm font-medium text-white/80 hover:text-white font-geist px-3 py-2 transition-colors"
                >
                  Features
                </a>
                <a
                  href="#pricing"
                  className="text-sm font-medium text-white/80 hover:text-white font-geist px-3 py-2 transition-colors"
                >
                  Cards
                </a>
                <a
                  href="#invest"
                  className="text-sm font-medium text-white/80 hover:text-white font-geist px-3 py-2 transition-colors"
                >
                  Invest
                </a>
                <a
                  href="#faq"
                  className="text-sm font-medium text-white/80 hover:text-white font-geist px-3 py-2 transition-colors"
                >
                  Support
                </a>
                <div className="relative inline-block group">
                  <button
                    onClick={() => openWaitlist("standard")}
                    className="animate-slide-in-blur relative z-10 overflow-hidden transition-transform duration-150 ease-out active:scale-[0.98] text-white bg-neutral-900/60 border border-white/20 px-6 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] text-xs rounded-full cursor-pointer"
                    style={{ animationDelay: "1.2s", animationFillMode: "both" }}
                  >
                    <span className="relative z-10 inline-flex items-center gap-2 font-medium text-xs font-geist">
                      Waitlist Now
                    </span>
                    <span className="pointer-events-none absolute bottom-0 left-1/2 right-1/2 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-80 transition-all duration-500 ease-out group-hover:left-0 group-hover:right-0" />
                  </button>
                </div>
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
              <div className="md:hidden absolute top-20 left-4 right-4 bg-neutral-900/95 backdrop-blur-xl border border-white/10 rounded-2xl p-4 z-50 animate-fade-slide-in">
                <div className="flex flex-col gap-2">
                  <a
                    href="#features"
                    className="text-sm font-medium text-white/80 hover:text-white font-geist px-3 py-2"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Features
                  </a>
                  <a
                    href="#pricing"
                    className="text-sm font-medium text-white/80 hover:text-white font-geist px-3 py-2"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Cards
                  </a>
                  <a
                    href="#invest"
                    className="text-sm font-medium text-white/80 hover:text-white font-geist px-3 py-2"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Invest
                  </a>
                  <a
                    href="#faq"
                    className="text-sm font-medium text-white/80 hover:text-white font-geist px-3 py-2"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Support
                  </a>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      openWaitlist("standard");
                    }}
                    className="mt-2 text-sm font-medium text-black bg-emerald-400 rounded-lg px-4 py-2 font-geist"
                  >
                    Waitlist Now
                  </button>
                </div>
              </div>
            )}

            {/* Hero */}
            <section className="relative z-10 text-center max-w-5xl mx-auto pt-20 pb-32 sm:pt-20 md:pt-64 md:pb-32">
              <h1
                className="text-4xl sm:text-6xl md:text-7xl tracking-tighter font-geist max-w-5xl mx-auto animate-fade-slide-in"
                style={{ animationDelay: "0.2s", animationFillMode: "both" }}
              >
                Global payments, powered by stablecoins.
              </h1>

              <p
                className="text-base sm:text-lg font-normal text-white/70 font-geist max-w-2xl mt-6 mx-auto animate-fade-slide-in"
                style={{ animationDelay: "0.3s", animationFillMode: "both" }}
              >
                Muld is your all-in-one finance app. Access OTC trading, seamless
                global transfers, payment cards, e-commerce tools, and AI-driven
                wealth management.
              </p>

              <div
                className="flex flex-col sm:flex-row mt-8 gap-3 items-center justify-center animate-fade-slide-in"
                style={{ animationDelay: "0.4s", animationFillMode: "both" }}
              >
                <button
                  onClick={() => openWaitlist("standard")}
                  className="group relative inline-flex min-w-[140px] cursor-pointer transition-all duration-1000 ease-[cubic-bezier(0.15,0.83,0.66,1)] hover:-translate-y-[3px] hover:text-white shadow-[0_2.8px_2.2px_rgba(0,0,0,0.3),_0_6.7px_5.3px_rgba(0,0,0,0.35),_0_12.5px_10px_rgba(0,0,0,0.4)] overflow-hidden font-semibold text-neutral-400 tracking-tight bg-neutral-800 border border-neutral-600 rounded-full px-5 py-3 items-center justify-center"
                >
                  <span className="relative z-10 font-medium rounded-full transition-all duration-500 ease-out group-hover:transform group-hover:translate-y-8 group-hover:opacity-0 group-hover:blur-md font-geist">
                    Waitlist Now
                  </span>
                  <span className="absolute inset-0 z-10 flex items-center justify-center transition-all duration-300 ease-in-out transform -translate-y-8 group-hover:translate-y-0 group-hover:opacity-100 group-hover:blur-none font-medium opacity-0 rounded-full blur-md font-geist">
                    Join Muld
                  </span>
                  <span className="absolute bottom-0 left-1/2 h-px w-[70%] -translate-x-1/2 transition-all duration-1000 ease-[cubic-bezier(0.15,0.83,0.66,1)] group-hover:opacity-80 bg-gradient-to-r from-transparent via-neutral-200 to-transparent rounded-full blur-[2px]" />
                  <span className="absolute bottom-0 left-0 right-0 h-full group-hover:opacity-60 transition-all duration-1000 ease-[cubic-bezier(0.15,0.83,0.66,1)] pointer-events-none bg-gradient-to-t from-white/20 via-white/10 to-transparent rounded-full" />
                </button>
                <a
                  href="https://t.me/mulded"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:bg-white/10 text-base font-medium text-white/90 bg-white/5 border border-white/10 rounded-full px-6 py-3 backdrop-blur font-geist transition-colors"
                >
                  Contact us
                </a>
              </div>
            </section>
          </div>
        </header>

        {/* Supported Chains */}
        <section className="relative z-10 max-w-7xl mx-auto mt-24 px-6 pb-16">
          <p
            className="text-sm font-medium text-white/50 text-center mb-6 font-geist animate-fade-slide-in"
            style={{ animationDelay: "0.5s", animationFillMode: "both" }}
          >
            Supported Networks & Assets
          </p>
          <div
            className="flex flex-wrap gap-8 items-center justify-center animate-fade-slide-in"
            style={{ animationDelay: "0.6s", animationFillMode: "both" }}
          >
            <div className="flex items-center gap-2 text-white/50 hover:text-white transition-colors cursor-pointer">
              <Icon icon="simple-icons:ethereum" width={28} height={28} />
              <span className="text-sm font-semibold tracking-tight">Ethereum</span>
            </div>
            <div className="flex items-center gap-2 text-white/50 hover:text-white transition-colors cursor-pointer">
              <Icon icon="simple-icons:solana" width={28} height={28} />
              <span className="text-sm font-semibold tracking-tight">Solana</span>
            </div>
            <div className="flex items-center gap-2 text-white/50 hover:text-white transition-colors cursor-pointer">
              <Icon icon="simple-icons:bitcoin" width={28} height={28} />
              <span className="text-sm font-semibold tracking-tight">Bitcoin</span>
            </div>
            <div className="flex items-center gap-2 text-white/50 hover:text-white transition-colors cursor-pointer">
              <Icon icon="simple-icons:tether" width={28} height={28} />
              <span className="text-sm font-semibold tracking-tight">Tether</span>
            </div>
            <div className="flex items-center gap-2 text-white/50 hover:text-white transition-colors cursor-pointer">
              <Icon icon="simple-icons:usdcoin" width={28} height={28} />
              <span className="text-sm font-semibold tracking-tight">USDC</span>
            </div>
          </div>
        </section>

        {/* Value section */}
        <section className="overflow-hidden relative">
          <div className="max-w-7xl mx-auto px-6 py-16">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-geist tracking-tighter animate-on-scroll animate-fade-slide-in">
                  Your wealth, intelligently managed.
                </h2>
                <p className="mt-4 text-base text-white/70 animate-on-scroll animate-fade-slide-in font-geist">
                  Muld bridges the gap between traditional finance and DeFi. Instantly
                  on/off-ramp fiat, spend globally with Muld Payment Cards, and execute
                  large OTC block trades with zero slippage.
                </p>
                <div className="flex mt-6 gap-3 items-center animate-on-scroll animate-fade-slide-in">
                  <button
                    onClick={() => setShowDashboard(true)}
                    className="inline-flex items-center gap-2 hover:bg-emerald-300 transition text-sm font-medium text-black bg-emerald-400 rounded-lg px-4 py-2 font-geist"
                  >
                    <Icon icon="solar:card-send-linear" width={20} height={20} />
                    Explore Muld
                  </button>
                </div>
              </div>
              <div className="animate-on-scroll animate-fade-slide-in relative">
                <img
                  src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/b0ec50b9-39d2-4e60-9d17-f3928794a5c3_1600w.webp"
                  alt="Gallery preview"
                  className="aspect-[4/3] w-full object-cover border border-white/10 rounded-2xl"
                />
                <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-white/10" />
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section
          className="relative z-10 max-w-7xl mx-auto px-6 pt-8 pb-20"
          id="features"
        >
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
            <div>
              <p className="text-sm font-medium text-white/50 font-geist animate-on-scroll animate-fade-slide-in">
                The Ecosystem
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-geist tracking-tighter animate-on-scroll animate-fade-slide-in">
                Everything you need, in one app
              </h2>
              <p className="mt-3 text-base text-white/70 font-geist animate-on-scroll animate-fade-slide-in">
                Designed like Revolut, built for the on-chain world. We handle the
                complexity so you can focus on growth.
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {/* Big feature */}
            <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 md:col-span-2 md:row-span-2 animate-on-scroll animate-fade-slide-in">
              <div className="relative">
                <img
                  src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/5badae71-a5f7-4201-aee1-3b316e682fb0_1600w.jpg"
                  alt="Live Albums"
                  className="aspect-video w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              </div>
              <div className="p-5 sm:p-6">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-400/15 px-2 py-0.5 text-[11px] font-medium text-emerald-200 font-geist">
                    GLOBAL
                  </span>
                  <span className="text-xs text-white/60 font-geist">
                    On & Off Ramping
                  </span>
                </div>
                <h3 className="mt-3 text-2xl sm:text-3xl font-geist tracking-tighter">
                  Bridge fiat and crypto instantly
                </h3>
                <p className="mt-2 text-sm sm:text-base text-white/70 font-geist">
                  Convert your local currency into stablecoins (USDT/USDC) directly
                  from your bank, or off-ramp your crypto gains to fiat in seconds.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => openWaitlist("standard")}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur hover:bg-white/10 font-geist transition-colors"
                  >
                    <Icon icon="solar:banknote-linear" width={20} height={20} />
                    View Currencies
                  </button>
                  <button
                    onClick={() => openWaitlist("standard")}
                    className="inline-flex items-center gap-2 text-sm font-medium text-black bg-emerald-400 rounded-lg px-4 py-2 hover:bg-emerald-300 transition font-geist"
                  >
                    <Icon icon="solar:wallet-linear" width={20} height={20} />
                    Start Transfer
                  </button>
                </div>
              </div>
            </div>

            {/* Right column: Payment Cards */}
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 animate-on-scroll animate-fade-slide-in">
              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-medium tracking-tight flex items-center gap-2 font-geist">
                    Muld Cards
                  </h3>
                  <span className="inline-flex items-center rounded-full border border-emerald-400/30 bg-emerald-400/15 px-2 py-0.5 text-[11px] font-medium text-emerald-200 font-geist">
                    VIRTUAL & PHYSICAL
                  </span>
                </div>
                <p className="mt-2 text-sm text-white/70 font-geist">
                  Spend your crypto anywhere Mastercard/Visa is accepted with automatic
                  conversion at the point of sale.
                </p>
                <div className="mt-4 rounded-lg overflow-hidden border border-white/10 relative">
                  <img
                    src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/65113ce9-a580-4434-aa12-2253604447d9_800w.jpg"
                    alt="Privacy UI"
                    className="aspect-video w-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Right column: OTC Trading */}
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 animate-on-scroll animate-fade-slide-in">
              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-medium tracking-tight flex items-center gap-2 font-geist">
                    OTC Trading
                  </h3>
                  <span className="inline-flex items-center rounded-full border border-sky-400/30 bg-sky-400/15 px-2 py-0.5 text-[11px] font-medium text-sky-200 font-geist">
                    ZERO SLIPPAGE
                  </span>
                </div>
                <p className="mt-2 text-sm text-white/70 font-geist">
                  Execute large block trades privately. We secure the best rates across
                  global liquidity providers.
                </p>
                <div className="mt-4 rounded-lg overflow-hidden border border-white/10">
                  <img
                    src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/b1ea7f91-6fdb-4ff8-ad33-2990e77b1b48_800w.webp"
                    alt="Quality comparison"
                    className="aspect-video w-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Bottom small: Real world staking */}
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 animate-on-scroll animate-fade-slide-in">
              <div className="p-5 sm:p-6">
                <h3 className="text-lg font-medium tracking-tight flex items-center gap-2 font-geist">
                  Real-World Investments
                  <span className="ml-2 inline-flex items-center rounded-full border border-purple-400/30 bg-purple-400/15 px-2 py-0.5 text-[11px] font-medium text-purple-200 font-geist">
                    RWA
                  </span>
                </h3>
                <p className="mt-2 text-sm text-white/70 font-geist">
                  Stake your USDT or SOL to access tokenized treasury bills and real
                  estate yields.
                </p>
                <div className="mt-4 rounded-lg overflow-hidden border border-white/10">
                  <img
                    src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/57cac1f5-e6a1-4abb-b269-708e893cfb51_800w.jpg"
                    alt="Curation UI"
                    className="aspect-video w-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Bottom small: AI Agent */}
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 animate-on-scroll animate-fade-slide-in">
              <div className="p-5 sm:p-6">
                <h3 className="text-lg font-medium tracking-tight flex items-center gap-2 font-geist">
                  AI Financial Agent
                </h3>
                <p className="mt-2 text-sm text-white/70 font-geist">
                  Ask your Muld AI to optimize your portfolio yield, execute transfers,
                  or rebalance your assets.
                </p>
                <div className="mt-4 rounded-lg overflow-hidden border border-white/10">
                  <img
                    src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/07790607-7723-4ad4-a2f9-0c434f5a1dbb_800w.webp"
                    alt="Speed UI"
                    className="aspect-video w-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Bottom small: Ecommerce */}
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 animate-on-scroll animate-fade-slide-in">
              <div className="p-5 sm:p-6">
                <h3 className="text-lg font-medium tracking-tight flex items-center gap-2 font-geist">
                  E-Commerce Offerings
                </h3>
                <p className="mt-2 text-sm text-white/70 font-geist">
                  Merchant APIs to accept global crypto payments seamlessly,
                  auto-converting to stablecoins.
                </p>
                <div className="mt-4 rounded-lg overflow-hidden border border-white/10">
                  <img
                    src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/46e6b3f0-588b-48b7-bf03-113640abac90_800w.webp"
                    alt="Collaboration UI"
                    className="aspect-video w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing / Tiers */}
        <section className="mt-10 mx-4 sm:mx-8 mb-10 p-6 sm:p-8" id="pricing">
          <div className="relative">
            {/* Header */}
            <div className="relative max-w-5xl mx-auto text-center animate-on-scroll animate-fade-slide-in">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/80">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                <span className="text-xs font-normal font-geist">Account Tiers</span>
              </div>
              <h2 className="text-[40px] sm:text-6xl leading-[0.95] text-white mt-4 font-geist tracking-tighter">
                Simple, fair access
              </h2>
              <p className="mt-3 text-sm sm:text-base text-white/70 max-w-2xl mx-auto font-geist">
                Unlock crypto cards and investment opportunities for staking USDT or
                SOL. Choose the tier that matches your volume.
              </p>
            </div>

            {/* Plans */}
            <div className="relative max-w-7xl mx-auto mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Free */}
              <article className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5 sm:p-6 animate-on-scroll animate-fade-slide-in flex flex-col">
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(80% 120% at 10% 0%, rgba(56,189,248,0.14) 0%, rgba(0,0,0,0) 55%)",
                  }}
                />
                <div className="relative flex items-center justify-between">
                  <div />
                  <span className="relative z-10 inline-flex items-center px-3 py-1 rounded-lg text-xs font-medium text-white/80 bg-white/5 border border-white/10 font-geist">
                    Standard
                  </span>
                </div>

                <div className="relative mt-5 text-center">
                  <h3 className="text-xl text-white font-medium tracking-tight font-geist">
                    Muld Global
                  </h3>
                  <div className="mt-3 flex items-end justify-center gap-3">
                    <p className="text-4xl sm:text-5xl text-white font-geist tracking-tighter">
                      $0
                    </p>
                    <span className="text-white/70 text-sm mb-1 font-geist">/ mo</span>
                  </div>
                  <p className="mt-3 text-sm text-white/70 font-geist">
                    Everything you need to send, receive, and spend globally.
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2 justify-center">
                    <span className="inline-flex items-center rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/80 font-geist">
                      Virtual Card
                    </span>
                    <span className="inline-flex items-center rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/80 font-geist">
                      Standard Yields
                    </span>
                  </div>
                </div>

                <ul className="mt-5 space-y-3">
                  <li className="flex items-center gap-3">
                    <span className="h-5 w-5 flex items-center justify-center rounded-full bg-white/5 border border-white/10">
                      <Icon
                        icon="solar:check-circle-linear"
                        className="text-emerald-400"
                        width={16}
                        height={16}
                      />
                    </span>
                    <span className="text-sm text-white/90 font-geist">
                      Instant Fiat On/Off Ramp
                    </span>
                  </li>
                  <li className="flex gap-3 items-center">
                    <span className="h-5 w-5 flex items-center justify-center rounded-full bg-white/5 border border-white/10">
                      <Icon
                        icon="solar:check-circle-linear"
                        className="text-emerald-400"
                        width={16}
                        height={16}
                      />
                    </span>
                    <span className="text-sm text-white/90 font-geist">
                      Basic OTC Trading (under $50k)
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="h-5 w-5 flex items-center justify-center rounded-full bg-white/5 border border-white/10">
                      <Icon
                        icon="solar:check-circle-linear"
                        className="text-emerald-400"
                        width={16}
                        height={16}
                      />
                    </span>
                    <span className="text-sm text-white/90 font-geist">
                      Access to Real-World Asset Staking
                    </span>
                  </li>
                </ul>

                <button
                  onClick={() => openWaitlist("standard")}
                  className="mt-auto inline-flex items-center justify-center gap-2 h-11 w-full rounded-xl bg-emerald-400 text-black text-sm font-medium hover:bg-emerald-300 transition font-geist cursor-pointer"
                >
                  Waitlist Now
                  <Icon icon="solar:arrow-right-up-linear" width={18} height={18} />
                </button>
              </article>

              {/* Premium */}
              <article className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 sm:p-10 animate-on-scroll animate-fade-slide-in flex flex-col">
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(80% 120% at 90% -10%, rgba(168,85,247,0.16) 0%, rgba(0,0,0,0) 55%)",
                  }}
                />
                <div className="relative flex items-center justify-between">
                  <div />
                  <span className="relative z-10 inline-flex items-center px-3 py-1 rounded-lg text-xs font-medium text-white/80 bg-white/5 border border-white/10 font-geist">
                    Recommended
                  </span>
                </div>

                <div className="relative mt-6 text-center">
                  <h3 className="text-xl text-white font-medium tracking-tight font-geist">
                    Muld Black
                  </h3>
                  <div className="mt-4 flex flex-col items-center justify-center gap-1">
                    <p className="text-3xl sm:text-4xl text-white font-geist tracking-tighter">
                      10,000 USDT
                    </p>
                    <span className="text-white/70 text-sm mb-1 font-geist">
                      staked to unlock
                    </span>
                  </div>
                  <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-medium">
                    Includes Metal Payment Card
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2 justify-center">
                    <span className="inline-flex items-center rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/80 font-geist">
                      Zero-Fee OTC
                    </span>
                    <span className="inline-flex items-center rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/80 font-geist">
                      AI Wealth Agent
                    </span>
                  </div>
                </div>

                <ul className="mt-5 space-y-3">
                  <li className="flex items-center gap-3">
                    <span className="h-5 w-5 flex items-center justify-center rounded-full bg-white/5 border border-white/10">
                      <Icon
                        icon="solar:check-circle-linear"
                        className="text-emerald-400"
                        width={16}
                        height={16}
                      />
                    </span>
                    <span className="text-sm text-white/90 font-geist">
                      Premium Yield on Stablecoins
                    </span>
                  </li>
                  <li className="flex gap-3 items-center">
                    <span className="h-5 w-5 flex items-center justify-center rounded-full bg-white/5 border border-white/10">
                      <Icon
                        icon="solar:check-circle-linear"
                        className="text-emerald-400"
                        width={16}
                        height={16}
                      />
                    </span>
                    <span className="text-sm text-white/90 font-geist">
                      Dedicated OTC Account Manager
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="h-5 w-5 flex items-center justify-center rounded-full bg-white/5 border border-white/10">
                      <Icon
                        icon="solar:check-circle-linear"
                        className="text-emerald-400"
                        width={16}
                        height={16}
                      />
                    </span>
                    <span className="text-sm text-white/90 font-geist">
                      Advanced Merchant E-Commerce API
                    </span>
                  </li>
                </ul>

                <button
                  onClick={() => openWaitlist("black")}
                  className="mt-auto inline-flex items-center justify-center gap-2 h-11 w-full rounded-xl bg-gradient-to-r from-emerald-400 to-sky-400 text-black text-sm font-medium hover:from-emerald-300 hover:to-sky-300 transition font-geist cursor-pointer"
                >
                  Join Black Waitlist
                  <Icon icon="solar:card-linear" width={18} height={18} />
                </button>
              </article>
            </div>
          </div>
        </section>

        {/* FAQ / Support */}
        <section
          className="overflow-hidden bg-cover relative"
          id="faq"
          style={{
            backgroundImage:
              "url(https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/278bbef6-c861-4ed8-b799-a4713ff032b4_3840w.jpg)",
          }}
        >
          <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center animate-on-scroll animate-fade-slide-in">
              <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium text-white/70 backdrop-blur font-geist">
                Support
              </span>
              <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-geist tracking-tighter">
                Answers to common questions
              </h2>
              <p className="mt-3 text-base text-white/70 font-geist">
                Can't find what you're looking for? Email us at{" "}
                <a href="mailto:support@muld.finance" className="text-emerald-400 hover:underline">
                  support@muld.finance
                </a>
                .
              </p>
            </div>

            <div className="mt-10 max-w-3xl mx-auto space-y-3 animate-on-scroll animate-fade-slide-in">
              <details className="group bg-white/5 border border-white/10 rounded-xl p-4 sm:p-5 backdrop-blur-sm">
                <summary className="flex cursor-pointer list-none items-center justify-between">
                  <div className="text-sm sm:text-base font-medium font-geist">
                    How do Muld Cards work?
                  </div>
                  <span className="ml-4 inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition group-open:rotate-45">
                    <Icon icon="solar:add-circle-linear" width={18} height={18} />
                    <span className="sr-only font-geist">Toggle</span>
                  </span>
                </summary>
                <p className="mt-3 text-sm text-white/70 font-geist">
                  Muld Cards function like normal debit cards but draw from your crypto
                  balance. We instantly convert your USDT, USDC, or SOL to the
                  merchant's local fiat currency at the point of sale with zero hidden
                  spread.
                </p>
              </details>

              <details className="group rounded-xl border border-white/10 bg-white/5 p-4 sm:p-5 backdrop-blur-sm">
                <summary className="flex cursor-pointer list-none items-center justify-between">
                  <div className="text-sm sm:text-base font-medium font-geist">
                    Are my funds secure?
                  </div>
                  <span className="ml-4 inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition group-open:rotate-45">
                    <Icon icon="solar:add-circle-linear" width={18} height={18} />
                    <span className="sr-only font-geist">Toggle</span>
                  </span>
                </summary>
                <p className="mt-3 text-sm text-white/70 font-geist">
                  Yes. All deposits are backed 1:1 and secured by institutional
                  custodians. We use advanced multi-party computation (MPC) wallets to
                  ensure no single point of failure.
                </p>
              </details>

              <details className="group rounded-xl border border-white/10 bg-white/5 p-4 sm:p-5 backdrop-blur-sm">
                <summary className="flex cursor-pointer list-none items-center justify-between">
                  <div className="text-sm sm:text-base font-medium font-geist">
                    How does the AI Agent work?
                  </div>
                  <span className="ml-4 inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition group-open:rotate-45">
                    <Icon icon="solar:add-circle-linear" width={18} height={18} />
                    <span className="sr-only font-geist">Toggle</span>
                  </span>
                </summary>
                <p className="mt-3 text-sm text-white/70 font-geist">
                  Our AI agent monitors your portfolio, suggests real-world staking
                  strategies, and can execute trades and transfers via natural
                  language. Simply ask "Swap 10k USDC to SOL" in the Muld dashboard.
                </p>
              </details>

              <details className="group rounded-xl border border-white/10 bg-white/5 p-4 sm:p-5 backdrop-blur-sm">
                <summary className="flex cursor-pointer list-none items-center justify-between">
                  <div className="text-sm sm:text-base font-medium font-geist">
                    When will Muld launch?
                  </div>
                  <span className="ml-4 inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition group-open:rotate-45">
                    <Icon icon="solar:add-circle-linear" width={18} height={18} />
                    <span className="sr-only font-geist">Toggle</span>
                  </span>
                </summary>
                <p className="mt-3 text-sm text-white/70 font-geist">
                  We are currently rolling out access to waitlist members in batches.
                  Join the waitlist today to secure your spot for the Muld App and
                  Virtual Card.
                </p>
              </details>
            </div>

            <div className="mt-8 text-center animate-on-scroll animate-fade-slide-in">
              <a
                href="https://t.me/mulded"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-base font-medium text-white/90 backdrop-blur hover:bg-white/10 font-geist transition-colors"
              >
                Contact us
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="relative border-t border-white/10 mt-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid gap-8 md:grid-cols-4">
              <div className="md:col-span-2">
                <a href="/" className="flex items-center gap-2">
                  <span className="text-xl font-bold tracking-tighter text-white font-geist">
                    Muld.
                  </span>
                </a>
                <p className="mt-4 text-sm text-white/70 max-w-md font-geist">
                  Muld is a global financial technology company offering seamless
                  stablecoin payments, OTC trading, crypto cards, and AI-driven wealth
                  management. The all-in-one app for modern finance.
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <button
                    onClick={() => openWaitlist("standard")}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm font-medium text-white/90 hover:bg-white/10 font-geist transition-colors"
                  >
                    Waitlist Now
                  </button>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold tracking-tight font-geist">
                  Product
                </h4>
                <ul className="mt-3 space-y-2 text-sm text-white/70">
                  <li>
                    <a href="/ecosystem" className="hover:text-white font-geist transition-colors">
                      Ecosystem
                    </a>
                  </li>
                  <li>
                    <a href="/cards" className="hover:text-white font-geist transition-colors">
                      Cards
                    </a>
                  </li>
                  <li>
                    <a href="/support" className="hover:text-white font-geist transition-colors">
                      Support
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-semibold tracking-tight font-geist">
                  Company
                </h4>
                <ul className="mt-3 space-y-2 text-sm text-white/70">
                  <li>
                    <a href="/about" className="hover:text-white font-geist transition-colors">
                      About
                    </a>
                  </li>
                  <li>
                    <a href="/legal" className="hover:text-white font-geist transition-colors">
                      Legal & Terms
                    </a>
                  </li>
                  <li>
                    <a href="/privacy" className="hover:text-white font-geist transition-colors">
                      Privacy
                    </a>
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

      {/* Dashboard View */}
      <div
        id="app-view"
        className={`fixed inset-0 z-40 transition-opacity duration-500 ${
          showDashboard ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <Dashboard onClose={() => setShowDashboard(false)} />
      </div>

      {/* Waitlist Modal */}
      <WaitlistModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        tier={modalTier}
      />
    </div>
  );
}
