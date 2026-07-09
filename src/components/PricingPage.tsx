import React, { useState } from "react";
import { Check, HelpCircle, ChevronDown, ChevronUp } from "lucide-react";
import { FAQ_ITEMS } from "../data";

export default function PricingPage() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("monthly");
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  const tiers = [
    {
      name: "STARTER",
      price: 0,
      description: "For trying Weave on a single project.",
      buttonText: "Start free",
      features: [
        "1 published site",
        "50 AI edits / month",
        "Weave subdomain"
      ],
      popular: false,
    },
    {
      name: "PRO",
      price: billingPeriod === "monthly" ? 29 : 23,
      description: "For shipping real products to real customers.",
      buttonText: "Start free trial",
      features: [
        "Unlimited published sites",
        "Unlimited AI edits",
        "Custom domain setup",
        "Priority generation speed"
      ],
      popular: true,
    },
    {
      name: "TEAM",
      price: billingPeriod === "monthly" ? 79 : 63,
      description: "For teams building and reviewing together.",
      buttonText: "Talk to sales",
      features: [
        "Everything in Pro",
        "10 team seats included",
        "Shared component library"
      ],
      popular: false,
    }
  ];

  return (
    <div className="bg-slate-950 text-white py-16 px-6 md:px-12 font-sans min-h-[calc(100vh-76px)]">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Header */}
        <div className="text-center space-y-4 max-w-xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-display font-extrabold tracking-tight">Simple pricing that scales with you</h1>
          <p className="text-slate-400 text-sm md:text-base leading-relaxed">Start free. Upgrade when you're ready to publish and invite your team.</p>
        </div>

        {/* Toggle */}
        <div className="flex items-center justify-center gap-4">
          <div className="p-1.5 bg-slate-900 border border-slate-850 rounded-xl inline-flex items-center gap-1">
            <button 
              onClick={() => setBillingPeriod("monthly")}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                billingPeriod === "monthly" 
                  ? "bg-violet-600 text-white" 
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Monthly
            </button>
            <button 
              onClick={() => setBillingPeriod("yearly")}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                billingPeriod === "yearly" 
                  ? "bg-violet-600 text-white" 
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Yearly
            </button>
          </div>
          <span className="text-[10px] md:text-xs font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/15 py-1 px-2.5 rounded-full animate-pulse">
            Save 20% yearly
          </span>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {tiers.map((tier) => (
            <div 
              key={tier.name}
              className={`p-8 bg-slate-900/40 rounded-2xl border transition-all duration-300 relative flex flex-col justify-between hover:scale-[1.01] ${
                tier.popular 
                  ? "border-violet-500 ring-2 ring-violet-500/20 shadow-xl shadow-violet-500/5 bg-slate-900/60" 
                  : "border-slate-850"
              }`}
              id={`pricing-card-${tier.name.toLowerCase()}`}
            >
              {tier.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-violet-500 to-violet-600 text-[10px] font-black uppercase text-white rounded-full tracking-wider shadow shadow-violet-600/30">
                  Most Popular
                </span>
              )}

              <div>
                <span className="text-xs font-mono font-black tracking-widest text-slate-500 uppercase">{tier.name}</span>
                <div className="flex items-baseline gap-1 my-6">
                  <span className="text-5xl font-display font-extrabold">${tier.price}</span>
                  <span className="text-slate-500 text-sm">/ month</span>
                </div>
                <p className="text-slate-400 text-xs md:text-sm mb-8 leading-relaxed">{tier.description}</p>
                
                <ul className="space-y-4 mb-8 text-xs md:text-sm">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2.5 text-slate-300">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 stroke-[3]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button 
                className={`w-full py-3 text-xs md:text-sm font-bold rounded-lg transition-all duration-200 cursor-pointer ${
                  tier.popular 
                    ? "bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white shadow-lg shadow-violet-500/20" 
                    : "bg-slate-900/60 hover:bg-slate-800 text-slate-300 border border-slate-800"
                }`}
              >
                {tier.buttonText}
              </button>
            </div>
          ))}
        </div>

        {/* FAQs Accordion */}
        <div className="max-w-3xl mx-auto pt-8 border-t border-slate-900/80">
          <div className="text-center space-y-4 mb-10">
            <h2 className="text-2xl md:text-3xl font-display font-bold">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            {FAQ_ITEMS.map((item, index) => {
              const isExpanded = expandedFaq === index;
              return (
                <div 
                  key={index} 
                  className="bg-slate-900/40 border border-slate-850 rounded-xl overflow-hidden transition-all duration-300 hover:border-slate-800"
                >
                  <button 
                    onClick={() => toggleFaq(index)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left cursor-pointer hover:bg-slate-900/20"
                  >
                    <span className="font-semibold text-sm md:text-base pr-4 text-slate-100">{item.question}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-4.5 h-4.5 text-slate-400 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4.5 h-4.5 text-slate-400 shrink-0" />
                    )}
                  </button>
                  {isExpanded && (
                    <div className="px-6 pb-5 text-xs md:text-sm text-slate-400 leading-relaxed border-t border-slate-900/40 pt-3 bg-slate-900/10">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
