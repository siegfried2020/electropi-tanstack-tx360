import React from "react";
import { motion } from "motion/react";
import { Database, Link2, BarChart2, Share2, ClipboardList, Target, LineChart, MessageSquare, Network, Box } from "lucide-react";
import logoImage from "../../imports/Layer.png";

export function ToolsIntegrationSlide() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative p-8 gap-6">
      
      {/* Top Badges */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex gap-4 z-30"
      >
        <span className="bg-[#E6F7F1] text-[#00C48C] px-5 py-2 rounded-full font-bold text-sm shadow-sm border border-[#00C48C]/20 flex items-center gap-2">
          <Database className="w-4 h-4" />
          قناة بيانات موحدة (Omni-channel)
        </span>
        <span className="bg-white text-slate-600 px-5 py-2 rounded-full font-bold text-sm shadow-sm border border-slate-200 flex items-center gap-2">
          <Link2 className="w-4 h-4 text-blue-500" />
          تكامل مع أدوات متعددة
        </span>
      </motion.div>

      {/* Main Hub Visualization */}
      <div className="relative w-full max-w-4xl h-[360px] flex items-center justify-center">
        
        {/* Center: TX360 Hub */}
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.4 }}
          className="w-32 h-32 bg-[#00C48C] rounded-3xl shadow-[0_0_50px_rgba(0,196,140,0.3)] z-20 flex items-center justify-center text-white relative border-4 border-white overflow-hidden"
        >
          <div className="absolute inset-0 animate-[shimmer_2s_infinite]" style={{ backgroundImage: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)', transform: 'skewX(-20deg)' }}></div>
          <img src={logoImage} alt="TX360" className="relative z-10 object-contain drop-shadow-lg" style={{ filter: 'brightness(0) invert(1)', width: '80%', height: '80%' }} />
        </motion.div>

        {/* Connecting Lines SVG */}
        <svg className="absolute inset-0 w-full h-full z-0 pointer-events-none" viewBox="0 0 800 360">
          <motion.path 
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.6 }}
            d="M 200,90 Q 400,90 400,180" fill="none" stroke="#E2E8F0" strokeWidth="3" strokeDasharray="6 6" />
          <motion.path 
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.7 }}
            d="M 200,270 Q 400,270 400,180" fill="none" stroke="#E2E8F0" strokeWidth="3" strokeDasharray="6 6" />
          <motion.path 
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.8 }}
            d="M 600,90 Q 400,90 400,180" fill="none" stroke="#E2E8F0" strokeWidth="3" strokeDasharray="6 6" />
          <motion.path 
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.9 }}
            d="M 600,270 Q 400,270 400,180" fill="none" stroke="#E2E8F0" strokeWidth="3" strokeDasharray="6 6" />
          
          {/* Animated data particles */}
          <circle r="4" fill="#00C48C">
            <animateMotion dur="2s" repeatCount="indefinite" path="M 200,90 Q 400,90 400,180" />
          </circle>
          <circle r="4" fill="#00C48C">
            <animateMotion dur="2.5s" repeatCount="indefinite" path="M 200,270 Q 400,270 400,180" />
          </circle>
          <circle r="4" fill="#00C48C">
            <animateMotion dur="2.2s" repeatCount="indefinite" path="M 600,90 Q 400,90 400,180" />
          </circle>
          <circle r="4" fill="#00C48C">
            <animateMotion dur="1.8s" repeatCount="indefinite" path="M 600,270 Q 400,270 400,180" />
          </circle>
        </svg>

        {/* Left Side: External Tools */}
        <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between py-8 w-48 z-10">
          <div className="absolute -left-5 -top-5 text-xs font-bold text-slate-400 bg-slate-50 px-3 py-1 rounded-lg border border-slate-200">
            أدوات خارجية
          </div>
          
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-3">
            <div className="w-9 h-9 bg-orange-50 rounded-xl flex items-center justify-center text-orange-500 shrink-0"><BarChart2 className="w-4 h-4"/></div>
            <div className="flex flex-col"><span className="text-sm font-bold text-slate-700">Google Analytics</span><span className="text-[10px] text-slate-400">تحليل السلوك</span></div>
          </motion.div>
          
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7 }} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center text-blue-500 shrink-0"><Share2 className="w-4 h-4"/></div>
            <div className="flex flex-col"><span className="text-sm font-bold text-slate-700">أنظمة CRM</span><span className="text-[10px] text-slate-400">بيانات العملاء</span></div>
          </motion.div>
          
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 }} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-3">
            <div className="w-9 h-9 bg-purple-50 rounded-xl flex items-center justify-center text-purple-500 shrink-0"><LineChart className="w-4 h-4"/></div>
            <div className="flex flex-col"><span className="text-sm font-bold text-slate-700">أدوات المراقبة</span><span className="text-[10px] text-slate-400">أداء المنصات</span></div>
          </motion.div>
        </div>

        {/* Right Side: Internal CX Toolkits */}
        <div className="absolute right-0 top-0 bottom-0 flex flex-col justify-between py-8 w-48 z-10">
           <div className="absolute -right-5 -top-5 text-xs font-bold text-[#00C48C] bg-[#E6F7F1] px-3 py-1 rounded-lg border border-[#00C48C]/20">
            أدوات تجربة المستفيد
          </div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }} className="bg-white p-4 rounded-2xl shadow-sm border border-[#00C48C]/30 flex items-center gap-3 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#00C48C]"></div>
            <div className="w-9 h-9 bg-[#e6f9f3] rounded-xl flex items-center justify-center text-[#00C48C] shrink-0"><Target className="w-4 h-4"/></div>
            <span className="text-sm font-bold text-slate-700">رحلات العميل</span>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7 }} className="bg-white p-4 rounded-2xl shadow-sm border border-[#00C48C]/30 flex items-center gap-3 relative overflow-hidden">
             <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#00C48C]"></div>
            <div className="w-9 h-9 bg-[#e6f9f3] rounded-xl flex items-center justify-center text-[#00C48C] shrink-0"><MessageSquare className="w-4 h-4"/></div>
            <span className="text-sm font-bold text-slate-700">استبيانات ذكية</span>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 }} className="bg-white p-4 rounded-2xl shadow-sm border border-[#00C48C]/30 flex items-center gap-3 relative overflow-hidden">
             <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#00C48C]"></div>
            <div className="w-9 h-9 bg-[#e6f9f3] rounded-xl flex items-center justify-center text-[#00C48C] shrink-0"><ClipboardList className="w-4 h-4"/></div>
            <span className="text-sm font-bold text-slate-700">تقييم المستخدم</span>
          </motion.div>
        </div>

      </div>

    </div>
  );
}