import React from "react";
import { motion } from "motion/react";
import { FileText, FileBarChart, Link2, Download, CheckCircle2, ShieldCheck, FileType2, Plus, Paperclip, BarChart, FileJson, BrainCircuit, Zap } from "lucide-react";

export function ReportGenerationSlide() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative p-8">
      
      <div className="w-full max-w-5xl flex gap-10 items-center">
        
        {/* Left Side: Report Preview (PDF Style) */}
        <motion.div 
          initial={{ opacity: 0, x: -50, rotateY: -10 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ type: "spring", delay: 0.2 }}
          className="w-1/2 perspective-1000 relative"
        >
          <div className="absolute inset-0 bg-[#00C48C]/10 blur-3xl transform -translate-x-10 translate-y-10 rounded-full"></div>
          
          <div className="bg-white rounded-t-lg rounded-b-sm shadow-[0_20px_60px_rgba(0,0,0,0.1)] border border-slate-200 w-full h-[420px] relative overflow-hidden flex flex-col transform hover:-translate-y-2 transition-transform duration-500 z-10">
            {/* PDF Top Bar */}
            <div className="h-9 bg-slate-800 flex items-center justify-between px-4 shrink-0">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
              </div>
              <span className="text-[11px] font-bold text-slate-300">TX360_Compliance_Report.pdf</span>
              <Download className="w-3.5 h-3.5 text-slate-400" />
            </div>

            {/* Report Content */}
            <div className="p-6 flex flex-col gap-5 flex-1 overflow-hidden relative">
              {/* Header */}
              <div className="border-b-2 border-slate-900 pb-4 flex justify-between items-end">
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-[#00C48C] tracking-wider mb-1">TX360 PLATFORM</span>
                  <h3 className="text-xl font-black text-slate-900">تقرير الامتثال الشامل</h3>
                </div>
                <div className="text-[10px] font-bold text-slate-500 text-left">
                  الربع الأول 2024<br/>
                  تم الإصدار آلياً
                </div>
              </div>

              <div className="flex flex-col gap-4 relative z-10">
                {/* System Data */}
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 flex flex-col gap-3">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
                    <BarChart className="w-4 h-4 text-blue-500" />
                    البيانات من النظام
                  </div>
                  <div className="w-full h-10 bg-white rounded-lg border border-slate-100 flex items-end p-2 gap-2">
                    <div className="w-1/4 h-[40%] bg-blue-200 rounded-sm"></div>
                    <div className="w-1/4 h-[70%] bg-blue-300 rounded-sm"></div>
                    <div className="w-1/4 h-[50%] bg-blue-400 rounded-sm"></div>
                    <div className="w-1/4 h-[90%] bg-blue-500 rounded-sm"></div>
                  </div>
                </div>

                {/* Analysis Results */}
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 flex flex-col gap-3">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
                    <BrainCircuit className="w-4 h-4 text-purple-500" />
                    نتائج التحليل الذكي
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="w-full h-1.5 bg-slate-200 rounded-full"></div>
                    <div className="w-5/6 h-1.5 bg-slate-200 rounded-full"></div>
                    <div className="w-4/6 h-1.5 bg-slate-200 rounded-full"></div>
                  </div>
                </div>

                {/* Uploaded Files */}
                <div className="bg-[#E6F7F1] p-3.5 rounded-xl border border-[#00C48C]/30 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-bold text-emerald-800">
                    <Paperclip className="w-4 h-4 text-[#00C48C]" />
                    ملفات ومستندات مرفوعة
                  </div>
                  <span className="bg-[#00C48C] text-white text-[10px] font-bold px-2 py-0.5 rounded-md">3 مرفقات</span>
                </div>
              </div>

              {/* Verified Stamp */}
              <div className="absolute bottom-6 left-6 w-20 h-20 border-4 border-emerald-500/20 rounded-full flex items-center justify-center transform -rotate-12">
                <span className="text-emerald-500/40 font-black text-lg tracking-widest uppercase">VERIFIED</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Side: UI Controls & Context */}
        <div className="w-1/2 flex flex-col justify-center gap-7">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col gap-3"
          >
            <div className="flex items-center gap-3 mb-1">
              <div className="w-11 h-11 rounded-2xl bg-[#E6F7F1] text-[#00C48C] flex items-center justify-center shadow-sm shrink-0">
                <FileBarChart className="w-5 h-5" />
              </div>
              <h2 className="font-bold text-slate-800">تكوين التقرير</h2>
            </div>
            <p className="text-sm font-medium text-slate-500 leading-relaxed">
              يدمج TX360 البيانات الحية مع مستنداتك الخارجية لإنشاء تقارير امتثال متكاملة قابلة للمشاركة.
            </p>
          </motion.div>

          {/* Upload Element */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white p-5 rounded-2xl border-2 border-dashed border-slate-300 flex flex-col items-center justify-center text-center gap-4 hover:border-[#00C48C] hover:bg-[#F0F2F5]/50 transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center text-red-500 group-hover:scale-110 transition-transform"><FileType2 className="w-5 h-5"/></div>
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform delay-75"><FileText className="w-5 h-5"/></div>
              <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-500 group-hover:scale-110 transition-transform delay-150"><FileJson className="w-5 h-5"/></div>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-bold text-slate-700 text-sm flex items-center justify-center gap-2">
                <Plus className="w-4 h-4" /> إرفاق مستندات
              </span>
              <span className="text-xs font-medium text-slate-400">PDF, DOCX, Images (Max 10MB)</span>
            </div>
          </motion.div>

          {/* Data Source Label */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-slate-50 p-4 rounded-2xl border border-slate-200"
          >
            <span className="text-xs font-bold text-slate-500 mb-3 block">يعتمد التقرير على:</span>
            <ul className="flex flex-col gap-2.5">
              <li className="flex items-center gap-3 text-sm font-bold text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-[#00C48C] shrink-0" />
                البيانات من التكاملات (Dashboards)
              </li>
              <li className="flex items-center gap-3 text-sm font-bold text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-[#00C48C] shrink-0" />
                نتائج التحليل والذكاء الاصطناعي
              </li>
              <li className="flex items-center gap-3 text-sm font-bold text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-[#00C48C] shrink-0" />
                الملفات والمستندات المرفوعة
              </li>
            </ul>
          </motion.div>

        </div>

      </div>

    </div>
  );
}