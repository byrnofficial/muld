"use client";

import { Icon } from "@iconify/react";

interface DashboardProps {
  onClose: () => void;
}

export default function Dashboard({ onClose }: DashboardProps) {
  return (
    <div className="h-full flex overflow-hidden font-geist animate-fade-slide-in">
      {/* Sidebar */}
      <aside className="w-full md:w-80 border-r border-white/10 bg-black flex flex-col h-full md:relative absolute z-20">
        {/* Sidebar Header */}
        <div className="p-4 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-500 to-sky-500"></div>
            <div className="flex flex-col">
              <span className="font-medium text-sm">Portfolio</span>
              <span className="text-xs text-white/50">$142,500.00</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              className="text-white/50 hover:text-white transition"
              title="New Trade"
            >
              <Icon icon="solar:pen-linear" width={20} height={20} />
            </button>
            <button
              onClick={onClose}
              className="text-white/50 hover:text-white transition md:hidden"
            >
              <Icon icon="solar:close-circle-linear" width={20} height={20} />
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="p-3">
          <div className="relative">
            <Icon
              icon="solar:magnifer-linear"
              width={16}
              height={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30"
            />
            <input
              type="text"
              placeholder="Search assets or transfers..."
              className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-3 py-2 text-sm text-white focus:outline-none focus:border-white/20 placeholder:text-white/30"
            />
          </div>
        </div>

        {/* Assets / Transaction List */}
        <div className="flex-1 overflow-y-auto no-scrollbar p-2 space-y-1">
          {/* Active Item */}
          <button className="w-full text-left p-2 rounded-lg bg-white/10 hover:bg-white/10 transition flex items-center gap-3 group">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-white/5">
              <Icon
                icon="simple-icons:tether"
                width={20}
                height={20}
                className="text-emerald-400"
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-center mb-0.5">
                <span className="text-sm font-medium truncate">Tether (USDT)</span>
                <span className="text-sm font-medium text-white">$85,200</span>
              </div>
              <p className="text-xs text-emerald-400 truncate">+1.2% Staking Yield</p>
            </div>
          </button>

          {/* Other Items */}
          <button className="w-full text-left p-2 rounded-lg hover:bg-white/5 transition flex items-center gap-3 group">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-white/5">
              <Icon
                icon="simple-icons:solana"
                width={20}
                height={20}
                className="text-purple-400"
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-center mb-0.5">
                <span className="text-sm font-medium truncate">Solana (SOL)</span>
                <span className="text-sm font-medium text-white/80">$45,300</span>
              </div>
              <p className="text-xs text-white/40 truncate">Active OTC Trade</p>
            </div>
          </button>

          <button className="w-full text-left p-2 rounded-lg hover:bg-white/5 transition flex items-center gap-3 group">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-white/5">
              <Icon icon="solar:card-linear" width={20} height={20} className="text-white/60" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-center mb-0.5">
                <span className="text-sm font-medium truncate text-white/60">
                  Muld Black Card
                </span>
                <span className="text-sm font-medium text-white/60">$12,000</span>
              </div>
              <p className="text-xs text-white/40 truncate">Spent this month</p>
            </div>
          </button>
        </div>

        {/* User Footer */}
        <div className="p-4 border-t border-white/10 mt-auto">
          <button
            onClick={onClose}
            className="flex items-center gap-2 text-xs text-white/40 hover:text-white/80 transition"
          >
            <Icon icon="solar:logout-linear" width={14} height={14} />
            Log out & Back Home
          </button>
        </div>
      </aside>

      {/* Main Action Area (AI OTC Desk) */}
      <main className="flex-1 flex flex-col bg-neutral-900/20 h-full relative">
        {/* Header */}
        <header className="h-16 border-b border-white/10 flex items-center justify-between px-6 bg-black/50 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="md:hidden mr-1">
              <button className="text-white/70" onClick={() => {}}>
                <Icon icon="solar:hamburger-menu-linear" width={24} height={24} />
              </button>
            </div>
            <span className="font-semibold text-sm">Muld AI Agent (OTC Desk)</span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] border border-emerald-500/20 font-medium">
              Online
            </span>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-white/40 hover:text-white transition">
              <Icon icon="solar:chart-linear" width={20} height={20} />
            </button>
          </div>
        </header>

        {/* AI Chat / Trade Flow */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth">
          {/* Date divider */}
          <div className="flex justify-center">
            <span className="text-[10px] font-medium text-white/30 uppercase tracking-widest">
              Today
            </span>
          </div>

          {/* Msg Received (Agent) */}
          <div className="flex gap-3 max-w-[85%]">
            <div className="w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mt-auto">
              <span className="text-xs font-bold text-white tracking-tighter">M</span>
            </div>
            <div className="space-y-1">
              <div className="bg-white/10 border border-white/5 px-4 py-2.5 rounded-2xl rounded-bl-none text-sm text-white/90 leading-relaxed">
                Welcome back. How can I assist with your portfolio today?
              </div>
              <div className="text-[10px] text-white/30 ml-1">10:42 AM</div>
            </div>
          </div>

          {/* Msg Sent */}
          <div className="flex gap-3 max-w-[85%] ml-auto flex-row-reverse">
            <div className="space-y-1">
              <div className="bg-emerald-500 text-black px-4 py-2.5 rounded-2xl rounded-br-none text-sm font-medium leading-relaxed">
                I'd like to off-ramp 50,000 USDT to my linked bank account.
              </div>
              <div className="text-[10px] text-white/30 mr-1 text-right">10:45 AM</div>
            </div>
          </div>

          {/* Msg Received (Agent) */}
          <div className="flex gap-3 max-w-[85%]">
            <div className="w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mt-auto">
              <span className="text-xs font-bold text-white tracking-tighter">M</span>
            </div>
            <div className="space-y-1">
              <div className="bg-white/10 border border-white/5 px-4 py-2.5 rounded-2xl rounded-bl-none text-sm text-white/90 leading-relaxed">
                Sure. The current OTC conversion rate is 0.998 USD/USDT.
              </div>
              <div className="bg-white/10 border border-white/5 px-4 py-2.5 rounded-2xl rounded-bl-none text-sm text-white/90 leading-relaxed">
                You will receive $49,900.00 directly to JP Morgan Chase ending in 4912.
                Proceed?
              </div>
              <div className="text-[10px] text-white/30 ml-1">10:46 AM</div>
            </div>
          </div>

          {/* Msg Sent */}
          <div className="flex gap-3 max-w-[85%] ml-auto flex-row-reverse">
            <div className="space-y-1">
              <div className="bg-emerald-500 text-black px-4 py-2.5 rounded-2xl rounded-br-none text-sm font-medium leading-relaxed">
                Yes, execute.
              </div>
              <div className="text-[10px] text-white/30 mr-1 text-right">
                Just now <span className="ml-1 text-emerald-400">✓✓</span>
              </div>
            </div>
          </div>

          {/* Msg Received (Agent) */}
          <div className="flex gap-3 max-w-[85%]">
            <div className="w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mt-auto">
              <span className="text-xs font-bold text-white tracking-tighter">M</span>
            </div>
            <div className="space-y-1">
              <div className="bg-white/10 border border-white/5 px-4 py-2.5 rounded-2xl rounded-bl-none text-sm text-white/90 leading-relaxed font-mono flex flex-col gap-2">
                <span className="text-xs text-white/50">STATUS</span>
                <span className="text-emerald-400">
                  Transaction executing... Wire transfer initiated. Reference:
                  #TRX-91024
                </span>
              </div>
              <div className="text-[10px] text-white/30 ml-1">Just now</div>
            </div>
          </div>
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-white/10 bg-black">
          <div className="flex items-end gap-2 bg-white/5 border border-white/10 rounded-xl p-2 focus-within:border-white/20 transition-colors">
            <button className="p-2 text-white/40 hover:text-white hover:bg-white/10 rounded-lg transition">
              <Icon icon="solar:add-circle-linear" width={20} height={20} />
            </button>
            <textarea
              rows={1}
              placeholder="Ask Muld to trade, stake, or transfer..."
              className="flex-1 bg-transparent border-none focus:ring-0 text-sm text-white placeholder:text-white/30 resize-none py-2 max-h-32 outline-none"
            />
            <button className="p-2 bg-emerald-500 text-black rounded-lg hover:bg-emerald-400 transition">
              <Icon icon="solar:arrow-right-up-linear" width={18} height={18} />
            </button>
          </div>
          <p className="text-[10px] text-center text-white/20 mt-2">
            Muld AI utilizes advanced language models for financial actions.
          </p>
        </div>
      </main>
    </div>
  );
}
