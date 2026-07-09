import React, { useState } from "react";
import { Layout, Menu, X, ArrowRight, Layers } from "lucide-react";

interface NavigationProps {
  currentView: string;
  setView: (view: string) => void;
  openNewProjectModal?: () => void;
}

export default function Navigation({ currentView, setView, openNewProjectModal }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Product", view: "landing" },
    { name: "Templates", view: "templates" },
    { name: "Pricing", view: "pricing" },
  ];

  const handleLinkClick = (view: string) => {
    setView(view);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-900 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div 
          onClick={() => setView("landing")} 
          className="flex items-center gap-2.5 cursor-pointer select-none group"
          id="nav-logo"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-violet-600 via-indigo-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition duration-200">
            <Layers className="w-4.5 h-4.5 text-white" />
          </div>
          <span className="text-xl font-display font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
            Weave
          </span>
        </div>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleLinkClick(link.view)}
              className={`font-medium transition cursor-pointer ${
                currentView === link.view 
                  ? "text-white" 
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {link.name}
            </button>
          ))}
          <button 
            onClick={() => handleLinkClick("templates")}
            className="font-medium text-slate-400 hover:text-white transition cursor-pointer"
          >
            Docs
          </button>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4">
          <button 
            onClick={() => setView("dashboard")} 
            className="text-sm font-medium text-slate-400 hover:text-white transition cursor-pointer"
          >
            Log in
          </button>
          <button 
            onClick={() => setView("dashboard")} 
            className="px-4 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-sm font-medium rounded-lg transition-all shadow-md shadow-indigo-600/15 cursor-pointer"
          >
            Start building
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-slate-400 hover:text-white transition"
          id="mobile-nav-toggle"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-slate-950 border-b border-slate-900 px-6 py-6 space-y-6 flex flex-col shadow-xl z-50">
          <div className="flex flex-col gap-4 text-left">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleLinkClick(link.view)}
                className={`text-base font-semibold text-left ${
                  currentView === link.view ? "text-violet-400" : "text-slate-300"
                }`}
              >
                {link.name}
              </button>
            ))}
            <button
              onClick={() => handleLinkClick("templates")}
              className="text-base font-semibold text-slate-300 text-left"
            >
              Docs
            </button>
          </div>
          <div className="h-px bg-slate-900" />
          <div className="flex flex-col gap-3">
            <button
              onClick={() => handleLinkClick("dashboard")}
              className="w-full py-2.5 bg-slate-900 hover:bg-slate-850 text-slate-300 font-medium rounded-lg transition text-center"
            >
              Log in
            </button>
            <button
              onClick={() => handleLinkClick("dashboard")}
              className="w-full py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-medium rounded-lg transition text-center flex items-center justify-center gap-1.5"
            >
              Start building <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
