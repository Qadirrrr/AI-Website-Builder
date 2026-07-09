import React, { useState } from "react";
import { Search, Star, Layers, ArrowRight } from "lucide-react";
import { TEMPLATES_DATA } from "../data";
import { Template } from "../types";

interface TemplatesPageProps {
  onSelectTemplate: (template: Template) => void;
}

export default function TemplatesPage({ onSelectTemplate }: TemplatesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = ["All", "SaaS", "Portfolio", "E-commerce", "Newsletter", "Docs"];

  // Filter logic
  const filteredTemplates = TEMPLATES_DATA.filter((tmpl) => {
    const matchesCategory = selectedCategory === "All" || tmpl.category === selectedCategory;
    const matchesSearch = tmpl.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          tmpl.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-slate-950 text-white py-16 px-6 md:px-12 font-sans min-h-[calc(100vh-76px)]">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Title and Subtitle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4 text-left">
            <h1 className="text-4xl font-display font-extrabold tracking-tight">Start from a template</h1>
            <p className="text-slate-400 text-sm md:text-base max-w-xl leading-relaxed">
              Every template is a full Weave project — chat with the AI to make it yours in minutes.
            </p>
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-80 group">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-500 group-focus-within:text-violet-400 transition">
              <Search className="w-4 h-4" />
            </div>
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search templates..."
              className="w-full bg-slate-900 border border-slate-850 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-violet-500 transition placeholder-slate-500"
              id="template-search-input"
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2" id="template-filters">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all duration-200 cursor-pointer ${
                selectedCategory === cat 
                  ? "bg-violet-600 text-white shadow-md shadow-violet-600/10" 
                  : "bg-slate-900/60 text-slate-400 hover:text-white border border-slate-900 hover:border-slate-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Templates Grid */}
        {filteredTemplates.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTemplates.map((tmpl) => (
              <div 
                key={tmpl.id}
                className="group relative bg-slate-900/40 border border-slate-850 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:border-violet-500 hover:shadow-xl hover:shadow-violet-500/5"
                id={`template-card-${tmpl.id}`}
              >
                {/* Media Image Panel with Overlay */}
                <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
                  <img 
                    src={tmpl.image} 
                    alt={tmpl.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle dark gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
                  
                  {/* Hover Button Overlay */}
                  <div className="absolute inset-0 bg-slate-950/70 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                    <button 
                      onClick={() => onSelectTemplate(tmpl)}
                      className="px-6 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-violet-500/20 transition-all transform translate-y-2 group-hover:translate-y-0 duration-300 cursor-pointer flex items-center gap-1.5"
                    >
                      Use template <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Info Content Box */}
                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2 text-left">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">{tmpl.category}</span>
                      <div className="flex items-center gap-1 text-[10px] font-semibold text-amber-400 bg-amber-500/10 border border-amber-500/15 py-0.5 px-2 rounded-full">
                        <Star className="w-3 h-3 fill-amber-400 stroke-amber-400" />
                        <span>{tmpl.rating.toFixed(1)}</span>
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-white group-hover:text-violet-400 transition">{tmpl.name}</h3>
                    <p className="text-slate-400 text-xs leading-relaxed line-clamp-2">{tmpl.description}</p>
                  </div>

                  <div className="flex items-center justify-between text-xs font-mono text-slate-500 pt-2 border-t border-slate-900/60">
                    <span className="flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5" />
                      <span>{tmpl.sections.length} AI sections</span>
                    </span>
                    <button 
                      onClick={() => onSelectTemplate(tmpl)}
                      className="text-violet-400 hover:text-violet-300 font-semibold cursor-pointer flex items-center gap-1"
                    >
                      Use template →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-slate-900/20 border border-dashed border-slate-850 rounded-2xl">
            <p className="text-slate-400 text-sm">No templates match your query.</p>
            <button 
              onClick={() => { setSelectedCategory("All"); setSearchQuery(""); }}
              className="text-violet-400 hover:text-violet-300 font-bold text-xs mt-2"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
