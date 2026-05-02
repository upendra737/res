import React from 'react';
import { 
  BookOpen, 
  Stethoscope, 
  FileText, 
  AlertCircle, 
  Pill, 
  Award, 
  HelpCircle,
  Activity
} from 'lucide-react';
import { motion } from 'motion/react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const navItems = [
  { id: 'anatomy', label: 'Anatomy & Physiology', icon: BookOpen },
  { id: 'assessment', label: 'Physical Assessment', icon: Stethoscope },
  { id: 'diagnostics', label: 'Diagnostic Tests', icon: Activity },
  { id: 'disorders', label: 'Respiratory Disorders', icon: AlertCircle },
  { id: 'pharmacology', label: 'Pharmacology', icon: Pill },
  { id: 'tips', label: 'NCLEX Tips', icon: Award },
  { id: 'quiz', label: '100-Question Quiz', icon: FileText },
  { id: 'ai-help', label: 'AI Study Mentor', icon: HelpCircle },
];

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  return (
    <div className="w-72 bg-slate-900 h-screen text-white flex flex-col fixed left-0 top-0 border-r border-slate-800 z-50">
      <div className="p-8 border-bottom border-slate-800">
        <h1 className="text-xl font-bold tracking-tight text-blue-400">NCLEX Mastery</h1>
        <p className="text-xs text-slate-400 mt-1 uppercase tracking-widest">Respiratory Suite</p>
      </div>

      <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
              activeTab === item.id 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <item.icon size={20} className={activeTab === item.id ? 'text-white' : 'text-slate-500 group-hover:text-blue-400'} />
            <span className="text-sm font-medium">{item.label}</span>
            {activeTab === item.id && (
              <motion.div 
                layoutId="active-indicator"
                className="ml-auto w-1.5 h-1.5 rounded-full bg-white"
              />
            )}
          </button>
        ))}
      </nav>

      <div className="p-6 border-t border-slate-800 bg-slate-950/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center font-bold">UR</div>
          <div>
            <p className="text-xs font-semibold">User Profice</p>
            <p className="text-[10px] text-slate-500">Student Nurse</p>
          </div>
        </div>
      </div>
    </div>
  );
};
