/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import PodcastPlayer from "./components/PodcastPlayer";
import TutorialsHub from "./components/TutorialsHub";
import ImpactAid from "./components/ImpactAid";
import MindsetCoach from "./components/MindsetCoach";
import { FOUNDATION_INFO } from "./data";
import { Sparkles, ArrowUpRight, GraduationCap, Building, ExternalLink } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("podcast");
  const [liveStats, setLiveStats] = useState({
    donationsCollectedUSD: 3450,
    scholasticKitsDistributed: 420,
    foodAidFamiliesServed: 180,
    digitalSkillsStudentsTrained: 850,
  });

  // Pull dynamic stats from server on launch, handling fallback grace
  useEffect(() => {
    fetch("/api/impact-stats")
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error();
      })
      .then((data) => {
        if (data && typeof data.donationsCollectedUSD === "number") {
          setLiveStats(data);
        }
      })
      .catch((err) => {
        console.log("Using local static stats fallback configuration");
      });
  }, []);

  const renderActiveSection = () => {
    switch (activeTab) {
      case "tutorials":
        return <TutorialsHub />;
      case "charity":
        return <ImpactAid />;
      case "coach":
        return <MindsetCoach />;
      default:
        return <PodcastPlayer />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Platform Navigation */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Container Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        
        {/* Dynamic Context Block (Founder Tribute & Business Affiliation banner) */}
        <section className="bg-indigo-900 text-white rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-xl shadow-indigo-900/15 border border-indigo-950">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_right,rgba(255,255,255,0.08),transparent_60%)] pointer-events-none" />
          
          <div className="flex flex-col lg:flex-row gap-8 items-center lg:items-start justify-between">
            {/* Left description text */}
            <div className="space-y-4 max-w-3xl relative z-10">
              <span className="text-[10px] uppercase font-mono tracking-widest text-amber-300 font-bold flex items-center gap-1.5">
                <Building className="h-4 w-4 shrink-0" />
                Founding Vision from Kampala, Uganda
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
                Empowering Communities Through Digital Survival Skills
              </h3>
              <p className="text-indigo-100 text-xs sm:text-sm leading-relaxed font-normal opacity-95">
                {FOUNDATION_INFO.founder.bio}
              </p>
              
              {/* Motto highlight callout */}
              <div className="p-4 bg-indigo-950/50 rounded-2xl border border-indigo-805 text-xs italic text-indigo-100">
                "{FOUNDATION_INFO.founder.motto}"
              </div>
            </div>

            {/* Right: Real-time Live Impact Metrics Board */}
            <div className="w-full lg:w-80 bg-indigo-950/45 p-5 rounded-2xl border border-indigo-800 shrink-0 space-y-4 relative z-10 shadow-inner">
              <div className="flex justify-between items-center text-xs font-mono text-indigo-200/90 pb-2 border-b border-indigo-800/80">
                <span>IMPACT BOARD</span>
                <span className="flex items-center gap-1 text-emerald-400 font-semibold text-[11px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" /> Real Live Progress
                </span>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-0.5">
                  <span className="block text-[10px] uppercase tracking-wider font-mono text-indigo-300 leading-none">Fed Families</span>
                  <strong className="text-xl font-bold text-white font-mono">{liveStats.foodAidFamiliesServed}</strong>
                </div>
                <div className="space-y-0.5">
                  <span className="block text-[10px] uppercase tracking-wider font-mono text-indigo-300 leading-none">School Kits</span>
                  <strong className="text-xl font-bold text-white font-mono">{liveStats.scholasticKitsDistributed}</strong>
                </div>
                <div className="space-y-0.5">
                  <span className="block text-[10px] uppercase tracking-wider font-mono text-indigo-300 leading-none">Tech Students</span>
                  <strong className="text-xl font-bold text-white font-mono">{liveStats.digitalSkillsStudentsTrained}</strong>
                </div>
                <div className="space-y-0.5">
                  <span className="block text-[10px] uppercase tracking-wider font-mono text-indigo-300 leading-none">Support Raised</span>
                  <strong className="text-xl font-bold text-emerald-400 font-mono">${liveStats.donationsCollectedUSD}</strong>
                </div>
              </div>

              {/* TSS Uganda Affiliation Action */}
              <div className="bg-indigo-950/60 border border-indigo-800/40 p-3 rounded-xl text-[10px] text-indigo-200 flex items-center justify-between font-mono">
                <span>Distributing Solutions: TSS Uganda</span>
                <a
                  href="https://ai.studio/build"
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="text-amber-300 hover:text-amber-100 transition-colors flex items-center gap-1 font-semibold group"
                >
                  Visit <ArrowUpRight className="h-3 w-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Tab content renderer router */}
        <section className="bg-transparent mt-4">
          {renderActiveSection()}
        </section>

      </main>

      {/* Aesthetic Footer section */}
      <footer className="bg-white border-t border-slate-200 py-12 mt-20 shrink-0 shadow-inner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-slate-500">
          <div className="space-y-1 text-center md:text-left">
            <div className="text-slate-900 font-extrabold tracking-normal text-sm flex items-center justify-center md:justify-start gap-1.5 uppercase tracking-wide">
              <GraduationCap className="h-5 w-5 text-indigo-600" />
              <span>Bassajja Karim Foundation</span>
            </div>
            <p className="max-w-md leading-relaxed text-slate-500">
              A profound promise of personal breakthrough. Bridging basic survival resources with high-leverage digital literacy tools since 2026.
            </p>
          </div>
          
          <div className="flex flex-col items-center md:items-end gap-2 text-[10px] font-mono">
            <span className="text-slate-600">Corporate sponsor: <strong className="text-indigo-900">TSS Uganda (Tarpaulin Distribution Company)</strong></span>
            <span>Kampala, Uganda • Mindset Catalyst, © {new Date().getFullYear()}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
