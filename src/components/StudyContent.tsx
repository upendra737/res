import React from 'react';
import { motion } from 'motion/react';
import { StudySection } from '../data/respiratoryContent';
import { Lightbulb, Info } from 'lucide-react';

interface StudyContentProps {
  section: StudySection;
}

export const StudyContent: React.FC<StudyContentProps> = ({ section }) => {
  return (
    <motion.div
      key={section.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto space-y-8"
    >
      <div className="bg-white rounded-3xl p-10 shadow-sm border border-slate-100 mb-8">
        <div className="flex items-center gap-2 mb-4">
          <span className="px-3 py-1 bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-widest rounded-lg">
            {section.category}
          </span>
        </div>
        <h2 className="text-4xl font-black text-slate-900 mb-6 tracking-tight">{section.title}</h2>
        <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed text-lg mb-10">
          {section.content}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-amber-50 rounded-2xl p-6 border border-amber-100">
            <div className="flex items-center gap-2 text-amber-700 font-bold mb-4">
              <Lightbulb size={20} />
              NCLEX Pro Tips
            </div>
            <ul className="space-y-4">
              {section.tips.map((tip, idx) => (
                <li key={idx} className="flex gap-3 text-sm text-amber-900/80 leading-relaxed">
                  <span className="w-1.5 h-1.5 bg-amber-400 rounded-full mt-2 flex-shrink-0" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-blue-50/50 rounded-2xl p-6 border border-blue-100">
            <div className="flex items-center gap-2 text-blue-700 font-bold mb-4">
              <Info size={20} />
              Key Terms
            </div>
            <p className="text-xs text-blue-900/60 leading-relaxed font-medium">
              Reviewing these key points regularly will help reinforce your clinical judgment. Priority actions in NCLEX often center around airway patency and oxygenation.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden">
        <div className="relative z-10">
          <h4 className="text-xl font-bold mb-2 text-blue-400">Next Priority?</h4>
          <p className="text-slate-400 text-sm mb-6">Continue your journey by moving to the assessment or disorders section for a balanced clinical view.</p>
          <div className="h-px bg-slate-800 w-full mb-6" />
          <div className="flex gap-4">
             <div className="px-4 py-2 bg-slate-800 rounded-xl text-xs font-bold border border-slate-700">Priority 1: Airway</div>
             <div className="px-4 py-2 bg-slate-800 rounded-xl text-xs font-bold border border-slate-700">Priority 2: Breathing</div>
          </div>
        </div>
        <div className="absolute top-0 right-0 p-8 text-slate-800 pointer-events-none">
          <Info size={120} strokeWidth={1} />
        </div>
      </div>
    </motion.div>
  );
};
