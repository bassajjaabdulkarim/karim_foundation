import React, { useState } from "react";
import { AID_PROGRAMS } from "../data";
import { AidImpact } from "../types";
import { Compass, Sparkles, Heart, DollarSign, Users, HelpCircle, Gift, BookOpen, Laptop, Apple, ArrowRight } from "lucide-react";

export default function ImpactAid() {
  const [aidProjects, setAidProjects] = useState<AidImpact[]>(AID_PROGRAMS);
  
  // Simulation Donation form states
  const [donorName, setDonorName] = useState<string>("");
  const [donationAmount, setDonationAmount] = useState<number>(50);
  const [selectedProjectId, setSelectedProjectId] = useState<string>("food");
  const [customAmount, setCustomAmount] = useState<string>("");
  const [donationSuccess, setDonationSuccess] = useState<boolean>(false);
  const [lastDonationDetails, setLastDonationDetails] = useState<{ name: string; amount: number; project: string } | null>(null);

  // Registry of recent simulated donors
  const [donorRegistry, setDonorRegistry] = useState([
    { name: "K. Al-Hassan", amount: 150, time: "2 hours ago", type: "digital" },
    { name: "Nsubuga Derrick", amount: 25, time: "5 hours ago", type: "food" },
    { name: "Ainomugisha Promise", amount: 75, time: "1 day ago", type: "scholastic" },
    { name: "S. Babirye", amount: 200, time: "2 days ago", type: "scholastic" },
  ]);

  const handleDonationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalAmount = customAmount ? parseFloat(customAmount) : donationAmount;
    if (isNaN(finalAmount) || finalAmount <= 0) return;

    const donor = donorName.trim() || "Anonymous Supporter";

    // Update the aid project values in local state
    const updatedProjects = aidProjects.map((proj) => {
      if (proj.type === selectedProjectId) {
        const nextFunding = Math.min(proj.targetFunding, proj.currentFunding + finalAmount);
        const nextProgress = Math.round((nextFunding / proj.targetFunding) * 100);
        return {
          ...proj,
          currentFunding: nextFunding,
          progressPercent: nextProgress,
          recentDonationsCount: proj.recentDonationsCount + 1,
        };
      }
      return proj;
    });

    setAidProjects(updatedProjects);
    
    // Add to recent donor list
    setDonorRegistry([
      { name: donor, amount: finalAmount, time: "Just now", type: selectedProjectId },
      ...donorRegistry,
    ]);

    // Success details trigger
    setLastDonationDetails({
      name: donor,
      amount: finalAmount,
      project: aidProjects.find(p => p.type === selectedProjectId)?.itemTitle || "Universal Aid",
    });
    setDonationSuccess(true);
    setDonorName("");
    setCustomAmount("");

    // Reset success banner after 6 seconds
    setTimeout(() => {
      setDonationSuccess(false);
    }, 6000);
  };

  const getAidIcon = (name: string) => {
    switch (name) {
      case "BookOpen": return BookOpen;
      case "Laptop": return Laptop;
      default: return Apple;
    }
  };

  return (
    <div className="space-y-8">
      {/* Editorial Title banner */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 border border-rose-100 text-rose-700 text-xs font-mono font-bold">
          <Heart className="h-3.5 w-3.5 text-rose-600 animate-pulse" />
          <span>Transforming Lives and Restoring Dignity in Uganda</span>
        </div>
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 font-sans">
          Touching & Transforming Lives
        </h2>
        <p className="text-slate-650 text-sm max-w-2xl leading-relaxed">
          We don't live in isolation. True success is your right, and lifting others is your obligation. Because Mr. Karim is the CEO of TSS Uganda (Tarpaulin Distribution Company), we integrate waterproof storm shelters into our distribution centers to secure basic survival needs first.
        </p>
      </div>

      {/* Main Grid: Info/Cards Left, Donation Engine Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Aid Programs List (7 columns) */}
        <div className="lg:col-span-7 space-y-6">
          <h3 className="text-slate-500 font-mono text-xs uppercase tracking-wider font-bold">
            Active Community Programs:
          </h3>

          <div className="space-y-4">
            {aidProjects.map((proj) => {
              const IconComp = getAidIcon(proj.iconName);
              const isFullyFunded = proj.currentFunding >= proj.targetFunding;

              return (
                <div
                  key={proj.type}
                  id={`aid-card-${proj.type}`}
                  className="bg-white rounded-xl border border-slate-200 p-5 relative overflow-hidden flex flex-col md:flex-row gap-5 shadow-sm hover:border-slate-300 transition-all"
                >
                  {/* Visual Left Icon Badge */}
                  <div className="h-12 w-12 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center shrink-0 text-indigo-600 self-start md:self-center">
                    <IconComp className="h-6 w-6" />
                  </div>

                  {/* Text details */}
                  <div className="flex-1 space-y-3.5">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h4 className="text-sm font-bold text-slate-900 font-sans">
                          {proj.itemTitle}
                        </h4>
                        <span className="text-[10px] font-mono text-slate-400 font-semibold">{proj.metricLabel}</span>
                      </div>
                      <span className="text-xs font-mono font-bold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded border border-indigo-100">
                        {proj.metricValue}
                      </span>
                    </div>

                    <p className="text-slate-600 text-xs leading-relaxed font-normal">
                      {proj.description}
                    </p>

                    {/* Progress tracking container */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-[10px] font-mono">
                        <span className="text-slate-400 font-semibold">Raised: ${proj.currentFunding} / ${proj.targetFunding}</span>
                        <span className={isFullyFunded ? "text-emerald-700 font-bold" : "text-indigo-600 font-bold"}>
                          {proj.progressPercent}% {isFullyFunded ? "Goal Complete!" : ""}
                        </span>
                      </div>
                      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div
                          style={{ width: `${proj.progressPercent}%` }}
                          className={`h-full transition-all duration-700 ${
                            isFullyFunded ? "bg-emerald-500" : "bg-indigo-600"
                          }`}
                        />
                      </div>
                      <div className="flex justify-between items-center text-[9px] font-mono text-slate-400">
                        <span>Supporters: {proj.recentDonationsCount}</span>
                        <span className="font-semibold">Inspired by Bassajja Karim</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Donation Simulation & Registry (5 columns) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-6 relative overflow-hidden shadow-sm">
            <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-indigo-555 to-indigo-700" />
            
            <div className="space-y-1">
              <h3 className="text-md font-bold text-slate-900 tracking-tight flex items-center gap-1.5 font-sans">
                <Gift className="h-4.5 w-4.5 text-indigo-600" />
                "If you wish, donate."
              </h3>
              <p className="text-slate-500 text-xs leading-relaxed">
                Choose an initiative to simulate a supportive donation. Watch metrics expand and join our active community board instantly.
              </p>
            </div>

            {/* Donation Simulated Success Area */}
            {donationSuccess && lastDonationDetails && (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-800 space-y-1.5 animate-pulse font-sans">
                <div className="flex items-center gap-1.5 font-bold text-xs text-emerald-900">
                  <Sparkles className="h-4 w-4 text-emerald-600" />
                  Breakthrough Triggered!
                </div>
                <p className="text-xs leading-relaxed">
                  Thank you, <strong className="text-emerald-990 font-bold">{lastDonationDetails.name}</strong>, for simulated donation of <strong className="text-emerald-950 font-extrabold">${lastDonationDetails.amount}</strong> toward <strong className="text-emerald-900 font-semibold">{lastDonationDetails.project}</strong>! Metrics adjusted successfully.
                </p>
              </div>
            )}

            {/* Simulated Form */}
            <form onSubmit={handleDonationSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-[11px] font-mono text-slate-550 uppercase tracking-wider font-bold">
                  Donor Signature
                </label>
                <input
                  type="text"
                  placeholder="Your Name (or leave blank for Anonymous)"
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-xl px-3 pl-3.5 py-2.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[11px] font-mono text-slate-550 uppercase tracking-wider font-bold">
                  Select Target Aid Initiative
                </label>
                <select
                  value={selectedProjectId}
                  onChange={(e) => setSelectedProjectId(e.target.value)}
                  className="w-full bg-white border border-slate-305 rounded-xl px-3 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-indigo-650 cursor-pointer"
                >
                  <option value="food">Basic Food Security Aid (for families)</option>
                  <option value="scholastic">Primary Scholastic material packs (for children)</option>
                  <option value="digital">Community Digital Literacy Centers (terminal laptops)</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="block text-[11px] font-mono text-slate-550 uppercase tracking-wider font-bold">
                  Simulated Contribution (USD)
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[10, 25, 50, 150].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => {
                        setDonationAmount(val);
                        setCustomAmount("");
                      }}
                      className={`py-2 text-xs font-mono font-bold rounded-lg border transition-all cursor-pointer ${
                        donationAmount === val && !customAmount
                          ? "bg-indigo-600 text-white border-indigo-600"
                          : "bg-slate-50 text-slate-650 border-slate-200 hover:border-slate-350 hover:bg-slate-100"
                      }`}
                    >
                      ${val}
                    </button>
                  ))}
                </div>

                <div className="relative">
                  <span className="absolute left-3.5 top-2.5 text-slate-400 text-xs font-mono font-bold">$</span>
                  <input
                    type="number"
                    placeholder="Or enter custom allocation"
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3 pl-8 py-2.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-600"
                  />
                </div>
              </div>

              <button
                type="submit"
                id="donate-simulate-btn"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl py-3 transition-all tracking-wide shadow-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Trigger simulated Donation Impact</span>
                <ArrowRight className="h-3.5 w-3.5 text-white" />
              </button>
            </form>

            {/* Live registry scroll block */}
            <div className="space-y-3 pt-4 border-t border-slate-100">
              <h4 className="text-slate-400 font-mono text-[10px] uppercase tracking-wider font-bold flex items-center justify-between">
                <span>Registry of Generous Citizens</span>
                <span className="text-slate-500 font-semibold">Simulated entries</span>
              </h4>
              <div className="space-y-2 max-h-[140px] overflow-y-auto pr-1">
                {donorRegistry.map((item, index) => (
                  <div key={index} className="flex justify-between items-center bg-slate-50/50 p-2 rounded-lg text-xs border border-slate-100">
                    <div className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-indigo-505 bg-indigo-500" />
                      <span className="text-slate-700 font-semibold">{item.name}</span>
                      <span className="text-[9px] text-slate-400 font-mono">{item.time}</span>
                    </div>
                    <span className="font-mono text-indigo-700 font-bold bg-indigo-50 px-2 py-0.5 rounded">
                      +${item.amount}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
