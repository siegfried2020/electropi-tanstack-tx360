import React from "react";
import { AlertCircle, Lightbulb, TrendingUp, Sparkles, Database } from "lucide-react";
import { motion } from "motion/react";

const stages = [
  { title: "الاكتشاف" },
  { title: "الحصول على الخدمة", subtitle: "تنفيذ الخدمة" },
  { title: "ما بعد الخدمة" }
];

export function JourneySlide() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative p-10 gap-8">
      
      {/* Top badge */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-[#e6f9f3] text-[#00a877] px-5 py-2 rounded-xl text-sm font-bold flex items-center gap-2 border border-[#00C48C]/20"
      >
        <Sparkles className="w-4 h-4" />
        تم إنشاؤها تلقائيًا بالذكاء الاصطناعي
        <span className="w-px h-4 bg-[#00C48C]/30 mx-1" />
        <Database className="w-3.5 h-3.5 opacity-70" />
      </motion.div>

      {/* Main Journey Visualization */}
      <div className="w-full relative">
        {/* Connecting line */}
        <div className="absolute top-8 left-0 right-0 h-px bg-slate-100 -z-10" />
        
        <div className="grid grid-cols-3 gap-5">
          {stages.map((stage, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + (idx * 0.15) }}
              className="flex flex-col gap-5"
            >
              {/* Stage Header */}
              <div className="flex flex-col items-center gap-3">
                <div className="w-16 h-16 rounded-full bg-white border-4 border-slate-100 flex items-center justify-center relative shadow-sm">
                  {idx < stages.length - 1 && (
                     <div className="absolute top-1/2 -left-6 -translate-y-1/2 w-6 h-px bg-[#00C48C]" />
                  )}
                  <div className="w-7 h-7 rounded-full bg-[#00C48C] text-white flex items-center justify-center text-xs font-bold">
                    {idx + 1}
                  </div>
                </div>
                <div className="text-center">
                  <h4 className="font-bold text-slate-800">{stage.title}</h4>
                  {stage.subtitle && <p className="text-[10px] text-slate-500 mt-0.5">{stage.subtitle}</p>}
                </div>
              </div>

              {/* Stage Details Card */}
              <div className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] border border-slate-100 p-4 flex flex-col gap-3">
                <div className="flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-red-50 flex items-center justify-center shrink-0 mt-0.5">
                    <AlertCircle className="w-4 h-4 text-red-400" />
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400 font-bold mb-1">نقاط الألم</div>
                    <div className="text-xs text-slate-600 font-medium bg-slate-50 p-2 rounded-lg">صعوبة الوصول للمعلومة</div>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-amber-50 flex items-center justify-center shrink-0 mt-0.5">
                    <Lightbulb className="w-4 h-4 text-amber-400" />
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400 font-bold mb-1">الاحتياجات</div>
                    <div className="text-xs text-slate-600 font-medium bg-slate-50 p-2 rounded-lg">بحث متقدم وواضح</div>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-[#e6f9f3] flex items-center justify-center shrink-0 mt-0.5">
                    <TrendingUp className="w-4 h-4 text-[#00C48C]" />
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400 font-bold mb-1">فرص التحسين</div>
                    <div className="text-xs text-slate-600 font-medium bg-[#e6f9f3] p-2 rounded-lg">تفعيل الذكاء الاصطناعي في البحث</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Callouts — inside the flow */}
      <div className="flex justify-center gap-4 w-full">
         {["تحليل تلقائي", "رحلات مبنية على بيانات حقيقية", "تحديد فرص التحسين"].map((text, i) => (
           <motion.div 
             key={i}
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ delay: 1.2 + (i * 0.1) }}
             className="bg-slate-800 text-white px-4 py-2 rounded-full text-xs font-bold shadow-lg flex items-center gap-2"
           >
             <div className="w-1.5 h-1.5 rounded-full bg-[#00C48C]" />
             {text}
           </motion.div>
         ))}
      </div>

    </div>
  );
}
