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

const faqs = [
  {
    category: "Getting Started",
    items: [
      {
        question: "How do I create a Muld account?",
        answer: "Creating an account is simple. Download the Muld app or visit our website, click 'Sign Up', and follow the verification steps. You'll need a valid email address and phone number. Basic features are available immediately after email verification."
      },
      {
        question: "What countries is Muld available in?",
        answer: "Muld is currently available in 50+ countries across North America, Europe, Asia Pacific, and Latin America. We're rapidly expanding our coverage. Check the app for the most up-to-date list of supported regions."
      },
      {
        question: "Do I need to complete KYC?",
        answer: "Basic features like virtual cards and small transfers require minimal verification. For higher limits and physical cards, you'll need to complete our streamlined KYC process, which typically takes just a few minutes."
      }
    ]
  },
  {
    category: "Cards & Payments",
    items: [
      {
        question: "How do Muld Cards work?",
        answer: "Muld Cards function like normal debit cards but draw from your crypto balance. We instantly convert your USDT, USDC, or other supported cryptocurrencies to the merchant's local fiat currency at the point of sale with zero hidden spread."
      },
      {
        question: "Where can I use my Muld Card?",
        answer: "Muld Cards are accepted anywhere Mastercard/Visa is accepted—over 150 million merchant locations worldwide, plus online purchases, subscription services, and ATM withdrawals."
      },
      {
        question: "What are the spending limits?",
        answer: "Virtual cards: $2,000/month. Standard cards: $10,000/month. Black cards: Unlimited. These limits can be increased based on account history and verification level."
      }
    ]
  },
  {
    category: "Security",
    items: [
      {
        question: "How are my funds protected?",
        answer: "All deposits are backed 1:1 and secured by institutional-grade custodians. We use advanced multi-party computation (MPC) wallets to ensure no single point of failure. Additionally, fiat funds are held in segregated accounts with regulated banking partners."
      },
      {
        question: "What if I lose my card?",
        answer: "You can instantly freeze your card through the Muld app. For physical cards, you can also order a replacement. Virtual cards can be regenerated instantly with new numbers for added security."
      },
      {
        question: "Is Muld regulated?",
        answer: "Yes, Muld operates under appropriate financial licenses in all jurisdictions where we offer services. We comply with AML/KYC regulations and work closely with regulators to ensure the highest standards of compliance."
      }
    ]
  },
  {
    category: "Trading & Investments",
    items: [
      {
        question: "What is OTC trading?",
        answer: "OTC (Over-The-Counter) trading allows you to execute large cryptocurrency trades directly with our desk, avoiding exchange order books. This provides better pricing for large amounts and zero slippage."
      },
      {
        question: "How does RWA staking work?",
        answer: "Real-World Asset staking allows you to earn yields from tokenized treasury bills, real estate, and other traditional assets. Simply stake your USDT or USDC, and earn yields paid in stablecoins daily."
      },
      {
        question: "What is the AI Financial Agent?",
        answer: "Our AI agent monitors your portfolio, suggests optimization strategies, and can execute trades and transfers via natural language commands. Think of it as your personal crypto wealth manager available 24/7."
      }
    ]
  }
];

const supportChannels = [
  {
    icon: "solar:chat-round-linear",
    title: "Live Chat",
    description: "Get instant help from our support team",
    action: "Start Chat",
    link: "https://t.me/mulded",
    color: "emerald"
  },
  {
    icon: "solar:letter-linear",
    title: "Email Support",
    description: "support@muld.finance",
    action: "Send Email",
    link: "mailto:support@muld.finance",
    color: "sky"
  },
  {
    icon: "solar:book-bookmark-linear",
    title: "Documentation",
    description: "Browse our comprehensive guides",
    action: "View Docs",
    link: "#",
    color: "purple"
  }
];

