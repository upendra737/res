import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { StudyContent } from './components/StudyContent';
import { QuizEngine } from './components/QuizEngine';
import { AIAssistant } from './components/AIAssistant';
import { respiratoryContent } from './data/respiratoryContent';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Wind } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('anatomy');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const getActiveContent = () => {
    if (activeTab === 'quiz') return <QuizEngine />;
    if (activeTab === 'ai-help') return <AIAssistant />;

    // Grouping content by category for better mapping
    const categoryMap: Record<string, string[]> = {
      'anatomy': ['upper-anatomy'],
      'assessment': ['oxygen-systems'],
      'diagnostics': ['abg-mastery'],
      'disorders': ['copd-deep-dive', 'asthma-emergency', 'pneumothorax-management', 'ards-critical'],
      'pharmacology': ['pharmacology-advanced'],
      'tips': [] // NCLEX gold tips was removed in last expansion, need to re-add or map
    };

    const sectionIds = categoryMap[activeTab] || [];
    const sections = respiratoryContent.filter(s => sectionIds.includes(s.id));
    
    if (sections.length === 0) {
      // Fallback for missing mapping
      const categorySections = respiratoryContent.filter(s => 
        s.category.toLowerCase().includes(activeTab.toLowerCase())
      );
      if (categorySections.length > 0) {
        return (
          <div className="space-y-12">
            {categorySections.map(section => (
              <StudyContent key={section.id} section={section} />
            ))}
          </div>
        );
      }
      return <StudyContent section={respiratoryContent[0]} />;
    }

    return (
      <div className="space-y-12">
        {sections.map(section => (
          <StudyContent key={section.id} section={section} />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar for Desktop */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {/* Main Content Area */}
      <main className="flex-1 ml-72 min-h-screen">
        <header className="h-20 bg-white border-b border-slate-100 flex items-center justify-between px-10 sticky top-0 z-40">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
              <Wind size={24} />
            </div>
            <div>
              <h2 className="font-black text-slate-800 tracking-tight">Respiratory System Matrix</h2>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-none">NCLEX Advanced Prep Suite</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden md:flex gap-1">
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} className={`w-1 h-3 rounded-full ${i <= 3 ? 'bg-blue-500' : 'bg-slate-200'}`} />
              ))}
            </div>
            <span className="text-xs font-bold text-slate-500">60% Mastered</span>
            <button className="bg-slate-900 text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-slate-800 transition-all">
              Save Progress
            </button>
          </div>
        </header>

        <div className="p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              {getActiveContent()}
            </motion.div>
          </AnimatePresence>
        </div>

        <footer className="p-10 border-t border-slate-100 mt-20">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <p className="text-sm font-bold text-slate-800">NCLEX Respiratory Mastery</p>
              <p className="text-xs text-slate-400 mt-1">Full detailed system overview and 100-question quiz bank.</p>
            </div>
            <div className="flex gap-6 text-xs font-bold text-slate-400 uppercase tracking-widest">
              <a href="#" className="hover:text-blue-500 transition-colors">Privacy</a>
              <a href="#" className="hover:text-blue-500 transition-colors">Terms</a>
              <a href="#" className="hover:text-blue-500 transition-colors">Support</a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
