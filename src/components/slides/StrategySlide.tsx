import React from "react";
import { BrainCircuit, XCircle, ArrowRightCircle, Target, Activity, FileCheck, BarChart3, TrendingUp, RefreshCcw } from "lucide-react";
import { motion } from "motion/react";

export function StrategySlide() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative p-10 gap-8">
      
      {/* Top Badge */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-[#00C48C] text-white px-6 py-2 rounded-full font-bold text-sm shadow-lg shadow-[#00C48C]/30"
      >
        تابع تنفيذ استراتيجيتك لحظة بلحظة
      </motion.div>

      {/* Split Paths Visualization */}
      <div className="w-full max-w-4xl flex items-center justify-center gap-6 relative">
        
        {/* Visual connect logic */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#00C48C] w-11 h-11 rounded-full z-20 flex items-center justify-center shadow-lg shadow-[#00C48C]/30 text-white ring-4 ring-white">
           <BrainCircuit className="w-5 h-5" />
        </div>

        {/* Path 2: Smart/Data-Driven Strategy */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, type: "spring" }}
          className="flex-1 bg-white p-7 rounded-3xl shadow-[0_12px_40px_rgba(0,196,140,0.1)] border-2 border-[#00C48C] relative overflow-hidden"
        >
          <div className="absolute -right-12 -top-12 w-28 h-28 bg-[#00C48C]/10 rounded-full blur-3xl"></div>
          
          <div className="flex items-start justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#00C48C] text-white flex items-center justify-center shadow-sm shrink-0">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-800 leading-tight">استراتيجية تجربة المستفيد</h3>
            </div>
            <span className="text-[10px] bg-[#E6F7F1] text-[#00C48C] px-2.5 py-1 rounded-lg font-bold shrink-0 border border-[#00C48C]/20">
              AI مدعومة
            </span>
          </div>

          <div className="flex flex-wrap gap-2 mb-5 pb-5 border-b border-slate-100">
             <span className="text-[11px] font-bold text-slate-600 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg flex items-center gap-1.5">
               <Target className="w-3.5 h-3.5 text-red-400" /> 12 هدف
             </span>
             <span className="text-[11px] font-bold text-slate-600 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg flex items-center gap-1.5">
               <Activity className="w-3.5 h-3.5 text-blue-400" /> 8 مبادرات
             </span>
             <span className="text-[11px] font-bold text-slate-600 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg flex items-center gap-1.5">
               <FileCheck className="w-3.5 h-3.5 text-[#00C48C]" /> 5 مشاريع
             </span>
          </div>

          <div className="flex flex-col gap-3 relative z-10">
            <div className="flex items-end justify-between">
              <span className="text-sm font-bold text-slate-700">نسبة الإنجاز</span>
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md flex items-center gap-1 border border-emerald-100">
                  <TrendingUp className="w-3 h-3" /> +5% هذا الشهر
                </span>
                <span className="text-2xl font-black text-[#00C48C]">75%</span>
              </div>
            </div>
            
            <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "75%" }}
                transition={{ delay: 1, duration: 1, ease: "easeOut" }}
                className="bg-[#00C48C] h-full rounded-full"
              />
            </div>

            <div className="flex flex-col gap-1.5 mt-1">
              <p className="text-[10px] font-bold text-slate-400 flex items-start gap-1.5">
                <BarChart3 className="w-3.5 h-3.5 shrink-0" />
                يتم حساب نسبة الإنجاز بناءً على تقدم الأهداف والمبادرات والمشاريع
              </p>
              <p className="text-[10px] font-bold text-[#00C48C] flex items-start gap-1.5 bg-[#E6F7F1] p-1.5 rounded-lg">
                <RefreshCcw className="w-3.5 h-3.5 shrink-0" />
                يتم تحديث النسبة تلقائيًا بناءً على البيانات المرتبطة
              </p>
            </div>
          </div>
        </motion.div>

        {/* Path 1: Current Manual Strategy */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, type: "spring" }}
          className="flex-1 bg-slate-50 p-7 rounded-3xl border border-slate-200 opacity-60 grayscale-[30%] hover:grayscale-0 transition-all duration-300"
        >
          <div className="flex items-start justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-slate-300 text-slate-500 flex items-center justify-center shadow-sm shrink-0">
                <XCircle className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-500 leading-tight">الاستراتيجية التقليدية</h3>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-5 pb-5 border-b border-slate-200">
             <span className="text-[11px] font-bold text-slate-500 bg-white border border-slate-200 px-3 py-1.5 rounded-lg flex items-center gap-1.5">
               <Target className="w-3.5 h-3.5 text-slate-400" /> 8 أهداف
             </span>
             <span className="text-[11px] font-bold text-slate-500 bg-white border border-slate-200 px-3 py-1.5 rounded-lg flex items-center gap-1.5">
               <Activity className="w-3.5 h-3.5 text-slate-400" /> 4 مبادرات
             </span>
             <span className="text-[11px] font-bold text-slate-500 bg-white border border-slate-200 px-3 py-1.5 rounded-lg flex items-center gap-1.5">
               <FileCheck className="w-3.5 h-3.5 text-slate-400" /> 2 مشاريع
             </span>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex items-end justify-between">
              <span className="text-sm font-bold text-slate-500">نسبة الإنجاز</span>
              <span className="text-2xl font-black text-slate-400">30%</span>
            </div>
            
            <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "30%" }}
                transition={{ delay: 1, duration: 1, ease: "easeOut" }}
                className="bg-slate-400 h-full rounded-full"
              />
            </div>

            <div className="flex flex-col gap-1.5 mt-1">
              <p className="text-[10px] font-bold text-slate-400 flex items-start gap-1.5">
                <BarChart3 className="w-3.5 h-3.5 shrink-0" />
                يتم حساب نسبة الإنجاز بناءً على تقدم الأهداف والمبادرات والمشاريع
              </p>
              <p className="text-[10px] font-bold text-amber-600 flex items-start gap-1.5 bg-amber-50 p-1.5 rounded-lg border border-amber-100">
                <XCircle className="w-3.5 h-3.5 shrink-0" />
                تحديث يدوي للبيانات يفتقر للسرعة والدقة
              </p>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Callouts — inside flow */}
      <div className="flex justify-center gap-4 w-full">
         {[
           "تحويل التحليل إلى قرارات", 
           "إنشاء استراتيجية قابلة للقياس", 
           "ربط التنفيذ بالبيانات"
         ].map((text, i) => (
           <motion.div 
             key={i}
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 1.2 + (i * 0.1) }}
             className="bg-white text-slate-700 px-5 py-2.5 rounded-full text-xs font-bold shadow-xl border border-slate-100 flex items-center gap-2"
           >
             <ArrowRightCircle className="w-4 h-4 text-[#00C48C]" />
             {text}
           </motion.div>
         ))}
      </div>

    </div>
  );
}
