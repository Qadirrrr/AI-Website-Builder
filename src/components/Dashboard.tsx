import React, { useState } from "react";
import { Plus, Search, Folder, Globe, Edit3, Settings, Users, BookOpen, Trash2, ShieldCheck } from "lucide-react";
import { Project } from "../types";

interface DashboardProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
  onCreateProject: (name: string) => void;
  onDeleteProject: (id: string) => void;
  setView: (view: string) => void;
}

export default function Dashboard({ projects, onSelectProject, onCreateProject, onDeleteProject, setView }: DashboardProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("Projects");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newProjectName, setNewProjectName] = useState("");

  const sidebarTabs = [
    { name: "Projects", icon: Folder },
    { name: "Templates", icon: BookOpen, action: () => setView("templates") },
    { name: "Team", icon: Users },
    { name: "Settings", icon: Settings }
  ];

  // Filtering projects
  const filteredProjects = projects.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newProjectName.trim()) {
      onCreateProject(newProjectName.trim());
      setNewProjectName("");
      setShowCreateModal(false);
    }
  };

  const handleTabClick = (tab: typeof sidebarTabs[0]) => {
    if (tab.action) {
      tab.action();
    } else {
      setActiveTab(tab.name);
    }
  };

  return (
    <div className="bg-slate-950 text-white min-h-[calc(100vh-76px)] flex flex-col md:flex-row font-sans">
      {/* Dashboard Left Sidebar */}
      <aside className="w-full md:w-64 bg-slate-950 md:border-r border-slate-900 p-6 flex flex-col justify-between border-b md:border-b-0 shrink-0">
        <div className="space-y-8">
          {/* Section Header */}
          <div className="text-left">
            <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">Workspace</span>
            <h2 className="text-sm font-bold text-slate-100 mt-1">Personal Sandbox</h2>
          </div>

          {/* Navigation Links */}
          <nav className="flex md:flex-col gap-1 overflow-x-auto md:overflow-x-visible pb-3 md:pb-0">
            {sidebarTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.name;
              return (
                <button
                  key={tab.name}
                  onClick={() => handleTabClick(tab)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition cursor-pointer shrink-0 md:w-full text-left ${
                    isActive 
                      ? "bg-slate-900 text-white border border-slate-800" 
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{tab.name}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* User Card */}
        <div className="mt-8 pt-6 border-t border-slate-900 flex items-center gap-3 text-left">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-violet-600 to-cyan-400 flex items-center justify-center text-white font-bold text-sm shadow shadow-indigo-600/30">
            SK
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-xs font-bold text-slate-100 truncate">Sara Klein</h4>
            <span className="inline-flex items-center gap-1 mt-0.5 text-[9px] font-mono font-black text-violet-400 bg-violet-500/10 py-0.5 px-1.5 rounded-full border border-violet-500/15 uppercase">
              <ShieldCheck className="w-2.5 h-2.5" /> Pro Plan
            </span>
          </div>
        </div>
      </aside>

      {/* Main Panel Content */}
      <main className="flex-1 p-6 md:p-10 space-y-10 text-left overflow-y-auto max-w-7xl mx-auto w-full">
        {/* Main Header with Search and Create button */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-slate-900">
          <div className="space-y-1.5">
            <h1 className="text-2xl md:text-3xl font-display font-extrabold tracking-tight">Welcome back, Sara</h1>
            <p className="text-slate-400 text-sm">Here's how your sites are doing today.</p>
          </div>

          <div className="flex items-center gap-4">
            {/* Search Input */}
            <div className="relative w-full sm:w-60 group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-violet-400 transition" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects..."
                className="w-full bg-slate-900 border border-slate-850 rounded-xl py-2 pl-9 pr-4 text-xs focus:outline-none focus:border-violet-500 transition placeholder-slate-500"
              />
            </div>

            {/* Create New Project Button */}
            <button
              onClick={() => setShowCreateModal(true)}
              className="px-4 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-xs font-bold rounded-xl transition flex items-center gap-1.5 shadow-lg shadow-violet-600/15 cursor-pointer shrink-0 hover:scale-102"
              id="dashboard-new-project-btn"
            >
              <Plus className="w-4 h-4" />
              <span>New project</span>
            </button>
          </div>
        </div>

        {/* Workspace Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-slate-900/40 rounded-2xl border border-slate-850">
            <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest block">SITES PUBLISHED</span>
            <div className="flex items-baseline gap-3 mt-3">
              <span className="text-3xl font-display font-extrabold text-white">12</span>
              <span className="text-emerald-400 text-xs font-semibold bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/15">+3 this month</span>
            </div>
          </div>
          <div className="p-6 bg-slate-900/40 rounded-2xl border border-slate-850">
            <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest block">MONTHLY VISITORS</span>
            <div className="flex items-baseline gap-3 mt-3">
              <span className="text-3xl font-display font-extrabold text-white">48.2k</span>
              <span className="text-emerald-400 text-xs font-semibold bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/15">+18%</span>
            </div>
          </div>
          <div className="p-6 bg-slate-900/40 rounded-2xl border border-slate-850">
            <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest block">AI EDITS THIS MONTH</span>
            <div className="flex items-baseline gap-3 mt-3">
              <span className="text-3xl font-display font-extrabold text-white">386</span>
              <span className="text-emerald-400 text-xs font-semibold bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/15">+64%</span>
            </div>
          </div>
        </div>

        {/* Recent Projects Grid */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">Recent projects</h2>
            <button className="text-slate-500 hover:text-white text-xs font-semibold cursor-default">View all</button>
          </div>

          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="projects-grid">
              {filteredProjects.map((proj) => (
                <div
                  key={proj.id}
                  className="group bg-slate-900/30 border border-slate-850 rounded-2xl overflow-hidden flex flex-col justify-between transition hover:border-slate-700/60"
                  id={`project-card-${proj.id}`}
                >
                  {/* Decorative Wireframe Header */}
                  <div className="h-32 bg-slate-950/80 p-4 border-b border-slate-900/60 flex flex-col justify-between relative overflow-hidden group-hover:bg-slate-950 transition duration-300">
                    <div className="flex items-center justify-between z-10">
                      <div className="flex gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-800"></span>
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-800"></span>
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-800"></span>
                      </div>
                      <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-full border ${
                        proj.status === "LIVE" 
                          ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/15 animate-pulse" 
                          : "bg-slate-500/10 text-slate-400 border-slate-500/15"
                      }`}>
                        {proj.status}
                      </span>
                    </div>

                    {/* Wireframe lines simulation */}
                    <div className="space-y-2 select-none opacity-40">
                      <div className="h-2 w-1/3 bg-slate-800 rounded"></div>
                      <div className="h-1.5 w-2/3 bg-slate-800 rounded"></div>
                    </div>

                    {/* Quick Delete Overlay Button */}
                    <button
                      onClick={(e) => { e.stopPropagation(); onDeleteProject(proj.id); }}
                      className="absolute bottom-3 right-3 p-1.5 bg-slate-900/80 border border-slate-850 text-slate-500 hover:text-rose-400 hover:border-rose-500/30 rounded-lg transition-all z-20 cursor-pointer"
                      title="Delete Project"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Project Info Block */}
                  <div 
                    onClick={() => onSelectProject(proj)}
                    className="p-5 flex-1 flex flex-col justify-between text-left cursor-pointer hover:bg-slate-900/10 transition"
                  >
                    <div>
                      <h3 className="font-bold text-sm text-slate-200 group-hover:text-violet-400 transition">{proj.name}</h3>
                      <p className="text-slate-500 text-[10px] font-mono mt-1">weave.site/{proj.slug}</p>
                    </div>
                    <div className="flex items-center justify-between pt-4 mt-4 border-t border-slate-900/60">
                      <span className="text-slate-400 text-xs">{proj.editedAt}</span>
                      <span className="text-violet-400 hover:text-violet-300 text-xs font-semibold flex items-center gap-1 group-hover:translate-x-1 transition duration-200">
                        Edit <Edit3 className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-slate-900/10 border border-dashed border-slate-850 rounded-2xl">
              <Folder className="w-8 h-8 text-slate-500 mx-auto mb-3" />
              <p className="text-slate-400 text-sm">No projects found. Create one to get started!</p>
            </div>
          )}
        </div>
      </main>

      {/* New Project Modal dialog overlay */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-6 shadow-2xl relative text-left animate-scaleUp">
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-white">Create New Project</h3>
              <p className="text-slate-400 text-xs">Enter a name for your custom SaaS or application website layout.</p>
            </div>
            
            <form onSubmit={handleCreateSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="block text-xs text-slate-400 uppercase tracking-widest font-mono">Project Name</label>
                <input
                  type="text"
                  value={newProjectName}
                  onChange={(e) => setNewProjectName(e.target.value)}
                  placeholder="Acme Analytics"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-violet-500 transition-all"
                  required
                  autoFocus
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-xs font-bold rounded-xl transition cursor-pointer flex items-center gap-1 shadow-lg shadow-violet-600/20"
                >
                  Create Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
