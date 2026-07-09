import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Initialize Gemini client lazily if the key exists
let aiClient: GoogleGenAI | null = null;
function getGeminiClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
      aiClient = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
  }
  return aiClient;
}

// Default template page sections for rich initial content
const DEFAULT_TEMPLATES: Record<string, Array<{ id: string; type: string; name: string; html: string }>> = {
  "northline": [
    {
      id: "hero-1",
      type: "hero",
      name: "Hero Section",
      html: `
<section class="relative bg-slate-950 text-white py-24 px-6 md:px-12 overflow-hidden border-b border-slate-900">
  <div class="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent"></div>
  <div class="max-w-5xl mx-auto relative z-10 text-center">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-6 uppercase tracking-wider">
      <span class="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse"></span> Documentation Hub
    </span>
    <h1 class="text-4xl md:text-6xl font-sans font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-400">
      Deploy your documentation <br class="hidden md:inline"/><span class="text-blue-400">in seconds, not hours</span>
    </h1>
    <p class="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 font-sans font-normal leading-relaxed">
      Northline Docs brings all your markdown files, API references, and user guides into one blazing-fast, beautiful hub that search engines and developers will love.
    </p>
    <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
      <button class="w-full sm:w-auto px-8 py-3.5 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg shadow-lg shadow-blue-500/20 transition-all duration-200 cursor-pointer">
        Get Started Free
      </button>
      <button class="w-full sm:w-auto px-8 py-3.5 bg-slate-900 hover:bg-slate-850 text-slate-300 font-medium rounded-lg border border-slate-800 transition-all duration-200 cursor-pointer">
        View Live Demo
      </button>
    </div>
  </div>
</section>`
    },
    {
      id: "features-1",
      type: "features",
      name: "Key Features",
      html: `
<section class="bg-slate-950 text-slate-300 py-20 px-6 md:px-12 border-b border-slate-900">
  <div class="max-w-6xl mx-auto">
    <div class="text-center mb-16">
      <h2 class="text-3xl font-bold text-white mb-4">Engineered for Technical Writers</h2>
      <p class="text-slate-400 max-w-xl mx-auto">Everything you need to write and host world-class developer docs without managing complex static generators.</p>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div class="p-8 bg-slate-900/50 rounded-xl border border-slate-800 hover:border-blue-500/30 transition-all duration-300">
        <div class="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center mb-6 border border-blue-500/20">
          <svg class="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
        </div>
        <h3 class="text-xl font-semibold text-white mb-3">Instant Markdown Parsing</h3>
        <p class="text-slate-400 leading-relaxed text-sm">Simply upload your MDX/Markdown folders or link your Github repository, and we'll compile it into searchable static pages instantly.</p>
      </div>
      <div class="p-8 bg-slate-900/50 rounded-xl border border-slate-800 hover:border-blue-500/30 transition-all duration-300">
        <div class="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center mb-6 border border-blue-500/20">
          <svg class="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
        </div>
        <h3 class="text-xl font-semibold text-white mb-3">Ultra-Fast Global Search</h3>
        <p class="text-slate-400 leading-relaxed text-sm">Powered by Algolia-grade client indexing. Your users can search commands, headers, and code snippets in milliseconds with zero setup.</p>
      </div>
      <div class="p-8 bg-slate-900/50 rounded-xl border border-slate-800 hover:border-blue-500/30 transition-all duration-300">
        <div class="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center mb-6 border border-blue-500/20">
          <svg class="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"/></svg>
        </div>
        <h3 class="text-xl font-semibold text-white mb-3">Custom Interactive Playgrounds</h3>
        <p class="text-slate-400 leading-relaxed text-sm">Embed live API terminals, request logs, copyable code components, and dynamic request executors directly inside your page flow.</p>
      </div>
    </div>
  </div>
</section>`
    }
  ],
  "orbit": [
    {
      id: "hero-2",
      type: "hero",
      name: "Hero Section",
      html: `
<section class="relative bg-slate-950 text-white py-28 px-6 md:px-12 overflow-hidden border-b border-slate-900">
  <div class="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.2),rgba(255,255,255,0))]"></div>
  <div class="max-w-4xl mx-auto relative z-10 text-center">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-violet-500/10 text-violet-400 border border-violet-500/20 mb-6 tracking-wide">
      ✨ Orbit SaaS Platform
    </span>
    <h1 class="text-5xl md:text-7xl font-sans font-extrabold tracking-tight mb-8">
      Scale your business to the <span class="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">outer atmosphere</span>
    </h1>
    <p class="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
      Orbit is the universal dashboard mapping all your product metrics, database health, user interactions, and active workflows in one beautiful, cohesive dashboard.
    </p>
    <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
      <button class="w-full sm:w-auto px-8 py-3.5 bg-violet-500 hover:bg-violet-600 text-white font-medium rounded-lg transition-all shadow-lg shadow-violet-500/25 cursor-pointer">
        Launch Your Orbit
      </button>
      <button class="w-full sm:w-auto px-8 py-3.5 bg-slate-900 hover:bg-slate-800 text-slate-300 font-medium rounded-lg border border-slate-800 transition-all cursor-pointer">
        Watch Product Video
      </button>
    </div>
  </div>
</section>`
    },
    {
      id: "features-2",
      type: "features",
      name: "Key Analytics Grid",
      html: `
<section class="bg-slate-950 text-slate-300 py-20 px-6 md:px-12 border-b border-slate-900">
  <div class="max-w-6xl mx-auto">
    <div class="text-center mb-16">
      <h2 class="text-3xl font-extrabold text-white mb-4">Complete Mission Control</h2>
      <p class="text-slate-400 max-w-lg mx-auto">Everything monitored, calculated, and optimized globally to push your conversion metrics higher.</p>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div class="p-8 bg-slate-900/40 rounded-xl border border-slate-800/80 hover:border-violet-500/20 transition-all">
        <h3 class="text-xl font-bold text-white mb-3">Predictive Funnels</h3>
        <p class="text-slate-400 text-sm mb-6 leading-relaxed">Use cohort machine learning to predict which campaigns, emails, or user flows will convert prospects into premium users with 94% precision.</p>
        <div class="h-32 bg-slate-950/60 rounded-lg p-4 border border-slate-800 flex items-end gap-3 justify-between">
          <div class="w-1/6 bg-violet-500/20 rounded h-[30%] border border-violet-500/10"></div>
          <div class="w-1/6 bg-violet-500/30 rounded h-[45%] border border-violet-500/20"></div>
          <div class="w-1/6 bg-violet-500/40 rounded h-[60%] border border-violet-500/30"></div>
          <div class="w-1/6 bg-violet-500/60 rounded h-[80%] border border-violet-500/50"></div>
          <div class="w-1/6 bg-violet-500 rounded h-[100%]"></div>
        </div>
      </div>
      <div class="p-8 bg-slate-900/40 rounded-xl border border-slate-800/80 hover:border-violet-500/20 transition-all">
        <h3 class="text-xl font-bold text-white mb-3">Distributed State Engine</h3>
        <p class="text-slate-400 text-sm mb-6 leading-relaxed">Sync variables instantly to Edge networks globally, ensuring active user lists, cache records, and feature flags load with single-digit microsecond latencies.</p>
        <div class="h-32 bg-slate-950/60 rounded-lg p-4 border border-slate-800 flex items-center justify-center text-center">
          <div class="flex items-center gap-4">
            <div class="flex flex-col items-center">
              <span class="text-xs text-violet-400 font-mono">EDGE.US</span>
              <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
            </div>
            <div class="w-16 h-0.5 bg-slate-800 relative">
              <span class="absolute top-1/2 left-1/2 w-1.5 h-1.5 bg-violet-400 rounded-full -translate-x-1/2 -translate-y-1/2"></span>
            </div>
            <div class="flex flex-col items-center">
              <span class="text-xs text-violet-400 font-mono">EDGE.EU</span>
              <span class="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>`
    }
  ]
};

