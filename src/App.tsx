import React, { useState, useEffect } from "react";
import Navigation from "./components/Navigation";
import LandingPage from "./components/LandingPage";
import PricingPage from "./components/PricingPage";
import TemplatesPage from "./components/TemplatesPage";
import Dashboard from "./components/Dashboard";
import Builder from "./components/Builder";

import { INITIAL_PROJECTS } from "./data";
import { Project, Template } from "./types";

export default function App() {
  const [currentView, setView] = useState<string>("landing");
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  // Load and synchronize projects with local storage
  useEffect(() => {
    const saved = localStorage.getItem("weave_projects_v1");
    if (saved) {
      try {
        setProjects(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved projects:", e);
        setProjects(INITIAL_PROJECTS);
      }
    } else {
      setProjects(INITIAL_PROJECTS);
      localStorage.setItem("weave_projects_v1", JSON.stringify(INITIAL_PROJECTS));
    }
  }, []);

  const saveProjectsToStorage = (updatedList: Project[]) => {
    setProjects(updatedList);
    localStorage.setItem("weave_projects_v1", JSON.stringify(updatedList));
  };

  const handleStartWithPrompt = (prompt: string) => {
    // Generate a fresh unique project name
    const num = projects.length + 1;
    const newProj: Project = {
      id: "proj-" + Date.now(),
      name: `Sandbox Site #${num}`,
      slug: `sandbox-site-${num}`,
      status: "DRAFT",
      editedAt: "Edited just now",
      sections: [
        {
          id: "hero-new",
          type: "hero",
          name: "Interactive Hero Section",
          html: `
<section class="bg-slate-950 text-white py-24 px-6 text-center border-b border-slate-900 relative overflow-hidden">
  <div class="absolute inset-0 bg-radial-gradient from-violet-500/10 via-transparent to-transparent"></div>
  <div class="max-w-4xl mx-auto relative z-10">
    <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-violet-500/10 text-violet-400 border border-violet-500/15 mb-4 uppercase">Prompt Received</span>
    <h1 class="text-4xl md:text-6xl font-display font-extrabold mb-6 capitalize leading-tight">Compiling your brand layout...</h1>
    <p class="text-slate-400 text-base md:text-lg max-w-xl mx-auto mb-8">Weave's layout compiler has registered your prompt parameter: "${prompt}". Wait a couple seconds while we build out the code.</p>
    <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-850">
      <span class="w-2 h-2 rounded-full bg-violet-400 animate-ping"></span>
      <span class="text-xs font-mono text-slate-400">Weave compiler actively executing</span>
    </div>
  </div>
</section>`
        }
      ]
    };

    const nextProjects = [newProj, ...projects];
    saveProjectsToStorage(nextProjects);
    setActiveProject(newProj);
    setView("builder");
  };

  const handleSelectProject = (project: Project) => {
    setActiveProject(project);
    setView("builder");
  };

  const handleSelectTemplate = (template: Template) => {
    const newProj: Project = {
      id: "proj-" + Date.now(),
      name: `${template.name} Workspace`,
      slug: `${template.id}-workspace-${Date.now().toString().slice(-4)}`,
      status: "DRAFT",
      editedAt: "Edited just now",
      sections: template.sections
    };

    const nextProjects = [newProj, ...projects];
    saveProjectsToStorage(nextProjects);
    setActiveProject(newProj);
    setView("builder");
  };

  const handleCreateProject = (name: string) => {
    const newProj: Project = {
      id: "proj-" + Date.now(),
      name,
      slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
      status: "DRAFT",
      editedAt: "Edited just now",
      sections: []
    };

    const nextProjects = [newProj, ...projects];
    saveProjectsToStorage(nextProjects);
    setActiveProject(newProj);
    setView("builder");
  };

  const handleDeleteProject = (id: string) => {
    const nextProjects = projects.filter((p) => p.id !== id);
    saveProjectsToStorage(nextProjects);
    if (activeProject && activeProject.id === id) {
      setActiveProject(null);
    }
  };

  const handleUpdateProject = (updatedProject: Project) => {
    const nextProjects = projects.map((p) => 
      p.id === updatedProject.id ? updatedProject : p
    );
    saveProjectsToStorage(nextProjects);
  };

  // Main layout router
  const renderMainContent = () => {
    switch (currentView) {
      case "landing":
        return (
          <LandingPage 
            onStartWithPrompt={handleStartWithPrompt} 
            setView={setView} 
          />
        );
      case "templates":
        return (
          <TemplatesPage 
            onSelectTemplate={handleSelectTemplate} 
          />
        );
      case "pricing":
        return <PricingPage />;
      case "dashboard":
        return (
          <Dashboard
            projects={projects}
            onSelectProject={handleSelectProject}
            onCreateProject={handleCreateProject}
            onDeleteProject={handleDeleteProject}
            setView={setView}
          />
        );
      case "builder":
        if (activeProject) {
          return (
            <Builder
              project={activeProject}
              onBack={() => setView("dashboard")}
              onUpdateProject={handleUpdateProject}
            />
          );
        }
        setView("dashboard");
        return null;
      default:
        return (
          <LandingPage 
            onStartWithPrompt={handleStartWithPrompt} 
            setView={setView} 
          />
        );
    }
  };

  return (
    <div className="bg-slate-950 text-white min-h-screen flex flex-col justify-between font-sans selection:bg-violet-600/30 selection:text-white">
      {/* Universal header nav is shown everywhere except inside the builder pane to optimize vertical estate */}
      {currentView !== "builder" && (
        <Navigation currentView={currentView} setView={setView} />
      )}
      
      {/* Route Views switcher */}
      <div className="flex-1">
        {renderMainContent()}
      </div>
    </div>
  );
}
