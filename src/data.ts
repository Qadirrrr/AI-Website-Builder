import { Project, Template } from "./types";

export const FAQ_ITEMS = [
  {
    question: "Can I switch plans later?",
    answer: "Absolutely. You can upgrade, downgrade, or cancel any premium tier subscription at any point directly from your Settings panel without penalties or hidden charges."
  },
  {
    question: "What happens after my trial ends?",
    answer: "Once your 14-day Pro trial ends, you'll be automatically billed to continue. If you decide to transition down, you can move back to our free Starter tier, keeping your published assets completely safe."
  },
  {
    question: "Do you support custom domain names?",
    answer: "Yes! On our Pro and Team tiers, you can wire up your own custom apex domains or subdomains with automatic, free SSL certification generated and renewed by Let's Encrypt."
  },
  {
    question: "Can I export my generated code?",
    answer: "Yes, you can click the 'Publish' button inside the editor to generate a production-ready ZIP archive of your clean, unminified JSX, React components, and static Tailwind CSS assets."
  },
  {
    question: "Is there an edit limit for AI-powered generation?",
    answer: "Starter tier gives you 50 AI edits per month. Pro and Team tiers have unlimited, non-throttled access to our state-of-the-art Weave Model 2 generator so you can build and refine as much as you need."
  }
];

