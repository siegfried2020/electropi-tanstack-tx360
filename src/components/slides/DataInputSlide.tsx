import React, { useState } from "react";
import { Link, Plus, X, ArrowLeft, Map, ShieldCheck, ChevronLeft, Users } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const defaultUrls = [
  "www.my-ministry.gov.sa",
  "portal.my-ministry.gov.sa/services",
];

export function DataInputSlide() {
  const [urls, setUrls] = useState<string[]>(defaultUrls);
  const [inputVal, setInputVal] = useState("");

  const addUrl = () => {
    const trimmed = inputVal.trim();
    if (trimmed && !urls.includes(trimmed)) {
      setUrls((prev) => [...prev, trimmed]);
      setInputVal("");
    }
  };

  const removeUrl = (idx: number) => {
    setUrls((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") addUrl();
  };

  return (
    <div className="w-full h-full flex items-center justify-center px-10">
      <div className="w-full max-w-3xl flex flex-col gap-5">

        {/* URL Input Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-white rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.05)] border border-slate-100 p-6 flex flex-col gap-5"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#e6f9f3] flex items-center justify-center shrink-0">
              <Link className="w-4 h-4 text-[#00C48C]" />
            </div>
            <div className="flex-1">
              <p className="font-bold text-slate-800">روابط المنصات الرقمية</p>
              <p className="text-xs text-slate-400 font-medium">يمكنك إضافة أكثر من رابط لتغطية جميع خدماتك</p>
            </div>
            <button className="shrink-0 border-2 border-[#00C48C] text-[#00C48C] hover:bg-[#00C48C] hover:text-white transition-all duration-200 rounded-xl px-4 py-2 font-bold text-sm flex items-center gap-2 group">
              <span>منصاتي</span>
              <div className="w-5 h-5 rounded-full bg-[#00C48C]/10 group-hover:bg-white/20 flex items-center justify-center transition-colors">
                <Plus className="w-3 h-3" />
              </div>
            </button>
          </div>

          {/* URL List */}
          <div className="flex flex-col gap-2">
            <AnimatePresence>
              {urls.map((url, idx) => (
                <motion.div
                  key={url}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center gap-3 bg-[#F0F2F5] rounded-xl px-4 py-3 group"
                >
                  <div className="w-2 h-2 rounded-full bg-[#00C48C] shrink-0" />
                  <span className="flex-1 font-mono text-sm text-slate-600 text-left" dir="ltr">{url}</span>
                  <button
                    onClick={() => removeUrl(idx)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity w-6 h-6 rounded-lg bg-slate-200 hover:bg-red-100 flex items-center justify-center"
                  >
                    <X className="w-3 h-3 text-slate-500 hover:text-red-500" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Add URL Input */}
          <div className="flex gap-3">
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="أضف رابطًا جديدًا... www.example.gov.sa"
              className="flex-1 bg-[#F0F2F5] border-2 border-transparent focus:border-[#00C48C] focus:bg-white focus:ring-2 focus:ring-[#00C48C]/15 rounded-xl py-3 px-4 text-sm font-mono text-slate-700 transition-all outline-none placeholder:text-slate-400 placeholder:font-sans"
              dir="ltr"
            />
            <button
              onClick={addUrl}
              className="shrink-0 w-11 h-11 rounded-xl bg-[#00C48C] hover:bg-[#00a877] text-white flex items-center justify-center shadow-md shadow-[#00C48C]/20 transition-all hover:-translate-y-0.5 active:translate-y-0"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

        {/* Arrow connector */}
        <motion.div
          initial={{ opacity: 0, scaleY: 0 }}
          animate={{ opacity: 1, scaleY: 1 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col items-center gap-1 py-0.5"
        >
          <div className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">نتائج التحليل الذكي</div>
          <div className="flex items-center gap-1 text-[#00C48C]">
            <div className="w-28 h-px bg-gradient-to-l from-[#00C48C] to-transparent" />
            <ChevronLeft className="w-4 h-4 rotate-90" />
            <div className="w-28 h-px bg-gradient-to-r from-[#00C48C] to-transparent" />
          </div>
          <div className="text-[10px] text-slate-400 mb-1">تم توليد هذه النتائج تلقائيًا من البيانات</div>
        </motion.div>

        {/* Results */}
        <div className="grid grid-cols-3 gap-4">

          {/* Customer Journey */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-3xl border border-slate-100 shadow-[0_4px_24px_rgba(0,196,140,0.06)] p-5 flex flex-col gap-4"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#e6f9f3] to-[#ccf3e6] flex items-center justify-center shrink-0">
                <Map className="w-4 h-4 text-[#00C48C]" />
              </div>
              <div>
                <p className="font-bold text-slate-800 text-sm">رحلة العميل وتحليل المستخدم</p>
                <p className="text-[11px] text-slate-400">تُكتشف تلقائيًا من الروابط</p>
                <p className="text-[11px] text-slate-400 mt-0.5">يشمل أيضًا شخصيات المستخدمين</p>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              {["اكتشاف الخدمة", "البحث والتصفح", "تقديم الطلب", "المتابعة والإنجاز"].map((step, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-[#e6f9f3] border-2 border-[#00C48C]/30 flex items-center justify-center shrink-0">
                    <span className="text-[10px] font-black text-[#00C48C]">{i + 1}</span>
                  </div>
                  <div className="flex-1 h-7 bg-[#F0F2F5] rounded-lg px-3 flex items-center">
                    <span className="text-xs font-medium text-slate-600">{step}</span>
                  </div>
                  {i < 3 && <ArrowLeft className="w-3 h-3 text-slate-300 rotate-180 shrink-0" />}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Platform Code Evaluation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 }}
            className="bg-white rounded-3xl border border-slate-100 shadow-[0_4px_24px_rgba(0,196,140,0.06)] p-5 flex flex-col gap-4"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#e6f9f3] to-[#ccf3e6] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4 text-[#00C48C]" />
              </div>
              <div>
                <p className="font-bold text-slate-800 text-sm">تقييم كود المنصات</p>
                <p className="text-[11px] text-slate-400">مقارنة بمعايير الحكومة الرقمية</p>
                <p className="text-[11px] text-slate-400 mt-0.5">بناءً على تحليل الرحلات وسلوك المستخدم</p>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              {[
                { label: "تجربة المستخدم", pct: 78 },
                { label: "سرعة الأداء",    pct: 91 },
                { label: "إمكانية الوصول", pct: 63 },
                { label: "الأمان والخصوصية", pct: 85 },
              ].map((item, i) => (
                <div key={i} className="flex flex-col gap-1">
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] font-medium text-slate-600">{item.label}</span>
                    <span className="text-[11px] font-bold text-[#00C48C]">{item.pct}%</span>
                  </div>
                  <div className="h-1.5 bg-[#F0F2F5] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${item.pct}%` }}
                      transition={{ delay: 0.8 + i * 0.1, duration: 0.6, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-to-l from-[#00C48C] to-[#00a877]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* User Personas */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-white rounded-3xl border border-slate-100 shadow-[0_4px_24px_rgba(0,196,140,0.06)] p-5 flex flex-col gap-4 relative"
          >
            {/* AI Badge */}
            <div className="absolute top-4 left-4 bg-[#E6F7F1] text-[#00C48C] text-[9px] font-bold px-2 py-1 rounded-md">
              مدعوم بالذكاء الاصطناعي
            </div>

            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#e6f9f3] to-[#ccf3e6] flex items-center justify-center shrink-0">
                <Users className="w-4 h-4 text-[#00C48C]" />
              </div>
              <div className="pr-1">
                <p className="font-bold text-slate-800 text-sm">شخصيات المستخدمين</p>
                <p className="text-[11px] text-slate-400">يتم توليدها تلقائيًا باستخدام الذكاء الاصطناعي</p>
              </div>
            </div>

            <div className="flex flex-col gap-3 flex-1 justify-center">
              {/* Persona 1 */}
              <div className="bg-[#F0F2F5] rounded-xl p-3 flex flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-[#00C48C]/10 flex items-center justify-center">
                    <span className="text-[10px] font-bold text-[#00C48C]">١</span>
                  </div>
                  <span className="text-xs font-bold text-slate-700">المستخدم السريع</span>
                </div>
                <ul className="text-[10px] text-slate-500 list-disc list-inside space-y-0.5 pr-1">
                  <li>يفضل إنجاز الخدمة بسرعة</li>
                  <li>يتجنب الخطوات الطويلة</li>
                </ul>
              </div>

              {/* Persona 2 */}
              <div className="bg-[#F0F2F5] rounded-xl p-3 flex flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-[#00C48C]/10 flex items-center justify-center">
                    <span className="text-[10px] font-bold text-[#00C48C]">٢</span>
                  </div>
                  <span className="text-xs font-bold text-slate-700">المستخدم الباحث</span>
                </div>
                <ul className="text-[10px] text-slate-500 list-disc list-inside space-y-0.5 pr-1">
                  <li>يحتاج معلومات واضحة</li>
                  <li>يقارن قبل اتخاذ القرار</li>
                </ul>
              </div>
            </div>
            
            <div className="mt-auto pt-2 border-t border-slate-100">
               <p className="text-[9px] text-slate-400 text-center">تم إنشاؤها بناءً على تحليل سلوك المستخدم والبيانات</p>
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
}