import React, { useState, useEffect } from "react";
import { ArrowRight, Sparkles, MessageSquare, Code, Globe, Play, CheckCircle } from "lucide-react";

interface LandingPageProps {
  onStartWithPrompt: (prompt: string) => void;
  setView: (view: string) => void;
}

export default function LandingPage({ onStartWithPrompt, setView }: LandingPageProps) {
  const [promptInput, setPromptInput] = useState("");
  const [activeStep, setActiveStep] = useState(0);
  const [mockLines, setMockLines] = useState<string[]>([]);
  
  const partnerLogos = ["Northline", "Fernway", "Loopwork", "Basecrew", "Hearth Co"];

  const steps = [
    { text: "Reading brand instructions...", duration: 1500 },
    { text: "Composing typography rules...", duration: 1000 },
    { text: "Drafting layout and grids...", duration: 1200 },
    { text: "Compiling Tailwind CSS components...", duration: 800 },
    { text: "Applying responsive boundaries...", duration: 1000 }
  ];

  // Simulated live-generation cycle on the landing page preview box
  useEffect(() => {
    let timer: NodeJS.Timeout;
    
    const runCycle = () => {
      setMockLines([]);
      setActiveStep(0);
      
      const addStep = (index: number) => {
        if (index < steps.length) {
          timer = setTimeout(() => {
            setMockLines(prev => [...prev, steps[index].text]);
            setActiveStep(index + 1);
            addStep(index + 1);
          }, steps[index].duration);
        } else {
          // Restart after some time
          timer = setTimeout(() => {
            runCycle();
          }, 3500);
        }
      };
      
      addStep(0);
    };

    runCycle();
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (promptInput.trim()) {
      onStartWithPrompt(promptInput.trim());
    } else {
      onStartWithPrompt("Add a pricing section with 3 tiers and a yearly toggle");
    }
  };

  return (
    <div className="min-h-[calc(100vh-76px)] bg-slate-950 text-white flex flex-col justify-between py-12 px-6 md:px-12">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-auto">
        {/* Left column */}
        <div className="lg:col-span-7 space-y-8 text-left" id="landing-hero-text">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI-NATIVE WEBSITE BUILDER</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-extrabold tracking-tight leading-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-400">
            Describe your SaaS.<br />
            Watch it <span className="bg-gradient-to-r from-violet-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent animate-pulse">build itself.</span>
          </h1>
          
          <p className="text-slate-400 text-lg md:text-xl font-sans font-normal leading-relaxed max-w-2xl">
            Weave turns a conversation into a production-ready site — sections, copy and styling generated and refined live, right in the browser.
          </p>
          
          {/* Main prompt input */}
          <form onSubmit={handleSubmit} className="relative max-w-xl group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-violet-600 via-indigo-500 to-cyan-400 rounded-2xl blur opacity-30 group-focus-within:opacity-60 transition duration-300"></div>
            <div className="relative flex items-center bg-slate-900 border border-slate-800/80 rounded-2xl p-2 pl-4">
              <input
                type="text"
                value={promptInput}
                onChange={(e) => setPromptInput(e.target.value)}
                placeholder="Add a pricing section with 3 tiers and a yearly toggle"
                className="w-full bg-transparent border-none text-white focus:outline-none focus:ring-0 text-sm md:text-base placeholder-slate-500 pr-12 font-sans"
                id="main-prompt-input"
              />
              <button
                type="submit"
                className="absolute right-3 p-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-xl shadow-lg transition-all duration-200 cursor-pointer flex items-center justify-center hover:scale-105"
                id="main-prompt-submit"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </form>

          {/* Trusted partners logos */}
          <div className="space-y-3.5 pt-4">
            <span className="text-xs uppercase tracking-widest text-slate-500 font-bold font-mono">POWERING SITES FOR TEAMS AT</span>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-slate-400 text-sm font-semibold tracking-wide">
              {partnerLogos.map((logo) => (
                <span key={logo} className="hover:text-white transition duration-200 cursor-default">
                  {logo}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right column (Mock browser canvas simulator) */}
        <div className="lg:col-span-5 relative" id="landing-mockup">
          <div className="absolute -inset-4 bg-gradient-to-tr from-violet-600/10 to-cyan-500/10 blur-2xl rounded-3xl"></div>
          
          <div className="relative bg-slate-900/60 border border-slate-800/80 rounded-2xl shadow-2xl overflow-hidden aspect-video md:aspect-[4/3] flex flex-col">
            {/* Browser top-bar */}
            <div className="bg-slate-950/80 px-4 py-3 flex items-center justify-between border-b border-slate-900">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
              </div>
              <div className="bg-slate-900 border border-slate-850 px-3 py-1 rounded-md text-[10px] text-slate-400 font-mono w-48 text-center truncate">
                weave.site/northline/pricing
              </div>
              <div className="w-4"></div>
            </div>

            {/* Inner dynamic content */}
            <div className="p-6 flex-1 flex flex-col justify-between bg-slate-950/40 font-sans relative">
              {/* Dynamic Step Toasts */}
              <div className="space-y-2">
                {mockLines.map((line, idx) => (
                  <div 
                    key={idx} 
                    className="flex items-center gap-2 text-xs text-slate-300 font-mono py-1 px-2.5 rounded bg-slate-900/40 border border-slate-900 animate-fadeIn"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-ping"></div>
                    <span>{line}</span>
                  </div>
                ))}
              </div>

              {/* Progress visual or completed block */}
              {activeStep < steps.length ? (
                <div className="space-y-4 p-4 border border-slate-850 bg-slate-900/10 rounded-xl">
                  <div className="h-6 w-1/3 bg-slate-800/40 rounded animate-pulse"></div>
                  <div className="space-y-2">
                    <div className="h-3 w-full bg-slate-800/20 rounded animate-pulse"></div>
                    <div className="h-3 w-5/6 bg-slate-800/20 rounded animate-pulse"></div>
                  </div>
                  <div className="flex gap-2">
                    <div className="h-8 w-20 bg-indigo-500/10 rounded border border-indigo-500/10"></div>
                    <div className="h-8 w-20 bg-slate-800/30 rounded"></div>
                  </div>
                </div>
              ) : (
                <div className="border border-indigo-500/30 bg-indigo-950/20 rounded-xl p-4 animate-scaleUp relative overflow-hidden">
                  <div className="absolute top-2 right-2 text-[10px] text-indigo-400 font-mono bg-indigo-500/10 px-1.5 py-0.5 rounded border border-indigo-500/15">PRO PLAN COMPONENT</div>
                  <span className="text-xs text-indigo-400 font-bold uppercase tracking-wider block mb-1">PRO PLAN</span>
                  <h3 class="text-lg font-bold text-white mb-2">Deploy your documents in seconds</h3>
                  <p className="text-slate-400 text-xs leading-relaxed mb-4">Northline Docs brings all your markdown files, API references, and user guides into one blazing-fast hub.</p>
                  <div className="flex gap-2">
                    <button className="px-3 py-1.5 bg-indigo-500 text-white rounded text-xs font-semibold">Start Free</button>
                    <button className="px-3 py-1.5 bg-slate-900 border border-slate-800 text-slate-300 rounded text-xs font-medium">View Docs</button>
                  </div>
                </div>
              )}

              {/* Toast notifier bottom right */}
              <div className="flex justify-end pt-4">
                {activeStep === steps.length ? (
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] text-emerald-400 font-mono animate-bounce">
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span>Hero section added</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[10px] text-indigo-400 font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-ping"></span>
                    <span>Generating hero section...</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features cards at bottom */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 mt-12 border-t border-slate-900/60 text-left">
        <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-900 hover:border-slate-800 transition duration-300">
          <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400 border border-indigo-500/20 mb-4">
            <MessageSquare className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-white mb-2">Chat to build</h3>
          <p className="text-slate-400 text-sm leading-relaxed">Type what you want changed — Weave edits the live page in place, instantly.</p>
        </div>
        <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-900 hover:border-slate-800 transition duration-300">
          <div className="w-10 h-10 rounded-lg bg-violet-500/10 flex items-center justify-center text-violet-400 border border-violet-500/20 mb-4">
            <Code className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-white mb-2">Real components</h3>
          <p className="text-slate-400 text-sm leading-relaxed">Every section Weave generates is production markup, never a static image.</p>
        </div>
        <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-900 hover:border-slate-800 transition duration-300">
          <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 border border-cyan-500/20 mb-4">
            <Globe className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-white mb-2">Publish instantly</h3>
          <p className="text-slate-400 text-sm leading-relaxed">Ship to your own domain the moment your site looks right — no handoff.</p>
        </div>
      </div>
    </div>
  );
}
