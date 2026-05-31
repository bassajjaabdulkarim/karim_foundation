import React, { useState } from "react";
import { SOFTWARE_TUTORIALS } from "../data";
import { SoftwareTutorial } from "../types";
import { Play, Check, Laptop, Sparkles, Code, Award, FileText, Layout, ChevronRight, CheckCircle, RefreshCw } from "lucide-react";

export default function TutorialsHub() {
  const [selectedTutorial, setSelectedTutorial] = useState<SoftwareTutorial>(SOFTWARE_TUTORIALS[0]);
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);
  const [unlockedBadges, setUnlockedBadges] = useState<string[]>([]);
  
  // Simulation Interactive States
  const [excelFormula, setExcelFormula] = useState<string>("");
  const [excelStatus, setExcelStatus] = useState<"idle" | "correct" | "incorrect">("idle");
  const [selectedBrandPalette, setSelectedBrandPalette] = useState<string>("");
  const [htmlCanvasColor, setHtmlCanvasColor] = useState<string>("#334155"); // default light slate blue
  const [htmlFontSize, setHtmlFontSize] = useState<string>("text-lg");

  const handleToggleStep = (stepKey: string) => {
    const updated = { ...completedSteps, [stepKey]: !completedSteps[stepKey] };
    setCompletedSteps(updated);

    // Calculate total steps completed for this tutorial
    const totalSteps = selectedTutorial.steps.length;
    const currentCompleted = selectedTutorial.steps.filter((_, idx) => updated[`${selectedTutorial.id}-${idx}`]).length;

    if (currentCompleted === totalSteps && !unlockedBadges.includes(selectedTutorial.id)) {
      setUnlockedBadges([...unlockedBadges, selectedTutorial.id]);
    }
  };

  const verifyExcelFormula = () => {
    const normalized = excelFormula.replace(/\s+/g, "").toUpperCase();
    if (normalized === "=C2*E2" || normalized === "=E2*C2" || normalized.includes("C2*E2")) {
      setExcelStatus("correct");
    } else {
      setExcelStatus("incorrect");
    }
  };

  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case "Beginner": return "bg-emerald-50 text-emerald-700 border-emerald-100";
      case "Intermediate": return "bg-amber-50 text-amber-700 border-amber-100";
      default: return "bg-rose-50 text-rose-700 border-rose-100";
    }
  };

  return (
    <div className="space-y-8">
      {/* Intro section */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-105 text-indigo-750 text-xs font-mono font-medium">
          <Laptop className="h-3.5 w-3.5 text-indigo-600 animate-pulse" />
          <span>Equipping Young Leaders with Actionable Software Capabilities</span>
        </div>
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 font-sans">
          Digital Survival Skills Lab
        </h2>
        <p className="text-slate-650 text-sm max-w-2xl leading-relaxed">
          Digital literacy is the definitive survival leverage for the 21st century. 
          Step out of overthinking by doing these practical lessons. Complete steps and trigger live interactive work checks to unlock your Catalyst completion certificates.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column - Tutorials List (4 columns) */}
        <div className="lg:col-span-4 space-y-3">
          <h3 className="text-slate-500 font-mono text-xs uppercase tracking-wider font-bold">
            Select Software Module:
          </h3>
          <div className="space-y-2.5">
            {SOFTWARE_TUTORIALS.map((tut) => {
              const isSelected = tut.id === selectedTutorial.id;
              const completedCount = tut.steps.filter((_, idx) => completedSteps[`${tut.id}-${idx}`]).length;
              const isAllDone = completedCount === tut.steps.length;
              const progressPercentage = Math.round((completedCount / tut.steps.length) * 100);

              return (
                <button
                  key={tut.id}
                  id={`tut-select-btn-${tut.id}`}
                  onClick={() => {
                    setSelectedTutorial(tut);
                    setActiveStepIdx(0);
                  }}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex flex-col gap-3 cursor-pointer group ${
                    isSelected
                      ? "bg-indigo-50/40 border-indigo-500/30 shadow-sm"
                      : "bg-white border-slate-200 hover:bg-slate-50 hover:border-slate-300 shadow-sm"
                  }`}
                >
                  <div className="flex justify-between items-start w-full">
                    <span className="font-mono text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                      {tut.software}
                    </span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full border font-semibold ${getDifficultyColor(tut.difficulty)}`}>
                      {tut.difficulty}
                    </span>
                  </div>

                  <div>
                    <h4 className={`text-sm font-bold transition-colors ${isSelected ? "text-indigo-900" : "text-slate-800 group-hover:text-indigo-600"}`}>
                      {tut.title}
                    </h4>
                    <p className="text-slate-500 text-xs mt-1.5 line-clamp-2 leading-relaxed">
                      {tut.description}
                    </p>
                  </div>

                  {/* Progress tracker */}
                  <div className="space-y-1.5 w-full pt-1.5 border-t border-slate-100">
                    <div className="flex justify-between items-center text-[10px] font-mono">
                      <span className="text-slate-400">Progress:</span>
                      <span className={isAllDone ? "text-emerald-700 font-bold" : "text-slate-600 font-medium"}>
                        {completedCount}/{tut.steps.length} steps ({progressPercentage}%)
                      </span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div
                        style={{ width: `${progressPercentage}%` }}
                        className={`h-full transition-all duration-500 ${
                          isAllDone ? "bg-emerald-500" : "bg-indigo-600"
                        }`}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Badge Display area */}
          <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-3 mt-6 shadow-sm">
            <h4 className="text-slate-800 font-mono text-xs uppercase tracking-wider font-bold flex items-center gap-1.5">
              <Award className="h-4 w-4 text-indigo-600" />
              Catalyst Badge Store ({unlockedBadges.length}/4)
            </h4>
            {unlockedBadges.length === 0 ? (
              <p className="text-slate-500 text-xs leading-relaxed">
                Complete all steps in any digital module to unlock your certified digital competency badge.
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {unlockedBadges.map((badgeId) => {
                  const matchingTut = SOFTWARE_TUTORIALS.find((t) => t.id === badgeId);
                  return (
                    <div
                      key={badgeId}
                      className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-150 text-indigo-705 text-xs font-bold font-sans animate-pulse"
                    >
                      <Sparkles className="h-3 w-3 text-indigo-500" />
                      <span>{matchingTut?.software.split(" ")[0]} Competency</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Active Sandbox & Walkthrough (8 columns) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-6 shadow-sm">
            
            {/* Header info of active tutorial */}
            <div className="flex flex-col sm:flex-row justify-between items-start gap-4 border-b border-slate-100 pb-5">
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                  {selectedTutorial.title}
                </h3>
                <p className="text-slate-650 text-xs sm:text-sm">
                  {selectedTutorial.description}
                </p>
              </div>
              <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-205 text-xs font-mono shrink-0">
                <span className="text-slate-400">Acquired:</span>
                <span className="text-indigo-600 font-bold">{selectedTutorial.skillsAcquired.length} Core Skills</span>
              </div>
            </div>

            {/* Step-by-Step progress bar and detailed cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              
              {/* Step Checklist Items */}
              <div className="space-y-3.5">
                <h4 className="text-slate-500 font-mono text-xs uppercase tracking-wider font-bold">
                  Instruction Checklist:
                </h4>
                <div className="space-y-2">
                  {selectedTutorial.steps.map((step, idx) => {
                    const stepKey = `${selectedTutorial.id}-${idx}`;
                    const isCompleted = !!completedSteps[stepKey];
                    const isActive = idx === activeStepIdx;

                    return (
                      <div
                        key={idx}
                        className={`p-3.5 rounded-xl border transition-all flex items-start gap-3 select-none ${
                          isActive
                            ? "bg-indigo-50/20 border-indigo-500/30 shadow-none"
                            : "bg-slate-50/40 border-slate-200/80 hover:bg-slate-50"
                        }`}
                      >
                        <button
                          onClick={() => handleToggleStep(stepKey)}
                          className={`h-5 w-5 rounded border mt-0.5 flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                            isCompleted
                              ? "bg-emerald-600 border-emerald-555 text-white"
                              : "border-slate-350 bg-white hover:border-slate-400"
                          }`}
                        >
                          {isCompleted && <Check className="h-3 w-3 stroke-[3]" />}
                        </button>
                        
                        <div className="flex-1 min-w-0 cursor-pointer" onClick={() => setActiveStepIdx(idx)}>
                          <div className="flex items-center justify-between">
                            <h5 className={`text-xs font-bold ${isActive ? "text-indigo-900" : "text-slate-700"}`}>
                              Step {idx + 1}: {step.title}
                            </h5>
                            <ChevronRight className={`h-4 w-4 transition-transform ${isActive ? "rotate-90 text-indigo-600" : "text-slate-400"}`} />
                          </div>
                          {isActive && (
                            <p className="text-slate-600 text-xs mt-1.5 leading-relaxed font-normal">
                              {step.detail}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* LIVE interactive Sandbox (Real code/simulation feedback) */}
              <div className="space-y-3.5">
                <h4 className="text-slate-500 font-mono text-xs uppercase tracking-wider font-bold">
                  Sandbox Active Simulator:
                </h4>
                
                <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 min-h-[220px] flex flex-col justify-between">
                  {/* Scenario 01: Microsoft Excel Calculation Validation */}
                  {selectedTutorial.id === "tut-excel" && (
                    <div className="space-y-4">
                      <div className="flex justify-between items-center bg-slate-205/65 px-2.5 py-1.5 rounded text-[11px] font-mono text-slate-600">
                        <span>Ledger Worksheet Simulation</span>
                        <span className="text-slate-400">inventory.xlsx</span>
                      </div>
                      
                      {/* Grid representation */}
                      <table className="w-full text-[10px] font-mono border-collapse bg-white rounded-lg border border-slate-200 overflow-hidden shadow-sm">
                        <thead>
                          <tr className="bg-slate-105 text-slate-500 border-b border-slate-200">
                            <th className="p-1 border-r border-slate-200">Grid</th>
                            <th className="p-1 border-r border-slate-200">C: Cost</th>
                            <th className="p-1 border-r border-slate-200">D: Retail</th>
                            <th className="p-1">E: Stock</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-dashed border-slate-200 text-slate-705">
                            <td className="p-1 text-center bg-slate-50 text-slate-500 border-r border-slate-205 font-bold">2</td>
                            <td className="p-1 text-center border-r border-slate-200">$12.00</td>
                            <td className="p-1 text-center border-r border-slate-200">$18.00</td>
                            <td className="p-1 text-center">15 units</td>
                          </tr>
                        </tbody>
                      </table>

                      <div className="space-y-2">
                        <label className="block text-[11px] text-slate-600 leading-normal font-sans">
                          Challenge: Write the Excel formula in <strong className="text-indigo-650">F2</strong> to compute inventory cost value.
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="e.g. =C2*E2"
                            value={excelFormula}
                            onChange={(e) => setExcelFormula(e.target.value)}
                            className="bg-white border border-slate-300 text-slate-800 rounded px-2.5 py-1 text-xs font-mono flex-1 focus:outline-none focus:border-indigo-600"
                          />
                          <button
                            onClick={verifyExcelFormula}
                            className="bg-slate-800 hover:bg-slate-900 text-white px-3 py-1 text-[11.5px] font-mono font-bold rounded cursor-pointer transition-all"
                          >
                            Verify
                          </button>
                        </div>
                        {excelStatus === "correct" && (
                          <p className="text-xs text-emerald-600 flex items-center gap-1 font-mono font-bold">
                            <Check className="h-3 w-3 stroke-[2.5]" /> Formula Correct! Value = $180.00
                          </p>
                        )}
                        {excelStatus === "incorrect" && (
                          <p className="text-xs text-rose-650 flex items-center gap-1 font-mono">
                            ✕ Incorrect syntax. Tip: try using "=C2*E2" to compute values.
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Scenario 02: Canva Color Harmonization branding card */}
                  {selectedTutorial.id === "tut-canva" && (
                    <div className="space-y-4">
                      <div className="flex justify-between items-center bg-slate-200/60 px-2.5 py-1.5 rounded text-[11px] font-mono text-slate-600">
                        <span>Canva Workspace Artboard</span>
                        <span className="text-slate-400">logo_poster_1:1</span>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-20 rounded border border-slate-200 flex flex-col items-center justify-center p-3 text-center shadow-inner transition-colors"
                             style={{ backgroundColor: selectedBrandPalette || "#e2e8f0" }}>
                          <span className={`${selectedBrandPalette ? "text-white" : "text-slate-800"} text-xs font-sans tracking-tight font-black`}>
                            UGANDA TRADERS
                          </span>
                          <span className={`text-[8px] opacity-75 mt-0.5 tracking-wider font-mono ${selectedBrandPalette ? "text-white" : "text-slate-500"}`}>
                            QUALITY TARPAULINS
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-1.5">
                          {[
                            { name: "Gold Crown", hex: "#eab308" },
                            { name: "Forest Green", hex: "#065f46" },
                            { name: "Ocean Wave", hex: "#4f46e5" },
                            { name: "Charcoal Elite", hex: "#1e293b" },
                          ].map((color) => (
                            <button
                              key={color.hex}
                              onClick={() => setSelectedBrandPalette(color.hex)}
                              className="text-[9px] font-mono p-1 rounded-md bg-white text-slate-600 border border-slate-200 hover:border-slate-400 cursor-pointer text-left flex items-center gap-1 shadow-sm"
                            >
                              <span className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: color.hex }} />
                              <span className="truncate">{color.name}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <p className="text-[10px] text-slate-500 font-mono leading-normal">
                        Click on the palette buttons to apply a 10% accent color block. "Ocean Wave" matches our professional design.
                      </p>
                    </div>
                  )}

                  {/* Scenario 03: Google Workspace booking pattern */}
                  {selectedTutorial.id === "tut-workspace" && (
                    <div className="space-y-4">
                      <div className="flex justify-between items-center bg-slate-255/15 px-2.5 py-1.5 rounded text-[11px] font-mono text-slate-650">
                        <span>Drive Directory Architecture</span>
                        <span className="text-slate-400">folders</span>
                      </div>

                      <div className="space-y-2 text-xs font-mono">
                        <div className="p-2.5 bg-white rounded-lg border border-slate-200 space-y-1 shadow-sm">
                          <div className="flex items-center gap-2 text-indigo-600 font-bold">
                            📁 <strong className="text-slate-800">BK_Foundation_Primary/</strong>
                          </div>
                          <div className="pl-4 text-slate-505">
                            📁 Scholastic_Aid_Invoices/
                          </div>
                          <div className="pl-4 text-slate-505">
                            📁 Podcast_Clarity_Raw_Audio/
                          </div>
                          <div className="pl-4 text-slate-505">
                            📁 Software_Tutorials_Assets/
                          </div>
                        </div>
                        <p className="text-[10px] text-slate-500 leading-normal">
                          Configuring clear folder labels ensures seamless folder routing and remote backup for team efforts.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Scenario 04: HTML/CSS mockup sandbox */}
                  {selectedTutorial.id === "tut-webdev" && (
                    <div className="space-y-3">
                      <div className="flex justify-between items-center bg-slate-205 px-2.5 py-1.5 rounded text-[11px] font-mono text-slate-600">
                        <span>VS Code Visual Layout</span>
                        <span className="text-slate-400">index.css config</span>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-20 rounded border border-slate-200 flex items-center justify-center p-3 text-center transition-all shadow-inner"
                             style={{ backgroundColor: htmlCanvasColor }}>
                          <span className={`font-sans font-extrabold tracking-tight text-white ${htmlFontSize}`}>
                            Hello, World!
                          </span>
                        </div>
                        
                        <div className="flex flex-col gap-1.5 shrink-0 bg-white p-1.5 rounded-lg border border-slate-200">
                          <div className="flex gap-1">
                            <button
                              onClick={() => setHtmlCanvasColor("#0f172a")}
                              className="h-5 w-5 bg-slate-900 border border-slate-400 rounded text-transparent text-[8px]"
                              title="Set Slate background"
                            >s</button>
                            <button
                              onClick={() => setHtmlCanvasColor("#4f46e5")}
                              className="h-5 w-5 bg-indigo-600 border border-indigo-400 rounded text-transparent text-[8px]"
                              title="Set Indigo background"
                            >i</button>
                            <button
                              onClick={() => setHtmlCanvasColor("#ca8a04")}
                              className="h-5 w-5 bg-yellow-600 border border-yellow-400 rounded text-transparent text-[8px]"
                              title="Set Gold background"
                            >g</button>
                          </div>
                          <div className="flex gap-1 font-mono">
                            <button
                              onClick={() => setHtmlFontSize("text-xs")}
                              className="px-1 text-[8px] bg-slate-100 border border-slate-200 text-slate-600 rounded"
                            >10px</button>
                            <button
                              onClick={() => setHtmlFontSize("text-xl")}
                              className="px-1 text-[8px] bg-slate-100 border border-slate-200 text-slate-600 rounded whitespace-nowrap"
                            >22px</button>
                          </div>
                        </div>
                      </div>

                      <p className="text-[10px] text-slate-400 font-mono leading-normal">
                        Simulating dynamic css rules! Change parent canvas attributes to check flex elements directly.
                      </p>
                    </div>
                  )}

                  {/* Common complete check footer */}
                  <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono border-t border-slate-200 pt-2.5">
                    <span className="flex items-center gap-1.5">
                      <Code className="h-3 w-3 text-slate-400" />
                      Sandbox Active
                    </span>
                    <button
                      onClick={() => {
                        // Mark all steps of current tutorial as true
                        const totalSteps = selectedTutorial.steps.length;
                        const updated = { ...completedSteps };
                        for (let i = 0; i < totalSteps; i++) {
                          updated[`${selectedTutorial.id}-${i}`] = true;
                        }
                        setCompletedSteps(updated);
                        if (!unlockedBadges.includes(selectedTutorial.id)) {
                          setUnlockedBadges([...unlockedBadges, selectedTutorial.id]);
                        }
                      }}
                      className="text-indigo-600 hover:text-indigo-700 transition-colors uppercase font-bold text-[10px] tracking-wide flex items-center gap-1 cursor-pointer"
                    >
                      <CheckCircle className="h-3 w-3" /> Quick Certification
                    </button>
                  </div>

                </div>
              </div>

            </div>

            {/* Bottom rewards alert for lesson */}
            <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
              <div className="space-y-1 text-center sm:text-left">
                <span className="text-slate-400 font-mono block uppercase text-[10px]">Certificate Tracker</span>
                <p className="text-slate-550 leading-relaxed max-w-xl">
                  Completing this module signifies you understand Microsoft, Web Development, and Visual systems ready for real trade challenges.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    setCompletedSteps({});
                    setUnlockedBadges([]);
                    setExcelFormula("");
                    setExcelStatus("idle");
                    setSelectedBrandPalette("");
                  }}
                  className="flex items-center gap-1.5 text-slate-500 hover:text-slate-800 transition-colors font-mono py-1 px-3 border border-slate-200 bg-white shadow-sm rounded-md cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>Reset Progress</span>
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