// Generates beautiful responsive HTML content based on prompts
function generateMockResponse(prompt: string, currentSections: any[] = []): any[] {
  const p = prompt.toLowerCase();
  
  // If the prompt is specifically asking to update/change styling, edit the last or active section
  if (p.includes("color") || p.includes("emerald") || p.includes("dark mode") || p.includes("light mode") || p.includes("theme") || p.includes("green") || p.includes("blue") || p.includes("violet")) {
    let colorClass = "bg-slate-950 text-white border-slate-900";
    let accentColor = "blue-500";
    let hoverAccent = "blue-600";
    let accentText = "text-blue-400";
    let ringBg = "blue-500/10";
    
    if (p.includes("emerald") || p.includes("green")) {
      colorClass = "bg-zinc-950 text-white border-zinc-900";
      accentColor = "emerald-500";
      hoverAccent = "emerald-600";
      accentText = "text-emerald-400";
      ringBg = "emerald-500/10";
    } else if (p.includes("violet") || p.includes("purple") || p.includes("orbit")) {
      colorClass = "bg-slate-950 text-white border-slate-900";
      accentColor = "violet-500";
      hoverAccent = "violet-600";
      accentText = "text-violet-400";
      ringBg = "violet-500/10";
    } else if (p.includes("light")) {
      colorClass = "bg-white text-slate-900 border-slate-200";
      accentColor = "blue-600";
      hoverAccent = "blue-700";
      accentText = "text-blue-600";
      ringBg = "blue-500/5";
    }

    return currentSections.map(sec => {
      let updatedHtml = sec.html;
      // Basic dynamic replacement of backgrounds and borders for demo mockup purposes
      updatedHtml = updatedHtml
        .replace(/bg-slate-950/g, p.includes("light") ? "bg-white" : p.includes("emerald") ? "bg-zinc-950" : "bg-slate-950")
        .replace(/text-white/g, p.includes("light") ? "text-slate-900" : "text-white")
        .replace(/text-slate-300/g, p.includes("light") ? "text-slate-700" : "text-slate-300")
        .replace(/text-slate-400/g, p.includes("light") ? "text-slate-500" : "text-slate-400")
        .replace(/border-slate-900/g, p.includes("light") ? "border-slate-150" : p.includes("emerald") ? "border-zinc-900" : "border-slate-900")
        .replace(/border-slate-800/g, p.includes("light") ? "border-slate-200" : p.includes("emerald") ? "border-zinc-800" : "border-slate-800")
        .replace(/bg-slate-900/g, p.includes("light") ? "bg-slate-50" : p.includes("emerald") ? "bg-zinc-900" : "bg-slate-900")
        .replace(/blue-500/g, accentColor)
        .replace(/blue-600/g, hoverAccent)
        .replace(/blue-400/g, accentText)
        .replace(/blue-500\/10/g, ringBg)
        .replace(/violet-500/g, accentColor)
        .replace(/violet-600/g, hoverAccent)
        .replace(/violet-400/g, accentText)
        .replace(/violet-500\/10/g, ringBg);
        
      return { ...sec, html: updatedHtml };
    });
  }

  // Generate specific types of sections based on tags
  if (p.includes("pricing")) {
    const isYearly = p.includes("yearly") || p.includes("discount") || p.includes("20%");
    const accent = p.includes("emerald") || p.includes("green") ? "emerald" : "blue";
    const bgClass = p.includes("light") ? "bg-white" : "bg-slate-950";
    const borderClass = p.includes("light") ? "border-slate-200" : "border-slate-900";
    const cardBgClass = p.includes("light") ? "bg-slate-50 border-slate-200" : "bg-slate-900 border-slate-800";
    const textClass = p.includes("light") ? "text-slate-900" : "text-white";
    const textSecondaryClass = p.includes("light") ? "text-slate-500" : "text-slate-400";
    
    const newSection = {
      id: "pricing-" + Date.now(),
      type: "pricing",
      name: "Pricing Section",
      html: `
<section class="${bgClass} ${textClass} py-20 px-6 md:px-12 border-b ${borderClass}">
  <div class="max-w-6xl mx-auto">
    <div class="text-center mb-12">
      <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-${accent}-500/10 text-${accent}-400 border border-${accent}-500/20 mb-4 tracking-wider uppercase">
        Flexible Pricing Plans
      </span>
      <h2 class="text-3xl md:text-5xl font-sans font-extrabold tracking-tight mb-4">Simple pricing that scales with you</h2>
      <p class="${textSecondaryClass} max-w-xl mx-auto">Start free. Upgrade when you're ready to publish and invite your team. Clear tiers, absolute transparency.</p>
    </div>
    
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
      <!-- Starter Card -->
      <div class="p-8 ${cardBgClass} rounded-2xl border transition-all hover:scale-[1.01] flex flex-col justify-between">
        <div>
          <h3 class="text-xl font-bold mb-2">STARTER</h3>
          <p class="${textSecondaryClass} text-sm mb-6">For testing ideas and small scale portfolios.</p>
          <div class="flex items-baseline gap-1 mb-8">
            <span class="text-4xl md:text-5xl font-extrabold font-sans">$0</span>
            <span class="${textSecondaryClass} text-sm">/ month</span>
          </div>
          <ul class="space-y-4 mb-8 text-sm">
            <li class="flex items-center gap-2">
              <svg class="w-5 h-5 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
              <span>1 published site</span>
            </li>
            <li class="flex items-center gap-2">
              <svg class="w-5 h-5 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
              <span>50 AI edits / month</span>
            </li>
            <li class="flex items-center gap-2">
              <svg class="w-5 h-5 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
              <span>Weave subdomain</span>
            </li>
          </ul>
        </div>
        <button class="w-full py-3 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-lg transition border border-slate-700 cursor-pointer">Start free</button>
      </div>

      <!-- Pro Card -->
      <div class="p-8 bg-slate-900 border-2 border-${accent}-500 rounded-2xl transition-all hover:scale-[1.01] relative flex flex-col justify-between shadow-xl shadow-${accent}-500/5">
        <span class="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-${accent}-500 to-${accent}-600 text-white text-[10px] font-black uppercase rounded-full tracking-wider shadow">Most Popular</span>
        <div>
          <h3 class="text-xl font-bold mb-2 text-white">PRO</h3>
          <p class="${textSecondaryClass} text-sm mb-6">For real projects, startups and established SaaS.</p>
          <div class="flex items-baseline gap-1 mb-8">
            <span class="text-4xl md:text-5xl font-extrabold text-white font-sans">${isYearly ? "$23" : "$29"}</span>
            <span class="${textSecondaryClass} text-sm">/ month</span>
            ${isYearly ? '<span class="text-emerald-400 text-xs ml-2 font-semibold">Billed annually</span>' : ''}
          </div>
          <ul class="space-y-4 mb-8 text-sm text-slate-300">
            <li class="flex items-center gap-2">
              <svg class="w-5 h-5 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
              <span>Unlimited published sites</span>
            </li>
            <li class="flex items-center gap-2">
              <svg class="w-5 h-5 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
              <span>Unlimited AI edits</span>
            </li>
            <li class="flex items-center gap-2">
              <svg class="w-5 h-5 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
              <span>Custom domain setup</span>
            </li>
            <li class="flex items-center gap-2">
              <svg class="w-5 h-5 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
              <span>Priority generation speed</span>
            </li>
          </ul>
        </div>
        <button class="w-full py-3 bg-${accent}-500 hover:bg-${accent}-600 text-white font-bold rounded-lg shadow-lg shadow-${accent}-500/20 transition cursor-pointer">Start free trial</button>
      </div>

      <!-- Team Card -->
      <div class="p-8 ${cardBgClass} rounded-2xl border transition-all hover:scale-[1.01] flex flex-col justify-between">
        <div>
          <h3 class="text-xl font-bold mb-2">TEAM</h3>
          <p class="${textSecondaryClass} text-sm mb-6">For multi-user teams and agencies.</p>
          <div class="flex items-baseline gap-1 mb-8">
            <span class="text-4xl md:text-5xl font-extrabold font-sans">${isYearly ? "$63" : "$79"}</span>
            <span class="${textSecondaryClass} text-sm">/ month</span>
          </div>
          <ul class="space-y-4 mb-8 text-sm">
            <li class="flex items-center gap-2">
              <svg class="w-5 h-5 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
              <span>Everything in Pro</span>
            </li>
            <li class="flex items-center gap-2">
              <svg class="w-5 h-5 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
              <span>10 team seats included</span>
            </li>
            <li class="flex items-center gap-2">
              <svg class="w-5 h-5 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
              <span>Shared component library</span>
            </li>
          </ul>
        </div>
        <button class="w-full py-3 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-lg transition border border-slate-700 cursor-pointer">Talk to sales</button>
      </div>
    </div>
  </div>
</section>`
    };
    return [...currentSections.filter(s => s.type !== "pricing"), newSection];
  }

  if (p.includes("contact") || p.includes("form") || p.includes("email")) {
    const newSection = {
      id: "contact-" + Date.now(),
      type: "contact",
      name: "Contact Form",
      html: `
<section class="bg-slate-950 text-white py-20 px-6 md:px-12 border-b border-slate-900">
  <div class="max-w-4xl mx-auto">
    <div class="text-center mb-12">
      <h2 class="text-3xl md:text-4xl font-bold tracking-tight mb-4">Let's build together</h2>
      <p class="text-slate-400 max-w-lg mx-auto">Have questions about integrations, volume rates, or technical specs? Get in touch with our team.</p>
    </div>
    <div class="p-8 bg-slate-900/50 rounded-2xl border border-slate-800 max-w-2xl mx-auto">
      <form class="space-y-6" onsubmit="event.preventDefault(); alert('Message sent successfully!');">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label class="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">First Name</label>
            <input type="text" class="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-lg text-white focus:border-blue-500 focus:outline-none transition-all" placeholder="Sarah"/>
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Last Name</label>
            <input type="text" class="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-lg text-white focus:border-blue-500 focus:outline-none transition-all" placeholder="Connor"/>
          </div>
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Work Email</label>
          <input type="email" class="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-lg text-white focus:border-blue-500 focus:outline-none transition-all" placeholder="sara@example.com"/>
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Message</label>
          <textarea rows="4" class="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-lg text-white focus:border-blue-500 focus:outline-none transition-all" placeholder="Tell us about your project..."></textarea>
        </div>
        <button type="submit" class="w-full py-4 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-lg shadow-lg shadow-blue-500/25 transition-all duration-200 cursor-pointer">
          Send Secure Message
        </button>
      </form>
    </div>
  </div>
</section>`
    };
    return [...currentSections, newSection];
  }

  if (p.includes("faq") || p.includes("accordion") || p.includes("question")) {
    const newSection = {
      id: "faq-" + Date.now(),
      type: "faq",
      name: "FAQ Section",
      html: `
<section class="bg-slate-950 text-white py-20 px-6 md:px-12 border-b border-slate-900">
  <div class="max-w-4xl mx-auto">
    <div class="text-center mb-16">
      <h2 class="text-3xl font-extrabold mb-4 text-center">Frequently Asked Questions</h2>
      <p class="text-slate-400 max-w-lg mx-auto">Everything you need to know about publishing, plan limits, and technical custom domains.</p>
    </div>
    <div class="space-y-4">
      <div class="bg-slate-900/60 p-6 rounded-xl border border-slate-800 hover:border-slate-700/60 transition">
        <h3 class="text-lg font-bold mb-2 flex items-center justify-between text-white">
          <span>Can I switch plans later?</span>
          <span class="text-blue-400">+</span>
        </h3>
        <p class="text-slate-400 text-sm leading-relaxed">Absolutely. You can upgrade, downgrade, or cancel any premium tier subscription at any point directly from your Settings panel without penalties or hidden charges.</p>
      </div>
      <div class="bg-slate-900/60 p-6 rounded-xl border border-slate-800 hover:border-slate-700/60 transition">
        <h3 class="text-lg font-bold mb-2 flex items-center justify-between text-white">
          <span>What happens after my trial ends?</span>
          <span class="text-blue-400">+</span>
        </h3>
        <p class="text-slate-400 text-sm leading-relaxed">Once your 14-day Pro trial ends, you'll be automatically billed to continue. If you decide to transition down, you can move back to our free Starter tier, keeping your published assets completely safe.</p>
      </div>
      <div class="bg-slate-900/60 p-6 rounded-xl border border-slate-800 hover:border-slate-700/60 transition">
        <h3 class="text-lg font-bold mb-2 flex items-center justify-between text-white">
          <span>Do you support export to React code?</span>
          <span class="text-blue-400">+</span>
        </h3>
        <p class="text-slate-400 text-sm leading-relaxed">Yes! With our Pro Plan, you can click "Publish" and get options to export raw compiled JSX/Tailwind files or full zip archives of the compiled layout.</p>
      </div>
    </div>
  </div>
</section>`
    };
    return [...currentSections, newSection];
  }

  // Fallback for custom requests: generate a generic beautiful section matching words in prompt
  const customSection = {
    id: "custom-" + Date.now(),
    type: "custom",
    name: "Custom Section",
    html: `
<section class="bg-slate-950 text-white py-16 px-6 md:px-12 border-b border-slate-900 relative overflow-hidden">
  <div class="max-w-4xl mx-auto relative z-10">
    <div class="p-8 bg-slate-900/50 rounded-2xl border border-slate-800 backdrop-blur">
      <div class="flex items-center gap-3 mb-6">
        <span class="w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></span>
        <span class="text-xs uppercase tracking-widest text-slate-400 font-semibold font-mono">Custom Section Added</span>
      </div>
      <h3 class="text-2xl font-bold mb-4 font-sans text-white capitalize">${prompt}</h3>
      <p class="text-slate-400 leading-relaxed mb-6">We've compiled your layout parameters and responsive grid styles live inside the workspace. Use Weave's editor pane to edit words, copy assets, and wire up live click events instantly.</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div class="p-4 bg-slate-950/80 rounded-lg border border-slate-800">
          <span class="block text-xs text-slate-500 uppercase tracking-widest font-mono mb-1">Status</span>
          <span class="text-sm font-semibold text-white">Active & Fully Rendered</span>
        </div>
        <div class="p-4 bg-slate-950/80 rounded-lg border border-slate-800">
          <span class="block text-xs text-slate-500 uppercase tracking-widest font-mono mb-1">Grid System</span>
          <span class="text-sm font-semibold text-white">Fully Responsive CSS</span>
        </div>
      </div>
    </div>
  </div>
</section>`
  };
  return [...currentSections, customSection];
}

