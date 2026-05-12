import React from "react";
import { motion } from "motion/react";
import { Activity, ShieldCheck, HeartPulse, LineChart, Target, Zap, Clock, Maximize, BrainCircuit } from "lucide-react";

export function DashboardsSlide() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative p-10 gap-8">
      
      {/* Top Badge */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-[#E6F7F1] text-[#00C48C] px-5 py-2 rounded-full font-bold text-sm shadow-sm border border-[#00C48C]/20 flex items-center gap-2"
      >
        <BrainCircuit className="w-4 h-4" />
        مدعومة بالبيانات والتحليل الذكي
      </motion.div>

      {/* Main Dashboards Grid */}
      <div className="w-full max-w-4xl grid grid-cols-3 gap-5 relative z-10">
        
        {/* Card 1: التحول الرقمي */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, type: "spring" }}
          className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgba(0,0,0,0.05)] border border-slate-100 flex flex-col relative overflow-hidden group hover:border-[#00C48C]/40 transition-colors"
        >
          <div className="absolute -left-10 -top-10 w-28 h-28 bg-blue-50 rounded-full blur-2xl group-hover:bg-[#00C48C]/10 transition-colors"></div>
          
          <div className="flex items-center gap-3 mb-5 relative z-10">
            <div className="w-11 h-11 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center shadow-sm shrink-0">
              <Activity className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-800">التحول الرقمي</h3>
          </div>

          <div className="flex flex-col gap-4 relative z-10 flex-1">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex flex-col gap-2">
              <span className="text-xs font-bold text-slate-400">نسبة الإنجاز</span>
              <div className="flex items-end gap-2">
                <span className="text-3xl font-black text-blue-600">85%</span>
                <span className="text-xs font-bold text-emerald-500 mb-1">↑ 12%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-200 rounded-full mt-1 overflow-hidden">
                <div className="w-[85%] h-full bg-blue-500 rounded-full"></div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-auto">
              <div className="bg-white border border-slate-100 p-3 rounded-xl flex flex-col items-center justify-center text-center gap-1 shadow-sm">
                <Target className="w-4 h-4 text-slate-400" />
                <span className="text-[10px] font-bold text-slate-500">مؤشرات الأداء</span>
                <span className="font-black text-slate-800">24</span>
              </div>
              <div className="bg-white border border-slate-100 p-3 rounded-xl flex flex-col items-center justify-center text-center gap-1 shadow-sm">
                <Zap className="w-4 h-4 text-slate-400" />
                <span className="text-[10px] font-bold text-slate-500">المبادرات</span>
                <span className="font-black text-slate-800">12</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Card 2: مؤشر النضج (Center Highlight) */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, type: "spring" }}
          className="bg-white rounded-3xl p-6 shadow-[0_12px_40px_rgba(0,196,140,0.12)] border-2 border-[#00C48C] flex flex-col relative overflow-hidden transform scale-[1.03] z-20"
        >
          <div className="absolute -right-10 -top-10 w-36 h-36 bg-[#00C48C]/10 rounded-full blur-3xl"></div>
          
          <div className="flex justify-between items-start mb-5 relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#00C48C] text-white flex items-center justify-center shadow-lg shadow-[#00C48C]/30 shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-800">مؤشر النضج</h3>
            </div>
            <span className="bg-[#E6F7F1] text-[#00C48C] text-[10px] font-bold px-2 py-1 rounded-lg shrink-0">الأساسي</span>
          </div>

          <div className="flex flex-col gap-4 relative z-10 flex-1">
             <div className="flex-1 bg-gradient-to-br from-slate-50 to-white p-4 rounded-2xl border border-slate-100 flex flex-col items-center justify-center text-center gap-2">
                <div className="relative w-20 h-20 mb-1">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="40" cy="40" r="34" stroke="#f1f5f9" strokeWidth="7" fill="none" />
                    <circle cx="40" cy="40" r="34" stroke="#00C48C" strokeWidth="7" fill="none" strokeDasharray="213.6" strokeDashoffset="43" strokeLinecap="round" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl font-black text-slate-800">B+</span>
                  </div>
                </div>
                <span className="text-sm font-bold text-slate-600">مستوى النضج المتقدم</span>
             </div>

             <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl flex items-center justify-between shadow-sm">
                <span className="text-xs font-bold text-slate-500">الامتثال لكود المنصات</span>
                <span className="font-black text-[#00C48C]">92%</span>
             </div>
          </div>
        </motion.div>

        {/* Card 3: مؤشر تجربة المستفيد */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, type: "spring" }}
          className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgba(0,0,0,0.05)] border border-slate-100 flex flex-col relative overflow-hidden group hover:border-[#00C48C]/40 transition-colors"
        >
          <div className="absolute -left-10 -top-10 w-28 h-28 bg-rose-50 rounded-full blur-2xl group-hover:bg-[#00C48C]/10 transition-colors"></div>
          
          <div className="flex items-center gap-3 mb-5 relative z-10">
            <div className="w-11 h-11 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center shadow-sm shrink-0">
              <HeartPulse className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-800">تجربة المستفيد</h3>
          </div>

          <div className="flex flex-col gap-4 relative z-10 flex-1">
             <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex flex-col gap-2">
              <span className="text-xs font-bold text-slate-400">مؤشر رضا المستخدمين (CSAT)</span>
              <div className="flex items-end gap-2">
                <span className="text-3xl font-black text-rose-600">4.8</span>
                <span className="text-sm font-bold text-slate-400 mb-1">/ 5.0</span>
              </div>
              <div className="flex gap-1 mt-1">
                {[1,2,3,4].map(i => <div key={i} className="flex-1 h-1.5 bg-rose-500 rounded-full"></div>)}
                <div className="flex-1 h-1.5 bg-rose-200 rounded-full relative overflow-hidden">
                  <div className="w-[80%] h-full bg-rose-500 rounded-full"></div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2 mt-auto">
              <div className="bg-white border border-rose-100 p-2.5 rounded-xl flex items-center gap-3 shadow-sm">
                <div className="w-6 h-6 rounded-full bg-rose-50 flex items-center justify-center shrink-0">
                  <LineChart className="w-3 h-3 text-rose-500" />
                </div>
                <div className="flex flex-col flex-1">
                  <span className="text-[10px] font-bold text-slate-400">نقاط الألم</span>
                  <span className="text-xs font-bold text-slate-700">3 رحلات حرجة</span>
                </div>
              </div>
              <div className="bg-white border border-emerald-100 p-2.5 rounded-xl flex items-center gap-3 shadow-sm">
                <div className="w-6 h-6 rounded-full bg-emerald-50 flex items-center justify-center shrink-0">
                  <Maximize className="w-3 h-3 text-emerald-500" />
                </div>
                <div className="flex flex-col flex-1">
                  <span className="text-[10px] font-bold text-slate-400">فرص التحسين</span>
                  <span className="text-xs font-bold text-slate-700">12 فرصة متاحة</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Callouts — inside flow */}
      <div className="flex justify-center gap-4 w-full">
         {[
           { text: "عرض شامل لجميع المؤشرات", icon: Maximize }, 
           { text: "متابعة الأداء لحظيًا", icon: Clock }, 
           { text: "ربط البيانات بالاستراتيجية", icon: Target }
         ].map((item, i) => (
           <motion.div 
             key={i}
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 1.2 + (i * 0.1) }}
             className="bg-white text-slate-700 px-5 py-2.5 rounded-xl text-xs font-bold shadow-lg border border-slate-100 flex items-center gap-3"
           >
             <div className="bg-slate-50 p-1.5 rounded-lg">
               <item.icon className="w-3.5 h-3.5 text-[#00C48C]" />
             </div>
             {item.text}
           </motion.div>
         ))}
      </div>

    </div>
  );
}