export default function SupportPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [year, setYear] = useState(2025);
  const [openCategory, setOpenCategory] = useState<string | null>("Getting Started");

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
              <Link href="/support" className="text-sm font-medium text-white font-geist">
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
                <Link href="/cards" className="text-sm font-medium text-white/60 hover:text-white font-geist px-3 py-2">
                  Cards
                </Link>
                <Link href="/support" className="text-sm font-medium text-white font-geist px-3 py-2">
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
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-medium font-geist mb-6">
              <Icon icon="solar:help-linear" width={14} height={14} />
              Help Center
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-geist tracking-tighter text-white">
              How can we help?
            </h1>
            <p className="mt-6 text-lg text-white/60 font-geist">
              Find answers to common questions or get in touch with our support team.
            </p>
          </div>
        </div>
      </section>

      {/* Support Channels */}
      <section className="relative py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            {supportChannels.map((channel, index) => (
              <a
                key={channel.title}
                href={channel.link}
                target={channel.link.startsWith('http') ? '_blank' : undefined}
                rel={channel.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 animate-on-scroll animate-fade-slide-in hover:bg-white/10 transition-colors"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div
                  className="absolute inset-0 pointer-events-none opacity-30"
                  style={{
                    background: `radial-gradient(80% 120% at 0% 0%, ${
                      channel.color === 'emerald' ? 'rgba(16,185,129,0.2)' : 
                      channel.color === 'sky' ? 'rgba(14,165,233,0.2)' : 
                      'rgba(168,85,247,0.2)'
                    } 0%, rgba(0,0,0,0) 55%)`,
                  }}
                />
                <div className="relative">
                  <div className={`w-12 h-12 rounded-xl bg-${channel.color}-500/10 border border-${channel.color}-500/20 flex items-center justify-center mb-4`}
                    style={{
                      backgroundColor: channel.color === 'emerald' ? 'rgba(16,185,129,0.1)' : 
                                      channel.color === 'sky' ? 'rgba(14,165,233,0.1)' : 
                                      'rgba(168,85,247,0.1)',
                      borderColor: channel.color === 'emerald' ? 'rgba(16,185,129,0.2)' : 
                                  channel.color === 'sky' ? 'rgba(14,165,233,0.2)' : 
                                  'rgba(168,85,247,0.2)'
                    }}
                  >
                    <Icon 
                      icon={channel.icon} 
                      width={24} 
                      height={24} 
                      className={channel.color === 'emerald' ? 'text-emerald-400' : 
                                channel.color === 'sky' ? 'text-sky-400' : 
                                'text-purple-400'}
                    />
                  </div>
                  <h3 className="text-xl font-geist tracking-tight text-white mb-2">
                    {channel.title}
                  </h3>
                  <p className="text-sm text-white/60 font-geist mb-4">
                    {channel.description}
                  </p>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-white/80 font-geist group-hover:text-white transition-colors">
                    {channel.action}
                    <Icon icon="solar:arrow-right-linear" width={16} height={16} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-on-scroll animate-fade-slide-in">
            <h2 className="text-3xl sm:text-4xl font-geist tracking-tighter text-white">
              Frequently Asked Questions
            </h2>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-8 animate-on-scroll animate-fade-slide-in">
            {faqs.map((category) => (
              <button
                key={category.category}
                onClick={() => setOpenCategory(openCategory === category.category ? null : category.category)}
                className={`px-4 py-2 rounded-full text-sm font-medium font-geist transition-colors ${
                  openCategory === category.category
                    ? 'bg-emerald-400 text-black'
                    : 'bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                {category.category}
              </button>
            ))}
          </div>

          {/* FAQ Items */}
          <div className="space-y-4">
            {faqs.map((category) => (
              openCategory === category.category && (
                <div key={category.category} className="animate-fade-slide-in">
                  {category.items.map((item, index) => (
                    <details
                      key={index}
                      className="group bg-white/5 border border-white/10 rounded-xl mb-3 overflow-hidden"
                    >
                      <summary className="flex cursor-pointer list-none items-center justify-between p-4 sm:p-5">
                        <div className="text-sm sm:text-base font-medium font-geist text-white pr-4">
                          {item.question}
                        </div>
                        <span className="inline-flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition group-open:rotate-45">
                          <Icon icon="solar:add-circle-linear" width={18} height={18} />
                        </span>
                      </summary>
                      <div className="px-4 sm:px-5 pb-4 sm:pb-5">
                        <p className="text-sm text-white/70 font-geist leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    </details>
                  ))}
                </div>
              )
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="relative py-16 border-t border-white/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-on-scroll animate-fade-slide-in">
          <h2 className="text-2xl sm:text-3xl font-geist tracking-tight text-white mb-4">
            Still need help?
          </h2>
          <p className="text-white/60 font-geist mb-6">
            Our support team is available 24/7 to assist you with any questions or issues.
          </p>
          <a
            href="https://t.me/mulded"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 text-black px-6 py-3 text-sm font-medium font-geist hover:bg-emerald-300 transition-colors"
          >
            <Icon icon="solar:chat-round-linear" width={18} height={18} />
            Contact Us
          </a>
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