// LLM generation endpoint using Gemini SDK
app.post("/api/generate", async (req, res) => {
  const { prompt, currentSections, pageName } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: "Prompt is required" });
  }

  const ai = getGeminiClient();

  if (!ai) {
    // If Gemini is not configured, fallback to smart pre-built responsive mock elements
    console.log("Gemini API key not found or using mock. Running fallback template generator...");
    // Artificial slight delay to simulate "building layout"
    await new Promise(resolve => setTimeout(resolve, 1200));
    const updatedSections = generateMockResponse(prompt, currentSections || []);
    return res.json({
      success: true,
      mode: "offline_mock",
      sections: updatedSections,
      message: `Successfully updated sections for: ${prompt}`,
    });
  }

  try {
    const formattedSections = JSON.stringify(currentSections || [], null, 2);
    
    const systemPrompt = `You are Weave Model 2, an expert web developer and AI-native website builder.
Your task is to take a natural language layout request and the current set of website sections, and return the UPDATED array of sections.
Each section must be represented as a JSON object with:
- "id": string, a unique identifier
- "type": string (e.g. "hero", "features", "pricing", "testimonials", "contact", "footer", "custom")
- "name": string, human readable label
- "html": string, a gorgeous, highly premium, fully responsive, semantic web block styled with Tailwind CSS utility classes.

RULES FOR THE HTML COMPILATION:
1. Styles: Use Tailwind utility classes. Make colors look extremely polished (e.g. dark modes with deep colors like bg-slate-950, text-white, rich deep highlights like indigo-500, violet-500, or emerald-500).
2. Clean Layouts: Never introduce outer margins or padding that breaks standard flex/grid flows. Always use comfortable padding like py-20, px-6 inside the <section> containers.
3. Responsiveness: Make the HTML design perfect on both mobile (touch targets, stacked cols) and desktop (e.g., md:grid-cols-3, fluid padding).
4. Content: Fill sections with rich, persuasive copywriting, real benefit descriptions, and professional layouts. Never output placeholders or "Lorem Ipsum".
5. SVGs: If icons or illustrations are needed, write elegant inline SVG icons styled with tailwind (e.g. stroke-width, text-blue-400).
6. State and interaction: Link any interactive components or buttons with reasonable hover states (e.g., hover:bg-indigo-600 cursor-pointer transition).

Determine whether the user is:
- Adding a new section (insert it in the logical flow, usually hero first, pricing mid, footer last)
- Modifying an existing section (find the section by ID or type and rewrite its 'html' property to match the new request, e.g. adding a 20% discount on a pricing card, or changing text copy)
- Re-styling the entire site (update the classes of all sections to match the requested colors or themes)

IMPORTANT: You MUST return a VALID JSON array of sections ONLY. Do not wrap the JSON output in markdown tags like \`\`\`json or include any extra conversational text outside the JSON. The response must start with [ and end with ].`;

    const userPrompt = `Current page Name: ${pageName || "Home"}
Current website sections:
${formattedSections}

User requested update: "${prompt}"

Compile and return the fully updated array of sections in valid JSON format.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [
        { role: "user", parts: [{ text: userPrompt }] }
      ],
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              type: { type: Type.STRING },
              name: { type: Type.STRING },
              html: { type: Type.STRING },
            },
            required: ["id", "type", "name", "html"],
          },
        },
      },
    });

    const outputText = response.text || "[]";
    const updatedSections = JSON.parse(outputText);

    return res.json({
      success: true,
      mode: "gemini",
      sections: updatedSections,
      message: `Applied updates for: "${prompt}"`,
    });
  } catch (error: any) {
    console.error("Gemini compilation failed:", error);
    // Fallback to local compiler mock on error to maintain 100% uptime and uptime experience
    const updatedSections = generateMockResponse(prompt, currentSections || []);
    return res.json({
      success: true,
      mode: "fallback_on_error",
      sections: updatedSections,
      message: `Applied fallback compiled updates. Error: ${error.message}`,
    });
  }
});

// Endpoint to fetch default template structures
app.get("/api/templates/:name", (req, res) => {
  const name = req.params.name.toLowerCase();
  const sections = DEFAULT_TEMPLATES[name] || DEFAULT_TEMPLATES["northline"];
  res.json({ name, sections });
});

// Serve Vite dev server or static distribution files
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
