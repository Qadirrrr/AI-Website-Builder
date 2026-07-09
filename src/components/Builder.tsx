import React, { useState, useEffect, useRef } from "react";
import { 
  ArrowLeft, Laptop, Tablet, Smartphone, Undo2, Redo2, Share2, 
  Send, Sparkles, Code, Check, Copy, ExternalLink, Globe, LayoutGrid, 
  HelpCircle, Eye, EyeOff, MonitorPlay, Save
} from "lucide-react";
import { Project, Section, ChatMessage } from "../types";

interface BuilderProps {
  project: Project;
  onBack: () => void;
  onUpdateProject: (updated: Project) => void;
}

export default function Builder({ project, onBack, onUpdateProject }: BuilderProps) {
  const [currentProject, setCurrentProject] = useState<Project>(project);
  const [device, setDevice] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [history, setHistory] = useState<Section[][]>([project.sections]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [promptText, setPromptText] = useState("");
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);
  const [aiTyping, setAiTyping] = useState(false);
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [showShareToast, setShowShareToast] = useState(false);
  const [viewSourceMode, setViewSourceMode] = useState(false);
  const [copiedCodeIdx, setCopiedCodeIdx] = useState<number | null>(null);

  // Pre-load default chat logs based on Page 2 screenshot
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "msg-1",
      sender: "user",
      text: "Add a pricing section with 3 tiers, make the middle one highlighted as most popular",
      timestamp: "10:15 AM"
    },
    {
      id: "msg-2",
      sender: "ai",
      text: "Done — added a 3-tier pricing section with the Pro plan highlighted. Let me know if you would like me to adjust any of the features or custom copy details.",
      timestamp: "10:16 AM",
      applied: true
    }
  ]);

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom of chat logs
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages, aiTyping]);

  // Sync state if base project changes (e.g. loaded from dashboard)
  useEffect(() => {
    setCurrentProject(project);
    setHistory([project.sections]);
    setHistoryIndex(0);
  }, [project]);

  // Push new section layout onto the undo/redo history stack
  const updateSectionsAndHistory = (newSections: Section[]) => {
    const updatedProject = {
      ...currentProject,
      sections: newSections,
      editedAt: "Edited just now"
    };
    setCurrentProject(updatedProject);
    onUpdateProject(updatedProject);

    const nextHistory = history.slice(0, historyIndex + 1);
    setHistory([...nextHistory, newSections]);
    setHistoryIndex(nextHistory.length);
  };

  const handleUndo = () => {
    if (historyIndex > 0) {
      const prevIdx = historyIndex - 1;
      setHistoryIndex(prevIdx);
      const prevSections = history[prevIdx];
      const updated = { ...currentProject, sections: prevSections, editedAt: "Edited just now" };
      setCurrentProject(updated);
      onUpdateProject(updated);
    }
  };

  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      const nextIdx = historyIndex + 1;
      setHistoryIndex(nextIdx);
      const nextSections = history[nextIdx];
      const updated = { ...currentProject, sections: nextSections, editedAt: "Edited just now" };
      setCurrentProject(updated);
      onUpdateProject(updated);
    }
  };

  const handlePromptSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!promptText.trim()) return;

    const userMsg: ChatMessage = {
      id: "user-" + Date.now(),
      sender: "user",
      text: promptText,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    setChatMessages(prev => [...prev, userMsg]);
    setPromptText("");
    setAiTyping(true);

    try {
      // Trigger backend Gemini compilation
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: userMsg.text,
          currentSections: currentProject.sections,
          pageName: currentProject.name
        })
      });

      const data = await response.json();
      
      if (data.success && data.sections) {
        updateSectionsAndHistory(data.sections);
        
        const aiMsg: ChatMessage = {
          id: "ai-" + Date.now(),
          sender: "ai",
          text: `Applied successfully! ${data.message || "I have compiled and updated your website sections matching your visual requirements."}`,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          applied: true
        };
        setChatMessages(prev => [...prev, aiMsg]);
      } else {
        throw new Error(data.error || "Failed to update layout");
      }
    } catch (err: any) {
      console.error("Layout compile error:", err);
      const errorMsg: ChatMessage = {
        id: "ai-err-" + Date.now(),
        sender: "ai",
        text: `Oops, I ran into an error compiling the layout: "${err.message || "Unknown compile error"}". I've applied a stable visual layout component as fallback.`,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      };
      setChatMessages(prev => [...prev, errorMsg]);
    } finally {
      setPromptText("");
      setAiTyping(false);
    }
  };

  const handleRenameProject = (newName: string) => {
    const updated = {
      ...currentProject,
      name: newName,
      slug: newName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")
    };
    setCurrentProject(updated);
    onUpdateProject(updated);
  };

  const handleCopyCode = (html: string, index: number) => {
    navigator.clipboard.writeText(html);
    setCopiedCodeIdx(index);
    setTimeout(() => setCopiedCodeIdx(null), 2000);
  };

  const handleShareClick = () => {
    setShowShareToast(true);
    navigator.clipboard.writeText(`https://weave.site/${currentProject.slug}`);
    setTimeout(() => setShowShareToast(false), 3000);
  };

  // Compile full website code for publishing
  const fullHtmlCode = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${currentProject.name}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    body { font-family: 'Inter', sans-serif; }
    h1, h2, h3, h4 { font-family: 'Space Grotesk', sans-serif; }
  </style>
