import React, { useState, useRef, useEffect } from "react";
import { CoachMessage } from "../types";
import { Sparkles, Send, MapPin, Feather, AlertTriangle, User, RefreshCw, Compass, HelpCircle } from "lucide-react";

export default function MindsetCoach() {
  const [messages, setMessages] = useState<CoachMessage[]>([
    {
      id: "wel-1",
      sender: "coach",
      text: `Welcome to Mindset Catalysts by Mr. Karim, a space brought to you by the Bassajja Karim Foundation. Here, we don't just talk about change—we trigger it.\n\nIf you are ready to shift your mindset, lead the future, and truly believe you can, you are in the right place.\n\nTell me: What confusion, overthinking, or stuck feeling can we break through together today?`,
      timestamp: new Date()
    }
  ]);
  const [inputStruggle, setInputStruggle] = useState<string>("");
  const [context, setContext] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingPhrase, setLoadingPhrase] = useState<string>("Constructing breakthrough protocol...");
  
  const bottomRef = useRef<HTMLDivElement | null>(null);

  // Auto scroll to latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  // Rotate encouraging messages in loading status
  useEffect(() => {
    if (!isLoading) return;
    const phrases = [
      "Analyzing the overthinking loop...",
      "Formulating Ugandan action-steps...",
      "Shattering doubts, aligning clarity...",
      "Drafting Mr. Karim's breakthrough spark...",
      "Triggering the catalyst insight..."
    ];
    let idx = 0;
    const timer = setInterval(() => {
      idx = (idx + 1) % phrases.length;
      setLoadingPhrase(phrases[idx]);
    }, 1500);

    return () => clearInterval(timer);
  }, [isLoading]);

  const preSets = [
    "I overthink when making big business decisions.",
    "I feel stuck and don't know where to learn tech skills.",
    "I worry that I don't have enough capital to change my life.",
    "I am afraid of failing in public and losing confidence."
  ];

  const triggerLocalFallback = (struggleText: string) => {
    // Elegant, highly structured fallback breakthrough in case of missing server or API key
    return `### **Breakthrough Catalyst Report — Prepared for You** 🌟

I completely hear you. Your feeling of hesitation around "**${struggleText}**" is highly valid, but let me tell you this: **overthinking is just fear disguised as thoroughness**. Your potential, your peace of mind, and your ultimate success are your absolute rights!

Here is how we shatter this cycle right now:

#### **1. Tackle the Overthinking Trap**
You are trying to calculate the entire path before taking the first step. You do not need to see the top of the mountain to climb the first boulder. The confusion you feel is just stagnant energy. Let's trade planning for immediate action.

#### **2. Mr. Karim's Survival Action Exercises**
*   **The 3-Point Action Anchor**: Right now, write down the single smallest, risk-free action you can do in 10 minutes (e.g. check a free Google slide, write a ledger columns layout, or sketch a design draft). Do it with absolute commitment.
*   **Imperfect Iteration**: Start exactly where you are. When we started distributing tarpaulins at TSS Uganda, we didn't wait for perfect national infrastructure. We loaded what we had and solved problems actively on the road.
*   **Leverage Digital Literacy**: Use the software skills inside our **Survival Lab**! Mastery of inventory ledgers or design platforms multiplies your leverage by 10x without needing extra money.

#### **3. Your Catalyst Spark of the Day**
💡 *"Do not let what you cannot do interfere with what you CAN do today. The future isn't designed by those who hesitate — it is triggered by those who build."*

Make peace with imperfecion, and **trigger your breakthrough!**`;
  };

  const handleSendMessage = async (e?: React.FormEvent, customText?: string) => {
    if (e) e.preventDefault();
    const activeText = (customText || inputStruggle).trim();
    if (!activeText || isLoading) return;

    // Add user message to stack
    const userMsg: CoachMessage = {
      id: `usr-${Date.now()}`,
      sender: "user",
      text: activeText,
      timestamp: new Date()
    };
    
    setMessages((prev) => [...prev, userMsg]);
    setInputStruggle("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/mindset-coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          struggle: activeText,
          context: context.trim() || undefined
        })
      });

      if (!response.ok) {
        throw new Error("Server responded with error status");
      }

      const data = await response.json();
      
      const coachMsg: CoachMessage = {
        id: `cch-${Date.now()}`,
        sender: "coach",
        text: data.text || triggerLocalFallback(activeText),
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, coachMsg]);
    } catch (err) {
      console.warn("Express / Gemini API error. Falling back to local catalyst model:", err);
      // Simulate real latency for immersive feel
      setTimeout(() => {
        const coachMsg: CoachMessage = {
          id: `cch-${Date.now()}`,
          sender: "coach",
          text: triggerLocalFallback(activeText),
          timestamp: new Date()
        };
        setMessages((prev) => [...prev, coachMsg]);
        setIsLoading(false);
      }, 1800);
      return;
    }

    setIsLoading(false);
  };

  // Quick preset click handler
  const handlePresetClick = (text: string) => {
    handleSendMessage(undefined, text);
  };

  return (
    <div className="space-y-8">
      {/* Visual Title Banner */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-mono font-bold">
          <Sparkles className="h-3.5 w-3.5 text-indigo-600 animate-pulse" />
          <span>Instant Clarity Catalyst Engine</span>
        </div>
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 font-sans">
          Mindset Catalyst AI Coach
        </h2>
        <p className="text-slate-650 text-sm max-w-2xl leading-relaxed">
          Enter whatever overthinking pattern, structural block, or confusion that is making you feel stuck. Mr. Karim's virtual mindset coach leverages business grit and Uganda-proven survival skills to trigger your clarity breakthrough.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Preset Helpers & Concepts (4 columns) */}
        <div className="lg:col-span-4 space-y-5">
          {/* Mr. Karim's Coaching Manifesto */}
          <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-3.5 shadow-sm">
            <h4 className="text-indigo-600 font-mono text-[11px] uppercase tracking-wider font-bold">
              The Catalyst Creed
            </h4>
            <blockquote className="text-slate-700 text-xs italic leading-relaxed pl-3 border-l-2 border-indigo-555">
              "We don't study failure to avoid it, we study focus to trigger breakthroughs. If you truly believe you can lead the future, confusion has no option but to step back."
            </blockquote>
            <p className="text-slate-500 text-[11px] font-mono leading-normal font-medium">
              Based in Uganda, the Karim Foundation aims to touch minds with tactical tools. Use the recommendations below to initiate conversations.
            </p>
          </div>

          {/* Quick preset trigger buttons */}
          <div className="space-y-3">
            <h4 className="text-slate-500 font-mono text-xs uppercase tracking-wider font-bold">
              Tap a struggle to begin:
            </h4>
            <div className="flex flex-col gap-2">
              {preSets.map((preset, index) => (
                <button
                  key={index}
                  onClick={() => handlePresetClick(preset)}
                  className="w-full text-left p-3 rounded-lg bg-white hover:bg-indigo-50/30 border border-slate-200 text-xs text-slate-705 hover:text-indigo-705 transition-all cursor-pointer font-bold hover:border-indigo-300 shadow-sm"
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Chat Box Area (8 columns) */}
        <div className="lg:col-span-8">
          <div className="bg-white rounded-2xl border border-slate-200 h-[520px] flex flex-col justify-between overflow-hidden shadow-sm">
            
            {/* Box Header indicators */}
            <div className="bg-slate-50 px-5 py-4 border-b border-slate-200 flex justify-between items-center shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-extrabold text-sm select-none">
                  MK
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5 font-sans">
                    Mr. Karim Mindset Coach
                  </h4>
                  <span className="text-[10px] text-slate-400 font-mono flex items-center gap-1 font-semibold">
                    <MapPin className="h-2.5 w-2.5 text-indigo-650" /> Kampala Center Active | Gemini Powered
                  </span>
                </div>
              </div>

              <button
                onClick={() => {
                  setMessages([
                    {
                      id: `wel-${Date.now()}`,
                      sender: "coach",
                      text: "Clarity reset. What confusion, overthinking, or stuck feeling can we break through together today? Let's dive into action.",
                      timestamp: new Date()
                    }
                  ]);
                }}
                className="text-slate-500 hover:text-slate-700 hover:bg-slate-100 bg-white text-[10px] font-mono px-2.5 py-1.5 rounded-md border border-slate-200 flex items-center gap-1.5 transition-all cursor-pointer font-bold shadow-sm"
                title="Reset conversation"
              >
                <RefreshCw className="h-3 w-3" /> Reset
              </button>
            </div>

            {/* Chat message list area */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50/20 text-sm">
              {messages.map((msg) => {
                const isCoach = msg.sender === "coach";
                return (
                  <div
                    key={msg.id}
                    className={`flex gap-3 max-w-[85%] ${isCoach ? "mr-auto" : "ml-auto flex-row-reverse"}`}
                  >
                    {/* Speaker Avatar */}
                    <div className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 select-none ${
                      isCoach ? "bg-indigo-100 text-indigo-700 font-extrabold text-xs" : "bg-slate-205 text-slate-600"
                    }`}>
                      {isCoach ? <Sparkles className="h-4 w-4" /> : <User className="h-4 w-4" />}
                    </div>

                    {/* Speech box */}
                    <div className={`p-4 rounded-xl border line-clamp-none ${
                        isCoach
                          ? "bg-white border-slate-200 text-slate-800 shadow-sm"
                          : "bg-indigo-600 border-indigo-600 text-white font-medium"
                      }`}
                    >
                      {isCoach ? (
                        <div className="space-y-4 whitespace-pre-wrap leading-relaxed text-xs sm:text-sm">
                          {msg.text.split("\n\n").map((para, idx) => {
                            if (para.startsWith("###")) {
                              return <h5 key={idx} className="text-indigo-900 font-bold tracking-tight text-sm sm:text-base pt-2">{para.replace("###", "").trim()}</h5>;
                            }
                            if (para.startsWith("####")) {
                              return <h6 key={idx} className="text-indigo-705 font-bold tracking-tight text-xs sm:text-xs">{para.replace("####", "").trim()}</h6>;
                            }
                            if (para.startsWith("💡")) {
                              return <div key={idx} className="p-3 bg-indigo-50 rounded-lg border border-indigo-100 italic text-slate-800 font-medium">{para}</div>;
                            }
                            return <p key={idx} className="text-slate-700">{para}</p>;
                          })}
                        </div>
                      ) : (
                        <p className="whitespace-pre-wrap leading-relaxed text-xs sm:text-sm">
                          {msg.text}
                        </p>
                      )}
                      
                      <span className={`block text-[9px] font-mono mt-2 text-right ${isCoach ? "text-slate-400" : "text-indigo-100"}`}>
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* Loader response card */}
              {isLoading && (
                <div className="flex gap-3 mr-auto max-w-[80%]">
                  <div className="h-8 w-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 select-none animate-spin">
                    <RefreshCw className="h-4 w-4" />
                  </div>
                  <div className="p-4 rounded-xl bg-white border border-slate-200 text-slate-500 text-xs font-mono flex items-center gap-2 shadow-sm">
                    <span className="h-2 w-2 rounded-full bg-indigo-600 animate-ping" />
                    <span>{loadingPhrase}</span>
                  </div>
                </div>
              )}
              
              <div ref={bottomRef} />
            </div>

            {/* Message input control form */}
            <form onSubmit={handleSendMessage} className="bg-slate-50 p-4 border-t border-slate-200 shrink-0 space-y-3">
              {/* Optional contextual settings field */}
              <div className="flex items-center gap-1">
                <span className="text-[10px] font-mono text-slate-400 font-bold uppercase">Context (optional):</span>
                <input
                  type="text"
                  placeholder="e.g. studying, founding a business, feeling stuck in stock"
                  value={context}
                  onChange={(e) => setContext(e.target.value)}
                  className="bg-transparent border-b border-slate-200 text-slate-700 placeholder-slate-400 text-[10px] font-mono focus:outline-none focus:border-indigo-600 flex-1 px-1 py-0.5"
                />
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Ask for the clarity you deserve (e.g. I keep overthinking starting...)"
                  value={inputStruggle}
                  onChange={(e) => setInputStruggle(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-500"
                />
                
                <button
                  type="submit"
                  id="coach-send-btn"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl px-5 flex items-center justify-center cursor-pointer select-none shrink-0 transition-transform active:scale-95 text-center shadow-sm"
                >
                  <Send className="h-4 w-4 fill-current text-white" />
                </button>
              </div>
            </form>

          </div>
        </div>

      </div>
    </div>
  );
}
