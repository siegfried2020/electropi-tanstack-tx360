import React from "react";
import { ShieldCheck, BarChart3, FileText, Sparkles } from "lucide-react";
import { motion } from "motion/react";

const features = [
  { icon: ShieldCheck, title: "الامتثال", desc: "الامتثال لمتطلبات هيئة الحكومة الرقمية" },
  { icon: BarChart3, title: "التحليل", desc: "رؤى مدعومة بالبيانات" },
  { icon: FileText, title: "التقارير", desc: "إبداء تقييم منصتك" },
  { icon: Sparkles, title: "تحسين التجربة", desc: "ضمان تجربة العميل" },
];

export function WelcomeSlide() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-10 relative">
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.04] pointer-events-none">
         <div className="w-[600px] h-[600px] rounded-full border-[40px] border-[#00C48C]"></div>
      </div>
      
      <div className="relative z-10 w-full max-w-2xl grid grid-cols-2 gap-5">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 + 0.2, duration: 0.5 }}
              className="bg-white p-7 rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.05)] border border-slate-100 flex flex-col items-start gap-5 hover:shadow-[0_16px_40px_rgba(0,196,140,0.09)] hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#e6f9f3] to-[#ccf3e6] text-[#00C48C] flex items-center justify-center shadow-sm shrink-0">
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 mb-2">{feature.title}</h3>
                <p className="text-sm font-medium text-slate-500 leading-relaxed">{feature.desc}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
