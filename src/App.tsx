import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Topbar } from './components/layout/Topbar';
import { Dashboard } from './pages/Dashboard';
import { CVBuilder } from './pages/CVBuilder';
import { JobMatching } from './pages/JobMatching';
import { CareerIntelligence } from './pages/CareerIntelligence';
import { Roadmap } from './pages/Roadmap';
import { OneClickCareer } from './pages/OneClickCareer';
import { Settings } from './pages/Settings';
import { CareerDNA } from './pages/CareerDNA';
import { GapAnalysis } from './pages/GapAnalysis';
import { Auth } from './pages/Auth';
import { useStore } from './store/useStore';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { isAuthenticated, initializeAuth } = useStore();

  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard setActiveTab={setActiveTab} />;
      case 'cv-builder': return <CVBuilder />;
      case 'job-matching': return <JobMatching />;
      case 'intelligence': return <CareerIntelligence />;
      case 'roadmap': return <Roadmap setActiveTab={setActiveTab} />;
      case 'career-dna': return <CareerDNA />;
      case 'gap-analysis': return <GapAnalysis setActiveTab={setActiveTab} />;
      case 'one-click': return <OneClickCareer setActiveTab={setActiveTab} />;
      case 'settings': return <Settings />;
      default: return <Dashboard setActiveTab={setActiveTab} />;
    }
  };

  if (!isAuthenticated) {
    return <Auth />;
  }

  return (
    <div className="min-h-screen bg-surface text-on-surface font-sans selection:bg-primary/30 selection:text-primary">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <Topbar setActiveTab={setActiveTab} />
      <main className="pl-64 pt-16 min-h-screen">
        <div className="p-8 max-w-[1600px] mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
