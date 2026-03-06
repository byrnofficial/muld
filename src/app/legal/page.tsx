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

export default function LegalPage() {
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
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-medium font-geist mb-6">
              <Icon icon="solar:document-text-linear" width={14} height={14} />
              Legal
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-geist tracking-tighter text-white">
              Terms of Service
            </h1>
            <p className="mt-6 text-lg text-white/60 font-geist">
              Last updated: March {year}
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="relative py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-invert prose-lg max-w-none">
            <div className="space-y-8 text-white/80 font-geist">
              <section className="animate-on-scroll animate-fade-slide-in">
                <h2 className="text-2xl font-geist text-white mb-4">1. Acceptance of Terms</h2>
                <p className="text-white/70 leading-relaxed">
                  By accessing or using Muld's services, including our website, mobile application, 
                  payment cards, and any other services offered by Muld Technologies Ltd. 
                  ("Muld", "we", "us", or "our"), you agree to be bound by these Terms of Service. 
                  If you do not agree to these terms, please do not use our services.
                </p>
              </section>

              <section className="animate-on-scroll animate-fade-slide-in">
                <h2 className="text-2xl font-geist text-white mb-4">2. Eligibility</h2>
                <p className="text-white/70 leading-relaxed mb-4">
                  To use Muld services, you must:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-white/70">
                  <li>Be at least 18 years of age</li>
                  <li>Be a resident of a supported jurisdiction</li>
                  <li>Complete our identity verification process (KYC)</li>
                  <li>Not be subject to any sanctions or restrictions</li>
                  <li>Not have had a previous Muld account terminated for violations</li>
                </ul>
              </section>

              <section className="animate-on-scroll animate-fade-slide-in">
                <h2 className="text-2xl font-geist text-white mb-4">3. Account Registration</h2>
                <p className="text-white/70 leading-relaxed">
                  You must provide accurate and complete information when creating your Muld account. 
                  You are responsible for maintaining the confidentiality of your account credentials 
                  and for all activities that occur under your account. You agree to notify us immediately 
                  of any unauthorized use of your account.
                </p>
              </section>

              <section className="animate-on-scroll animate-fade-slide-in">
                <h2 className="text-2xl font-geist text-white mb-4">4. Services</h2>
                <p className="text-white/70 leading-relaxed mb-4">
                  Muld provides the following services:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-white/70">
                  <li>Cryptocurrency wallet and custody services</li>
                  <li>Fiat on-ramp and off-ramp services</li>
                  <li>Payment card services (virtual and physical)</li>
                  <li>Over-the-counter (OTC) trading</li>
                  <li>Staking and yield-generating products</li>
                  <li>AI-powered financial tools</li>
                </ul>
              </section>

              <section className="animate-on-scroll animate-fade-slide-in">
                <h2 className="text-2xl font-geist text-white mb-4">5. Fees</h2>
                <p className="text-white/70 leading-relaxed">
                  Muld charges fees for certain services as disclosed in our fee schedule. 
                  Fees are subject to change with reasonable notice. You are responsible for 
                  all fees associated with your use of our services, including network fees 
                  for blockchain transactions.
                </p>
              </section>

              <section className="animate-on-scroll animate-fade-slide-in">
                <h2 className="text-2xl font-geist text-white mb-4">6. Prohibited Activities</h2>
                <p className="text-white/70 leading-relaxed mb-4">
                  You agree not to use Muld services for:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-white/70">
                  <li>Illegal activities, including money laundering or terrorist financing</li>
                  <li>Fraudulent or deceptive practices</li>
                  <li>Market manipulation</li>
                  <li>Unauthorized access to other users' accounts</li>
                  <li>Distribution of malware or malicious code</li>
                  <li>Any activity that violates applicable laws or regulations</li>
                </ul>
              </section>

              <section className="animate-on-scroll animate-fade-slide-in">
                <h2 className="text-2xl font-geist text-white mb-4">7. Risk Disclosure</h2>
                <p className="text-white/70 leading-relaxed">
                  Cryptocurrency assets are subject to high market risk and price volatility. 
                  The value of your assets can go up or down. Past performance is not indicative 
                  of future results. You should carefully consider whether trading or holding 
                  cryptocurrencies is suitable for you in light of your financial condition.
                </p>
              </section>

              <section className="animate-on-scroll animate-fade-slide-in">
                <h2 className="text-2xl font-geist text-white mb-4">8. Limitation of Liability</h2>
                <p className="text-white/70 leading-relaxed">
                  To the maximum extent permitted by law, Muld shall not be liable for any 
                  indirect, incidental, special, consequential, or punitive damages, including 
                  loss of profits, data, or use, arising out of or in connection with these 
                  terms or our services.
                </p>
              </section>

              <section className="animate-on-scroll animate-fade-slide-in">
                <h2 className="text-2xl font-geist text-white mb-4">9. Termination</h2>
                <p className="text-white/70 leading-relaxed">
                  We reserve the right to suspend or terminate your account at any time for 
                  violations of these terms or for any other reason at our sole discretion. 
                  You may close your account at any time by contacting support.
                </p>
              </section>

              <section className="animate-on-scroll animate-fade-slide-in">
                <h2 className="text-2xl font-geist text-white mb-4">10. Governing Law</h2>
                <p className="text-white/70 leading-relaxed">
                  These terms shall be governed by and construed in accordance with the laws 
                  of the jurisdiction in which Muld Technologies Ltd. is registered, without 
                  regard to conflict of law provisions.
                </p>
              </section>

              <section className="animate-on-scroll animate-fade-slide-in">
                <h2 className="text-2xl font-geist text-white mb-4">11. Changes to Terms</h2>
                <p className="text-white/70 leading-relaxed">
                  We may modify these terms at any time. We will provide notice of significant 
                  changes through our platform or via email. Your continued use of our services 
                  after such changes constitutes acceptance of the modified terms.
                </p>
              </section>

              <section className="animate-on-scroll animate-fade-slide-in">
                <h2 className="text-2xl font-geist text-white mb-4">12. Contact Us</h2>
                <p className="text-white/70 leading-relaxed">
                  If you have any questions about these terms, please contact us at{" "}
                  <a href="mailto:legal@muld.finance" className="text-emerald-400 hover:underline">
                    legal@muld.finance
                  </a>.
                </p>
              </section>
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