export const TEMPLATES_DATA: Template[] = [
  {
    id: "northline",
    name: "Northline Docs",
    category: "Docs",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
    description: "Perfect developer docs and guide centers. Blazing fast search and clean typography.",
    sections: [
      {
        id: "hero-north",
        type: "hero",
        name: "Northline Hero",
        html: `
<section class="bg-slate-950 text-white py-24 px-6 md:px-12 border-b border-slate-900 text-center relative overflow-hidden">
  <div class="absolute inset-0 bg-radial-gradient from-blue-500/10 via-transparent to-transparent"></div>
  <div class="max-w-4xl mx-auto relative z-10">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/25 mb-6">DOCS CORE v2.4</span>
    <h1 class="text-4xl md:text-6xl font-bold tracking-tight mb-6">Deploy your docs in <span class="text-blue-400 font-extrabold">seconds</span></h1>
    <p class="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">Northline Docs brings all your markdown files, API references, and user guides into one blazing-fast, beautiful hub.</p>
    <div class="flex flex-col sm:flex-row justify-center gap-4">
      <button class="px-8 py-3 bg-blue-500 hover:bg-blue-600 font-bold rounded-lg transition-all shadow-lg shadow-blue-500/20 cursor-pointer">Get Started Free</button>
      <button class="px-8 py-3 bg-slate-900 hover:bg-slate-800 text-slate-300 font-semibold rounded-lg border border-slate-800 transition-all cursor-pointer">View Docs</button>
    </div>
  </div>
</section>`
      },
      {
        id: "features-north",
        type: "features",
        name: "Northline Features",
        html: `
<section class="bg-slate-950 text-slate-300 py-20 px-6 md:px-12 border-b border-slate-900">
  <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
    <div class="p-6 bg-slate-900/60 rounded-xl border border-slate-800 hover:border-blue-500/20 transition">
      <h3 class="text-xl font-bold text-white mb-2">Instant Markdown</h3>
      <p class="text-slate-400 text-sm">Simply upload your MDX folder, and we'll compile it into searchable static pages instantly.</p>
    </div>
    <div class="p-6 bg-slate-900/60 rounded-xl border border-slate-800 hover:border-blue-500/20 transition">
      <h3 class="text-xl font-bold text-white mb-2">Ultra-Fast Search</h3>
      <p class="text-slate-400 text-sm">Powered by Algolia-grade client indexing. Your users can search commands in milliseconds.</p>
    </div>
    <div class="p-6 bg-slate-900/60 rounded-xl border border-slate-800 hover:border-blue-500/20 transition">
      <h3 class="text-xl font-bold text-white mb-2">Interactive Code</h3>
      <p class="text-slate-400 text-sm">Embed live API terminals, request logs, and copyable component widgets directly inside the flow.</p>
    </div>
  </div>
</section>`
      }
    ]
  },
  {
    id: "orbit",
    name: "Orbit",
    category: "SaaS",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=600&q=80",
    description: "Modern, high-converting SaaS landing page with dark purple gradients and rich charts.",
    sections: [
      {
        id: "hero-orbit",
        type: "hero",
        name: "Orbit Hero",
        html: `
<section class="bg-slate-950 text-white py-24 px-6 md:px-12 border-b border-slate-900 text-center relative overflow-hidden">
  <div class="absolute inset-0 bg-radial-gradient from-violet-500/15 via-transparent to-transparent"></div>
  <div class="max-w-4xl mx-auto relative z-10">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-violet-500/10 text-violet-400 border border-violet-500/25 mb-6">NEXT GENERATION SAAS</span>
    <h1 class="text-4xl md:text-6xl font-bold tracking-tight mb-6">Scale your business to the <span class="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">outer atmosphere</span></h1>
    <p class="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">Orbit maps all your SaaS database health, customer conversion metrics, and background jobs into one dashboard.</p>
    <div class="flex flex-col sm:flex-row justify-center gap-4">
      <button class="px-8 py-3 bg-violet-500 hover:bg-violet-600 font-bold rounded-lg transition shadow-lg shadow-violet-500/20 cursor-pointer">Launch Platform</button>
      <button class="px-8 py-3 bg-slate-900 hover:bg-slate-800 text-slate-300 font-semibold rounded-lg border border-slate-800 transition cursor-pointer">Book a Demo</button>
    </div>
  </div>
</section>`
      }
    ]
  },
  {
    id: "fieldnote",
    name: "Fieldnote",
    category: "Portfolio",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80",
    description: "Minimalist portfolio template for design studios, architects, and technical writers.",
    sections: [
      {
        id: "hero-field",
        type: "hero",
        name: "Fieldnote Hero",
        html: `
<section class="bg-zinc-950 text-white py-24 px-6 md:px-12 border-b border-zinc-900 text-left relative">
  <div class="max-w-4xl mx-auto">
    <h1 class="text-4xl md:text-6xl font-light tracking-tight mb-8">FIELDNOTE Studio / <span class="font-normal text-zinc-400">Archiving human experiences through design.</span></h1>
    <p class="text-zinc-500 text-lg md:text-xl max-w-2xl mb-12">We partner with digital leaders to construct timeless visual identities, interactive layouts, and high-performance developer tools.</p>
    <div class="border-t border-zinc-800 pt-6 flex items-center justify-between text-xs text-zinc-400">
      <span>AVAILABLE FOR PROJECTS / JULY 2026</span>
      <a href="#work" class="hover:text-white transition">EXPLORE INDEX →</a>
    </div>
  </div>
</section>`
      }
    ]
  },
  {
    id: "marketplace",
    name: "Marketplace",
    category: "E-commerce",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=600&q=80",
    description: "Robust multi-vendor shopfront with animated item grid, category filters, and smooth cart transitions.",
    sections: [
      {
        id: "hero-market",
        type: "hero",
        name: "Marketplace Hero",
        html: `
<section class="bg-slate-950 text-white py-24 px-6 md:px-12 border-b border-slate-900 text-center relative">
  <div class="max-w-4xl mx-auto">
    <h1 class="text-4xl md:text-6xl font-bold tracking-tight mb-6">The finest developer gear, <span class="text-indigo-400 font-extrabold">curated</span></h1>
    <p class="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-8">Premium mechanical keyboards, custom monitor rails, and technical stationary optimized for professional environments.</p>
    <button class="px-8 py-3 bg-indigo-500 hover:bg-indigo-600 font-bold rounded-lg transition cursor-pointer">Shop New Releases</button>
  </div>
</section>`
      }
    ]
  },
  {
    id: "dispatch",
    name: "Dispatch",
    category: "Newsletter",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80",
    description: "Elegant, reader-friendly layout designed for subscription-based technology blogs and newsletter campaigns.",
    sections: [
      {
        id: "hero-dispatch",
        type: "hero",
        name: "Dispatch Hero",
        html: `
<section class="bg-stone-950 text-stone-100 py-24 px-6 md:px-12 border-b border-stone-900 text-center relative">
  <div class="max-w-3xl mx-auto">
    <span class="text-xs uppercase tracking-widest text-amber-500 font-bold mb-4 block">WEEKLY READS</span>
    <h1 class="text-4xl md:text-5xl font-serif tracking-tight mb-6">Dispatch Newsletter</h1>
    <p class="text-stone-400 text-lg max-w-2xl mx-auto mb-8 leading-relaxed">Thoughtful, deep essays dissecting database scaling limits, hardware acceleration engineering, and modern visual typography twice a week.</p>
    <form class="flex flex-col sm:flex-row items-center gap-3 max-w-md mx-auto" onsubmit="event.preventDefault(); alert('Subscribed successfully!');">
      <input type="email" class="w-full px-4 py-3 bg-stone-900 border border-stone-800 rounded-lg text-white focus:outline-none focus:border-amber-500 text-sm" placeholder="Your email address" required/>
      <button type="submit" class="w-full sm:w-auto shrink-0 px-6 py-3 bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold rounded-lg transition text-sm cursor-pointer">Subscribe</button>
    </form>
  </div>
</section>`
      }
    ]
  },
  {
    id: "basecrew",
    name: "Basecrew Docs",
    category: "Docs",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80",
    description: "Compact documentation template with sticky sidebar indexing, clean syntax themes, and dynamic dark toggle.",
    sections: [
      {
        id: "hero-base",
        type: "hero",
        name: "Basecrew Hero",
        html: `
<section class="bg-slate-950 text-white py-20 px-6 border-b border-slate-900">
  <div class="max-w-4xl mx-auto text-center">
    <h1 class="text-3xl md:text-5xl font-mono tracking-tight text-emerald-400 mb-6">&lt;Basecrew.Docs /&gt;</h1>
    <p class="text-slate-400 text-md md:text-lg max-w-xl mx-auto mb-8">Deploy robust compliance sheets, team playbooks, and Git commit workflows cleanly on our secured clusters.</p>
    <button class="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold font-mono rounded-lg transition cursor-pointer">npx basecrew-init</button>
  </div>
</section>`
      }
    ]
  }
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: "proj-1",
    name: "Northline Docs",
    slug: "northline",
    status: "LIVE",
    editedAt: "Edited 2h ago",
    sections: TEMPLATES_DATA[0].sections
  },
  {
    id: "proj-2",
    name: "Fernway Labs",
    slug: "fernway",
    status: "DRAFT",
    editedAt: "Edited yesterday",
    sections: TEMPLATES_DATA[2].sections
  },
  {
    id: "proj-3",
    name: "Loopwork Portal",
    slug: "loopwork",
    status: "LIVE",
    editedAt: "Edited 3 days ago",
    sections: [
      {
        id: "hero-loop",
        type: "hero",
        name: "Loopwork Hero",
        html: `
<section class="bg-indigo-950 text-white py-24 px-6 text-center border-b border-indigo-900">
  <h1 class="text-4xl md:text-6xl font-bold mb-6">Unify your visual assets with Loopwork</h1>
  <p class="text-indigo-200 text-lg max-w-xl mx-auto mb-8">The single asset pipeline linking design layouts, Figma tokens, and tailwind variables into active codebases globally.</p>
  <button class="px-8 py-3 bg-cyan-400 hover:bg-cyan-500 text-indigo-950 font-bold rounded-lg transition shadow-lg cursor-pointer">Launch Asset pipeline</button>
</section>`
      }
    ]
  },
  {
    id: "proj-4",
    name: "Basecrew App",
    slug: "basecrew-app",
    status: "DRAFT",
    editedAt: "Edited 5 days ago",
    sections: TEMPLATES_DATA[5].sections
  },
  {
    id: "proj-5",
    name: "Hearth Co",
    slug: "hearth-co",
    status: "LIVE",
    editedAt: "Edited 1 week ago",
    sections: [
      {
        id: "hero-hearth",
        type: "hero",
        name: "Hearth Hero",
        html: `
<section class="bg-rose-950 text-white py-24 px-6 text-center border-b border-rose-900">
  <h1 class="text-4xl md:text-5xl font-bold mb-6">Home automation engineered with Hearth</h1>
  <p class="text-rose-200 text-lg max-w-xl mx-auto mb-8">A secure, decentralized physical protocol managing home thermostats, visual sensors, and lock hubs securely on your local server.</p>
  <button class="px-8 py-3 bg-rose-500 hover:bg-rose-600 font-bold rounded-lg transition cursor-pointer">Secure Your Home</button>
</section>`
      }
    ]
  },
  {
    id: "proj-6",
    name: "Personal blog",
    slug: "personal-blog",
    status: "DRAFT",
    editedAt: "Edited 2 weeks ago",
    sections: TEMPLATES_DATA[4].sections
  }
];
