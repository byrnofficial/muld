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

export default function PrivacyPage() {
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
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium font-geist mb-6">
              <Icon icon="solar:shield-check-linear" width={14} height={14} />
              Privacy
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-geist tracking-tighter text-white">
              Privacy Policy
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
                <h2 className="text-2xl font-geist text-white mb-4">1. Introduction</h2>
                <p className="text-white/70 leading-relaxed">
                  Muld Technologies Ltd. ("Muld", "we", "us", or "our") is committed to protecting 
                  your privacy. This Privacy Policy explains how we collect, use, disclose, and 
                  safeguard your information when you use our website, mobile application, payment 
                  cards, and other services (collectively, the "Services").
                </p>
              </section>

              <section className="animate-on-scroll animate-fade-slide-in">
                <h2 className="text-2xl font-geist text-white mb-4">2. Information We Collect</h2>
                <p className="text-white/70 leading-relaxed mb-4">
                  We collect the following types of information:
                </p>
                <h3 className="text-xl font-geist text-white/90 mb-3">Personal Information</h3>
                <ul className="list-disc pl-6 space-y-2 text-white/70 mb-4">
                  <li>Name, date of birth, and contact information</li>
                  <li>Government-issued identification documents</li>
                  <li>Proof of address</li>
                  <li>Financial information (bank account details, transaction history)</li>
                  <li>Employment and income information</li>
                </ul>
                <h3 className="text-xl font-geist text-white/90 mb-3">Technical Information</h3>
                <ul className="list-disc pl-6 space-y-2 text-white/70">
                  <li>IP address and device information</li>
                  <li>Browser type and version</li>
                  <li>Operating system</li>
                  <li>Usage data and interaction with our services</li>
                  <li>Cookies and similar tracking technologies</li>
                </ul>
              </section>

              <section className="animate-on-scroll animate-fade-slide-in">
                <h2 className="text-2xl font-geist text-white mb-4">3. How We Use Your Information</h2>
                <p className="text-white/70 leading-relaxed mb-4">
                  We use your information for the following purposes:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-white/70">
                  <li>Providing and maintaining our services</li>
                  <li>Verifying your identity (KYC/AML compliance)</li>
                  <li>Processing transactions and payments</li>
                  <li>Customer support and communication</li>
                  <li>Fraud prevention and security</li>
                  <li>Legal and regulatory compliance</li>
                  <li>Improving our products and services</li>
                  <li>Marketing and promotional communications (with your consent)</li>
                </ul>
              </section>

              <section className="animate-on-scroll animate-fade-slide-in">
                <h2 className="text-2xl font-geist text-white mb-4">4. Information Sharing</h2>
                <p className="text-white/70 leading-relaxed mb-4">
                  We may share your information with:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-white/70">
                  <li>Service providers and partners who assist in delivering our services</li>
                  <li>Financial institutions and payment processors</li>
                  <li>Regulatory authorities and law enforcement (when required by law)</li>
                  <li>Identity verification and fraud prevention services</li>
                  <li>Professional advisors (accountants, lawyers, auditors)</li>
                </ul>
                <p className="text-white/70 leading-relaxed mt-4">
                  We do not sell your personal information to third parties for marketing purposes.
                </p>
              </section>

              <section className="animate-on-scroll animate-fade-slide-in">
                <h2 className="text-2xl font-geist text-white mb-4">5. Data Security</h2>
                <p className="text-white/70 leading-relaxed">
                  We implement appropriate technical and organizational measures to protect your 
                  personal information against unauthorized access, alteration, disclosure, or 
                  destruction. These measures include encryption, access controls, secure data 
                  centers, and regular security assessments. However, no method of transmission 
                  over the internet is 100% secure, and we cannot guarantee absolute security.
                </p>
              </section>

              <section className="animate-on-scroll animate-fade-slide-in">
                <h2 className="text-2xl font-geist text-white mb-4">6. Data Retention</h2>
                <p className="text-white/70 leading-relaxed">
                  We retain your personal information for as long as necessary to fulfill the 
                  purposes outlined in this Privacy Policy, unless a longer retention period is 
                  required or permitted by law. When we no longer need your information, we will 
                  securely delete or anonymize it.
                </p>
              </section>

              <section className="animate-on-scroll animate-fade-slide-in">
                <h2 className="text-2xl font-geist text-white mb-4">7. Your Rights</h2>
                <p className="text-white/70 leading-relaxed mb-4">
                  Depending on your jurisdiction, you may have the following rights:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-white/70">
                  <li>Access your personal information</li>
                  <li>Correct inaccurate information</li>
                  <li>Request deletion of your information</li>
                  <li>Object to or restrict processing</li>
                  <li>Data portability</li>
                  <li>Withdraw consent</li>
                  <li>Lodge a complaint with a supervisory authority</li>
                </ul>
                <p className="text-white/70 leading-relaxed mt-4">
                  To exercise these rights, please contact us using the information provided below.
                </p>
              </section>

              <section className="animate-on-scroll animate-fade-slide-in">
                <h2 className="text-2xl font-geist text-white mb-4">8. Cookies and Tracking</h2>
                <p className="text-white/70 leading-relaxed">
                  We use cookies and similar technologies to enhance your experience, analyze 
                  usage patterns, and deliver personalized content. You can manage your cookie 
                  preferences through your browser settings. Note that disabling certain cookies 
                  may affect the functionality of our services.
                </p>
              </section>

              <section className="animate-on-scroll animate-fade-slide-in">
                <h2 className="text-2xl font-geist text-white mb-4">9. International Transfers</h2>
                <p className="text-white/70 leading-relaxed">
                  Your information may be transferred to and processed in countries other than 
                  your country of residence. These countries may have different data protection 
                  laws. We ensure appropriate safeguards are in place to protect your information 
                  when transferred internationally.
                </p>
              </section>

              <section className="animate-on-scroll animate-fade-slide-in">
                <h2 className="text-2xl font-geist text-white mb-4">10. Children's Privacy</h2>
                <p className="text-white/70 leading-relaxed">
                  Our services are not intended for individuals under 18 years of age. We do not 
                  knowingly collect personal information from children. If you believe we have 
                  inadvertently collected such information, please contact us immediately.
                </p>
              </section>

              <section className="animate-on-scroll animate-fade-slide-in">
                <h2 className="text-2xl font-geist text-white mb-4">11. Changes to This Policy</h2>
                <p className="text-white/70 leading-relaxed">
                  We may update this Privacy Policy from time to time. We will notify you of any 
                  material changes by posting the new policy on our website and updating the 
                  "Last updated" date. Your continued use of our services after such changes 
                  constitutes acceptance of the updated policy.
                </p>
              </section>

              <section className="animate-on-scroll animate-fade-slide-in">
                <h2 className="text-2xl font-geist text-white mb-4">12. Contact Us</h2>
                <p className="text-white/70 leading-relaxed">
                  If you have any questions about this Privacy Policy or our data practices, 
                  please contact us at:
                </p>
                <p className="text-white/70 leading-relaxed mt-4">
                  Email:{" "}
                  <a href="mailto:privacy@muld.finance" className="text-emerald-400 hover:underline">
                    privacy@muld.finance
                  </a>
                </p>
                <p className="text-white/70 leading-relaxed mt-2">
                  Postal Address: Muld Technologies Ltd., [Your Business Address]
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
