import React from "react";
import { ShieldCheck, MonitorPlay, Zap, Accessibility, AlertCircle, CheckCircle2, TrendingUp } from "lucide-react";
import { motion } from "motion/react";

const SECTIONS = [
  { name: "تجربة المستخدم", score: 92, status: "good", icon: MonitorPlay },
  { name: "الأداء وسرعة الاستجابة", score: 85, status: "warning", icon: Zap },
  { name: "إمكانية الوصول", score: 98, status: "good", icon: Accessibility },
];

export function NDSEvaluationSlide() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative p-10 gap-8">
      
      {/* Top Badge */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-gradient-to-r from-[#00C48C] to-[#00a877] text-white px-6 py-2 rounded-full font-bold text-sm flex items-center gap-2 shadow-lg shadow-[#00C48C]/30"
      >
        <ShieldCheck className="w-4 h-4" />
        مدعوم بالتحليل الذكي
      </motion.div>

      <div className="w-full max-w-3xl flex gap-8 items-center bg-white p-8 rounded-3xl shadow-[0_8px_40px_rgba(0,0,0,0.05)] border border-slate-100">
        
        {/* Main Score - Right Side */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
          className="flex flex-col items-center gap-3 border-l border-slate-100 pl-8 shrink-0"
        >
          <div className="relative flex items-center justify-center">
            <svg className="w-40 h-40 transform -rotate-90">
              <circle cx="80" cy="80" r="72" stroke="#f1f5f9" strokeWidth="10" fill="none" />
              <motion.circle 
                cx="80" cy="80" r="72" 
                stroke="#00C48C" 
                strokeWidth="10" 
                fill="none" 
                strokeDasharray="452.4"
                initial={{ strokeDashoffset: 452.4 }}
                animate={{ strokeDashoffset: 452.4 - (452.4 * 0.91) }}
                transition={{ duration: 1.5, delay: 0.6, ease: "easeOut" }}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center">
               <motion.span 
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 transition={{ delay: 1 }}
                 className="text-4xl font-black text-slate-800 tracking-tighter"
               >
                 91<span className="text-xl text-slate-400">%</span>
               </motion.span>
               <span className="text-xs font-bold text-slate-400 mt-1">نسبة الامتثال</span>
            </div>
          </div>
        </motion.div>

        {/* Breakdown Sections - Left Side */}
        <div className="flex-1 flex flex-col gap-4">
          {SECTIONS.map((section, idx) => {
            const Icon = section.icon;
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + (idx * 0.15) }}
                className="flex items-center gap-4 bg-slate-50/60 p-4 rounded-2xl border border-slate-100"
              >
                <div className={`p-2.5 rounded-xl shrink-0 ${section.status === 'good' ? 'bg-[#e6f9f3] text-[#00C48C]' : 'bg-amber-50 text-amber-500'}`}>
                  <Icon className="w-5 h-5" />
                </div>
                
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold text-slate-700 text-sm">{section.name}</span>
                    <div className="flex items-center gap-1.5">
                       {section.status === 'good' ? (
                         <CheckCircle2 className="w-4 h-4 text-[#00C48C]" />
                       ) : (
                         <AlertCircle className="w-4 h-4 text-amber-500" />
                       )}
                       <span className={`text-sm font-bold ${section.status === 'good' ? 'text-[#00C48C]' : 'text-amber-500'}`}>
                         {section.score}%
                       </span>
                    </div>
                  </div>
                  <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${section.score}%` }}
                      transition={{ duration: 1, delay: 1 + (idx * 0.15) }}
                      className={`h-full rounded-full ${section.status === 'good' ? 'bg-[#00C48C]' : 'bg-amber-500'}`}
                    />
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

      </div>

      {/* Callouts — inside the flow */}
      <div className="flex justify-center gap-4 w-full">
         {[
           { text: "قياس الامتثال", icon: ShieldCheck }, 
           { text: "تحديد الفجوات", icon: AlertCircle }, 
           { text: "تحسين الأداء", icon: TrendingUp }
         ].map((callout, i) => (
           <motion.div 
             key={i}
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 1.8 + (i * 0.1) }}
             className="bg-slate-800 text-white px-5 py-2.5 rounded-full text-xs font-bold shadow-lg flex items-center gap-2"
           >
             <callout.icon className="w-3.5 h-3.5 text-[#00C48C]" />
             {callout.text}
           </motion.div>
         ))}
      </div>
    </div>
  );
}