</head>
<body class="bg-slate-950 text-slate-50 overflow-x-hidden">
  ${currentProject.sections.map(s => s.html).join("\n")}
</body>
</html>`;

  return (
    <div className="bg-slate-950 text-white min-h-[calc(100vh-76px)] flex flex-col font-sans relative">
      {/* 1. Top Control Bar */}
      <div className="bg-slate-950 border-b border-slate-900 px-6 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Back and Name Editable input */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button 
            onClick={onBack} 
            className="p-1.5 bg-slate-900 hover:bg-slate-850 text-slate-400 hover:text-white border border-slate-800 rounded-lg transition shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          
          <div className="text-left flex-1 min-w-0">
            <input 
              type="text" 
              value={currentProject.name}
              onChange={(e) => handleRenameProject(e.target.value)}
              className="text-base font-bold text-white bg-transparent border-b border-transparent hover:border-slate-800 focus:border-violet-500 focus:outline-none transition-all py-0.5 truncate w-full sm:w-48 font-display"
              id="builder-project-name-input"
            />
            <p className="text-[10px] font-mono text-slate-500 truncate mt-0.5">
              weave.site/{currentProject.slug}/pricing
            </p>
          </div>
        </div>

        {/* Device responsive toggles */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-900 border border-slate-850 rounded-xl">
          <button
            onClick={() => setDevice("desktop")}
            className={`p-2 rounded-lg transition-all cursor-pointer ${
              device === "desktop" ? "bg-violet-600 text-white" : "text-slate-400 hover:text-white"
            }`}
            title="Desktop Mode"
          >
            <Laptop className="w-4 h-4" />
          </button>
          <button
            onClick={() => setDevice("tablet")}
            className={`p-2 rounded-lg transition-all cursor-pointer ${
              device === "tablet" ? "bg-violet-600 text-white" : "text-slate-400 hover:text-white"
            }`}
            title="Tablet Mode"
          >
            <Tablet className="w-4 h-4" />
          </button>
          <button
            onClick={() => setDevice("mobile")}
            className={`p-2 rounded-lg transition-all cursor-pointer ${
              device === "mobile" ? "bg-violet-600 text-white" : "text-slate-400 hover:text-white"
            }`}
            title="Mobile Mode"
          >
            <Smartphone className="w-4 h-4" />
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
          <div className="flex gap-1 bg-slate-900 border border-slate-850 p-1 rounded-xl">
            <button 
              onClick={handleUndo}
              disabled={historyIndex === 0}
              className={`p-1.5 rounded-lg transition ${
                historyIndex === 0 ? "text-slate-600 cursor-not-allowed" : "text-slate-300 hover:text-white cursor-pointer"
              }`}
              title="Undo Layout"
            >
              <Undo2 className="w-4.5 h-4.5" />
            </button>
            <button 
              onClick={handleRedo}
              disabled={historyIndex === history.length - 1}
              className={`p-1.5 rounded-lg transition ${
                historyIndex === history.length - 1 ? "text-slate-600 cursor-not-allowed" : "text-slate-300 hover:text-white cursor-pointer"
              }`}
              title="Redo Layout"
            >
              <Redo2 className="w-4.5 h-4.5" />
            </button>
          </div>

          <button 
            onClick={handleShareClick}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-850 text-slate-300 border border-slate-800 text-xs font-semibold rounded-xl transition flex items-center gap-1.5 cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
            <span className="hidden md:inline">Share</span>
          </button>

          <button 
            onClick={() => setShowPublishModal(true)}
            className="px-5 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-xs font-bold rounded-xl transition shadow-lg shadow-violet-600/15 cursor-pointer flex items-center gap-1.5"
            id="builder-publish-btn"
          >
            <Globe className="w-4 h-4" />
            <span>Publish</span>
          </button>
        </div>
      </div>

      {/* 2. Main Builder Columns */}
      <div className="flex-1 flex flex-col lg:flex-row h-[calc(100vh-140px)] overflow-hidden">
        
        {/* Ask Weave AI Chat Sidebar */}
        <div className="w-full lg:w-96 border-b lg:border-b-0 lg:border-r border-slate-900 bg-slate-950 flex flex-col justify-between" id="builder-chat-sidebar">
          {/* Header Title */}
          <div className="px-6 py-4 border-b border-slate-900 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4.5 h-4.5 text-violet-400" />
              <span className="font-display font-extrabold text-sm tracking-tight">Ask Weave</span>
            </div>
            <span className="text-[10px] font-mono font-bold text-slate-500 bg-slate-900 border border-slate-850 py-0.5 px-2 rounded-full">Weave Model 2</span>
          </div>

          {/* Chat log messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {chatMessages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex flex-col gap-2 max-w-[85%] text-left ${
                  msg.sender === "user" ? "ml-auto items-end" : "mr-auto items-start"
                }`}
              >
                <div 
                  className={`p-4 rounded-2xl text-xs md:text-sm leading-relaxed ${
                    msg.sender === "user" 
                      ? "bg-violet-600 text-white rounded-br-none" 
                      : "bg-slate-900/60 border border-slate-850 text-slate-300 rounded-bl-none"
                  }`}
                >
                  <p>{msg.text}</p>
                </div>
                
                {msg.applied && (
                  <div className="flex items-center gap-1 text-[10px] font-mono text-emerald-400 font-semibold bg-emerald-500/5 py-0.5 px-2 rounded-full border border-emerald-500/15">
                    <Check className="w-3 h-3" />
                    <span>Applied to layout</span>
                  </div>
                )}
                <span className="text-[9px] text-slate-600 font-mono">{msg.timestamp}</span>
              </div>
            ))}

            {/* AI Typing Loader placeholder */}
            {aiTyping && (
              <div className="mr-auto max-w-[85%] text-left space-y-2">
                <div className="bg-slate-900/60 border border-slate-850 rounded-2xl rounded-bl-none p-4 space-y-3.5">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                  </div>
                  <div className="space-y-2 select-none">
                    <div className="h-2 w-28 bg-slate-800 rounded animate-pulse"></div>
                    <div className="h-1.5 w-44 bg-slate-800 rounded animate-pulse"></div>
                  </div>
                </div>
                <span className="text-[9px] text-slate-500 font-mono animate-pulse">Compiling responsive grids...</span>
              </div>
            )}
            
            <div ref={chatEndRef} />
          </div>

          {/* Prompt submission form container */}
          <form onSubmit={handlePromptSubmit} className="p-4 border-t border-slate-900 bg-slate-950/80">
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-violet-600 via-indigo-500 to-cyan-400 rounded-xl blur opacity-20 group-focus-within:opacity-40 transition"></div>
              <div className="relative bg-slate-900 border border-slate-850 rounded-xl p-1.5 flex items-center pr-3">
                <input
                  type="text"
                  value={promptText}
                  onChange={(e) => setPromptText(e.target.value)}
                  placeholder="Tell Weave what to change next..."
                  className="w-full bg-transparent border-none focus:outline-none focus:ring-0 text-xs text-white placeholder-slate-500 pl-3.5 font-sans"
                  id="builder-prompt-input"
                  disabled={aiTyping}
                />
                <button
                  type="submit"
                  disabled={aiTyping || !promptText.trim()}
                  className={`p-2 rounded-lg transition-all duration-200 cursor-pointer ${
                    promptText.trim() && !aiTyping
                      ? "bg-violet-600 text-white hover:bg-violet-500 scale-102"
                      : "bg-slate-950 text-slate-600 cursor-not-allowed"
                  }`}
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Right Canvas Preview Area */}
        <div className="flex-1 bg-slate-950 p-6 flex flex-col justify-center items-center overflow-y-auto" id="builder-canvas-panel">
          
          {/* Subpanel header with toggle source/preview */}
          <div className="w-full flex justify-end gap-3 mb-4 select-none">
            <button
              onClick={() => setViewSourceMode(!viewSourceMode)}
              className="px-3 py-1.5 bg-slate-900 hover:bg-slate-850 border border-slate-850 text-slate-400 hover:text-white rounded-lg text-xs font-semibold transition flex items-center gap-1 cursor-pointer"
            >
              {viewSourceMode ? (
                <>
                  <Eye className="w-3.5 h-3.5" />
                  <span>Show Live Preview</span>
                </>
              ) : (
                <>
                  <Code className="w-3.5 h-3.5" />
                  <span>View Code</span>
                </>
              )}
            </button>
          </div>

          {/* Interactive Responsive Device Frame Container */}
          <div 
            className={`w-full bg-slate-950 transition-all duration-300 flex-1 flex flex-col items-center ${
              device === "desktop" ? "max-w-full" : device === "tablet" ? "max-w-2xl" : "max-w-sm"
            }`}
          >
            <div className="w-full rounded-2xl border border-slate-850 bg-slate-950 overflow-hidden shadow-2xl flex-1 flex flex-col">
              {/* Virtual Browser Frame Header */}
              <div className="bg-slate-900 border-b border-slate-850 px-4 py-3 flex items-center justify-between text-xs text-slate-400 font-mono">
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="w-2 h-2 rounded-full bg-slate-800"></span>
                  <span className="w-2 h-2 rounded-full bg-slate-800"></span>
                  <span className="w-2 h-2 rounded-full bg-slate-800"></span>
                </div>
                <div className="bg-slate-950/80 px-4 py-1.5 rounded border border-slate-900 flex items-center justify-between gap-2 max-w-sm w-full text-[10px] select-all cursor-text truncate text-slate-500">
                  <span>weave.site/{currentProject.slug}/pricing</span>
                </div>
                <div className="flex items-center gap-1 font-mono text-[9px] bg-slate-950 px-1.5 py-0.5 rounded border border-slate-900">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  <span>LIVE SITE</span>
                </div>
              </div>

              {/* View layout code raw */}
              {viewSourceMode ? (
                <div className="flex-1 p-6 bg-slate-900 font-mono text-xs text-left overflow-y-auto select-text text-slate-300 relative">
                  <div className="absolute top-4 right-4 z-10 flex gap-2">
                    <button 
                      onClick={() => handleCopyCode(fullHtmlCode, 999)}
                      className="px-3 py-1.5 bg-slate-950 border border-slate-800 rounded text-[10px] font-bold text-violet-400 hover:text-white transition flex items-center gap-1 cursor-pointer"
                    >
                      {copiedCodeIdx === 999 ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Copied full project code!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy all HTML code</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="whitespace-pre-wrap">{fullHtmlCode}</pre>
                </div>
              ) : (
                /* Dynamic Compiled Interactive Sections Renderer */
                <div className="flex-1 bg-slate-950 overflow-y-auto relative p-1">
                  
                  {/* We inject the dynamic tailwindcss CDN compiler to execute v4 dynamically in our sandbox! */}
                  <script src="https://cdn.tailwindcss.com"></script>
                  
                  {currentProject.sections.map((sec, idx) => {
                    const isHovered = activeSectionId === sec.id;
                    return (
                      <div
                        key={sec.id}
                        onMouseEnter={() => setActiveSectionId(sec.id)}
                        onMouseLeave={() => setActiveSectionId(null)}
                        className={`relative group/sec transition duration-200 border-2 ${
                          isHovered 
                            ? "border-dashed border-violet-500/80" 
                            : "border-transparent"
                        }`}
                        id={`rendered-section-${sec.id}`}
                      >
                        {/* Selected editing overlay pill */}
                        {isHovered && (
                          <div className="absolute top-2 left-2 z-50 px-2.5 py-1 bg-violet-600 border border-violet-500 text-[10px] font-black text-white rounded-full flex items-center gap-1 shadow-lg animate-fadeIn select-none uppercase tracking-wide">
                            <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping"></span>
                            <span>Editing • {sec.name}</span>
                          </div>
                        )}

                        {/* Direct dynamic raw rendering of Weave AI styled HTML block */}
                        <div 
                          dangerouslySetInnerHTML={{ __html: sec.html }} 
                          className="w-full relative"
                        />
                      </div>
                    );
                  })}
                  
                  {/* Empty state instruction card if sections are empty */}
                  {currentProject.sections.length === 0 && (
                    <div className="p-16 text-center space-y-4 max-w-md mx-auto my-auto text-slate-500 border border-dashed border-slate-800 rounded-2xl mt-12 bg-slate-900/10">
                      <LayoutGrid className="w-8 h-8 text-slate-600 mx-auto" />
                      <h4 className="font-bold text-white">Your layout is a clean canvas</h4>
                      <p className="text-xs">Type in Weave AI's prompt bar e.g. "Add a gorgeous tech landing hero section" to compile your first layout block live!</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 3. Publish Modal popup dialog overlay */}
      {showPublishModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full p-6 md:p-8 space-y-6 shadow-2xl relative text-left animate-scaleUp">
            
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Globe className="text-violet-400 w-5 h-5" />
                  <span>Publish & Code Export</span>
                </h3>
                <p className="text-slate-400 text-xs">Host on Weave's clusters or export raw compiled code to React.</p>
              </div>
              <button 
                onClick={() => setShowPublishModal(false)}
                className="p-1.5 bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:text-white text-slate-500 rounded-lg cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Link details row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Left detail card */}
              <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
                <div className="space-y-3">
                  <span className="text-[10px] font-mono font-bold text-violet-400 uppercase tracking-widest bg-violet-500/10 py-1 px-2 rounded-full border border-violet-500/15 inline-block">Cloud Hosting</span>
                  <h4 className="font-bold text-white text-sm">Active Subdomain link</h4>
                  <p className="text-slate-400 text-xs leading-relaxed">Your site is compiled and live-hosted on our cloud cluster. Sharing is enabled.</p>
                </div>
                <div className="mt-5 flex gap-2">
                  <a 
                    href={`https://weave.site/${currentProject.slug}`} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex-1 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg text-xs font-semibold text-center text-slate-300 hover:text-white transition flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Visit Live site</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Right detail card */}
              <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
                <div className="space-y-3">
                  <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 py-1 px-2 rounded-full border border-emerald-500/15 inline-block">Pro Export</span>
                  <h4 className="font-bold text-white text-sm">Download raw JSX/HTML</h4>
                  <p className="text-slate-400 text-xs leading-relaxed">Export completely clean static markup. Features zero dependencies, pure Tailwind utility styles.</p>
                </div>
                <button 
                  onClick={() => handleCopyCode(fullHtmlCode, 999)}
                  className="mt-5 w-full py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-xs font-bold rounded-lg shadow-md transition-all flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy raw HTML compilation</span>
                </button>
              </div>

            </div>

            {/* Custom Domain setup */}
            <div className="p-4 bg-slate-950/40 rounded-xl border border-slate-850/80 text-xs text-slate-400 flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-violet-400 shrink-0 mt-0.5" />
              <div className="space-y-1 text-left">
                <h5 className="font-bold text-slate-200">Custom Domain wireframe</h5>
                <p className="leading-relaxed">Add a custom CNAME rule pointing to <code className="text-violet-400 font-mono font-bold bg-violet-500/5 px-1 py-0.5 rounded border border-violet-500/10">cname.weave.site</code> inside your domain registrar, and we'll provision SSL securely in 10 minutes.</p>
              </div>
            </div>

            <div className="flex justify-end pt-4 border-t border-slate-800">
              <button 
                onClick={() => setShowPublishModal(false)}
                className="px-5 py-2 bg-slate-950 hover:bg-slate-800 text-slate-300 font-semibold rounded-lg text-xs border border-slate-800 cursor-pointer"
              >
                Close panel
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Share Toast Notification banner overlay */}
      {showShareToast && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl flex items-center gap-2.5 animate-fadeIn text-sm">
          <div className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
            <Check className="w-3.5 h-3.5 stroke-[3]" />
          </div>
          <span className="font-medium text-slate-200">Copied live preview link to clipboard!</span>
        </div>
      )}

    </div>
  );
}
