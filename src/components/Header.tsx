import React from "react";
import { FOUNDATION_INFO } from "../data";
import { Sparkles, Compass, MapPin, Feather, Laptop } from "lucide-react";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Header({ activeTab, setActiveTab }: HeaderProps) {
  const tabs = [
    { id: "podcast", label: "The Clarity Podcast", icon: Feather, count: "4 Episodes" },
    { id: "tutorials", label: "Digital Survival Literacy", icon: Laptop, count: "4 Modules" },
    { id: "charity", label: "Philanthropic Aid", icon: Compass, count: "Uganda Projects" },
    { id: "coach", label: "Mindset Catalyst AI", icon: Sparkles, count: "Active Response" },
  ];

  return (
    <header className="bg-white text-slate-800 border-b border-slate-200 sticky top-0 z-50 backdrop-blur-md bg-opacity-95 shadow-sm">
      {/* Top Meta Hub bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex justify-between items-center text-xs text-slate-500 border-b border-slate-100 font-mono">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 text-slate-600">
            <MapPin className="h-3 w-3 text-indigo-600" /> Kampala, Uganda
          </span>
          <span className="h-3 w-[1px] bg-slate-200" />
          <span>Affiliated with: <strong className="text-indigo-900">TSS Uganda Tarpaulins</strong></span>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden md:inline text-slate-450 italic">"We don't just talk about change — we trigger it."</span>
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-slate-600 font-medium">Catalyst Hub Active</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          {/* Brand/Logo Area */}
          <div className="flex items-start gap-4">
            <div className="h-12 w-12 rounded-xl bg-indigo-900 flex items-center justify-center shadow-md shadow-indigo-900/10 shrink-0 select-none">
              <span className="font-extrabold text-xl tracking-wider text-white font-sans">K</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold tracking-tight text-slate-900 font-sans uppercase">
                  {FOUNDATION_INFO.name}
                </h1>
                <span className="bg-indigo-50 text-indigo-700 text-[10px] uppercase font-mono px-2 py-0.5 rounded border border-indigo-100 font-bold">
                  Uganda
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Mindset Catalyst initiative led by <span className="text-indigo-600 font-bold">Mr. Bassajja Karim</span> (CEO, TSS Uganda)
              </p>
            </div>
          </div>

          {/* Tab Navigation Controls */}
          <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200/60 shadow-inner">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`nav-tab-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg text-sm transition-all relative font-medium group cursor-pointer ${
                    isActive
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/10 font-bold"
                      : "text-slate-600 hover:text-indigo-600 hover:bg-slate-200/50"
                  }`}
                >
                  <Icon className={`h-4 w-4 shrink-0 ${isActive ? "text-white" : "text-indigo-600/80 group-hover:text-indigo-600"}`} />
                  <span>{tab.label}</span>
                  <span
                    className={`ml-1 text-[10px] px-1.5 rounded-md font-mono shrink-0 py-0.2 ${
                      isActive ? "bg-white/20 text-white font-bold" : "bg-slate-200 text-slate-500 text-[9px]"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
