import React from "react";
import { Cpu, Network, Bot, Activity, Check } from "lucide-react";
import { motion } from "motion/react";

export function AnalysisSlide() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative p-10 gap-10">
      
      {/* Badge */}
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-gradient-to-r from-[#00C48C] to-[#00a877] text-white px-6 py-2 rounded-full font-bold text-sm flex items-center gap-2 shadow-lg shadow-[#00C48C]/30"
      >
        <Bot className="w-4 h-4" />
        تحليل بواسطة الذكاء الاصطناعي
      </motion.div>

      {/* Main Flow Visualization */}
      <div className="relative w-full max-w-2xl flex justify-between items-center px-8">
        
        {/* Data Sources (Right side) */}
        <div className="flex flex-col gap-12 relative z-20">
          <motion.div 
            initial={{ scale: 0 }} 
            animate={{ scale: 1 }} 
            transition={{ delay: 0.3, type: "spring" }}
            className="bg-white p-4 rounded-2xl shadow-lg border border-slate-100 flex items-center gap-3 relative w-44"
          >
            <div className="bg-[#F0F2F5] p-2.5 rounded-xl shrink-0"><Network className="w-5 h-5 text-slate-600" /></div>
            <div className="text-sm font-bold text-slate-800">بيانات المنصة</div>
            <motion.div 
               initial={{ scaleX: 0 }}
               animate={{ scaleX: 1 }}
               transition={{ delay: 0.8, duration: 0.5 }}
               className="absolute top-1/2 left-0 -translate-x-full h-0.5 bg-gradient-to-r from-[#00C48C] to-transparent w-20 origin-right"
            />
          </motion.div>
          
          <motion.div 
            initial={{ scale: 0 }} 
            animate={{ scale: 1 }} 
            transition={{ delay: 0.5, type: "spring" }}
            className="bg-white p-4 rounded-2xl shadow-lg border border-slate-100 flex items-center gap-3 relative w-44"
          >
            <div className="bg-[#F0F2F5] p-2.5 rounded-xl shrink-0"><Activity className="w-5 h-5 text-slate-600" /></div>
            <div className="text-sm font-bold text-slate-800">أدوات التكامل</div>
            <motion.div 
               initial={{ scaleX: 0 }}
               animate={{ scaleX: 1 }}
               transition={{ delay: 0.9, duration: 0.5 }}
               className="absolute top-1/2 left-0 -translate-x-full h-0.5 bg-gradient-to-r from-[#00C48C] to-transparent w-20 origin-right"
            />
          </motion.div>
        </div>

        {/* AI Core (Left side) */}
        <div className="relative z-20">
           <motion.div 
             animate={{ 
               boxShadow: ["0px 0px 0px 0px rgba(0,196,140,0.4)", "0px 0px 0px 36px rgba(0,196,140,0)"] 
             }}
             transition={{ duration: 2, repeat: Infinity }}
             className="w-36 h-36 bg-white rounded-full shadow-2xl border-4 border-[#00C48C] flex flex-col items-center justify-center relative"
           >
             <Cpu className="w-10 h-10 text-[#00C48C] mb-1.5" />
             <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">AI Core</span>
           </motion.div>
        </div>

      </div>

      {/* Callouts Row — inside the flow, not absolute */}
      <div className="flex justify-center gap-5 w-full">
         {["تحليل السلوك", "استخراج الأنماط", "تجميع البيانات"].map((text, i) => (
           <motion.div 
             key={i}
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 1.4 + (i * 0.15) }}
             className="bg-white px-5 py-3 rounded-xl text-sm font-bold text-slate-600 border border-slate-200 shadow-sm flex items-center gap-2"
           >
             <Check className="w-4 h-4 text-[#00C48C]" />
             {text}
           </motion.div>
         ))}
      </div>

    </div>
  );
}
