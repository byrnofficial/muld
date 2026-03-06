"use client";

import { useState, useEffect } from "react";
import { Icon } from "@iconify/react";
import { addToWaitlist, checkEmailExists } from "@/lib/supabase";

interface WaitlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  tier?: "standard" | "black";
}

export default function WaitlistModal({ isOpen, onClose, tier = "standard" }: WaitlistModalProps) {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setIsSubmitted(false);
      setEmail("");
      setError(null);
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      // Check if email already exists
      const exists = await checkEmailExists(email);
      if (exists) {
        setError("This email is already on the waitlist!");
        setIsLoading(false);
        return;
      }

      // Add to Supabase
      await addToWaitlist(email, tier);
      setIsSubmitted(true);
    } catch (err) {
      console.error("Error submitting to waitlist:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md transform transition-all animate-fade-slide-in">
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-neutral-900/95 backdrop-blur-xl p-6 sm:p-8 shadow-2xl">
          {/* Glow effect */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                tier === "black"
                  ? "radial-gradient(80% 120% at 50% -10%, rgba(168,85,247,0.2) 0%, rgba(0,0,0,0) 55%)"
                  : "radial-gradient(80% 120% at 50% -10%, rgba(56,189,248,0.2) 0%, rgba(0,0,0,0) 55%)",
            }}
          />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors z-10"
          >
            <Icon icon="solar:close-circle-linear" width={24} height={24} />
          </button>

          <div className="relative z-10">
            {!isSubmitted ? (
              <>
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-4">
                    <Icon
                      icon="solar:mail-linear"
                      width={24}
                      height={24}
                      className="text-emerald-400"
                    />
                  </div>
                  <h3 className="text-2xl font-geist tracking-tight text-white">
                    Join the {tier === "black" ? "Muld Black" : "Muld"} Waitlist
                  </h3>
                  <p className="mt-2 text-sm text-white/60 font-geist">
                    Be the first to access our {tier === "black" ? "premium" : ""}{" "}
                    crypto finance platform. Enter your email below.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-white/80 mb-2 font-geist"
                    >
                      Email address
                    </label>
                    <div className="relative">
                      <Icon
                        icon="solar:letter-linear"
                        width={18}
                        height={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30"
                      />
                      <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-emerald-500/50 transition-colors font-geist"
                        required
                      />
                    </div>
                  </div>

                  {error && (
                    <div className="flex items-center gap-2 text-red-400 text-sm">
                      <Icon icon="solar:info-circle-linear" width={16} height={16} />
                      <span className="font-geist">{error}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full inline-flex items-center justify-center gap-2 h-12 rounded-xl bg-emerald-400 text-black text-sm font-medium hover:bg-emerald-300 transition disabled:opacity-50 disabled:cursor-not-allowed font-geist"
                  >
                    {isLoading ? (
                      <>
                        <Icon icon="solar:spinner-linear" width={18} height={18} className="animate-spin" />
                        Joining...
                      </>
                    ) : (
                      <>
                        Join Waitlist
                        <Icon icon="solar:arrow-right-up-linear" width={18} height={18} />
                      </>
                    )}
                  </button>
                </form>

                <p className="mt-4 text-xs text-center text-white/40 font-geist">
                  We respect your privacy. No spam, ever.
                </p>
              </>
            ) : (
              <div className="text-center py-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-4">
                  <Icon
                    icon="solar:check-circle-linear"
                    width={32}
                    height={32}
                    className="text-emerald-400"
                  />
                </div>
                <h3 className="text-2xl font-geist tracking-tight text-white mb-2">
                  You're on the list!
                </h3>
                <p className="text-sm text-white/60 font-geist mb-6">
                  Thanks for joining. We'll notify you at{" "}
                  <span className="text-emerald-400">{email}</span> when we launch.
                </p>
                <button
                  onClick={onClose}
                  className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl border border-white/10 bg-white/5 text-white text-sm font-medium hover:bg-white/10 transition font-geist"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
