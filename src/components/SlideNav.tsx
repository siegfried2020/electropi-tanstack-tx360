import React from "react";
import { ArrowLeft, ChevronRight, Home } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import logoImg from "../imports/Layer.png";

const SLIDE_CONTENT = [
  {
    title: "مرحباً بك في TX360",
    subtitle: "منصة تقود الجهات الحكومية في اتجاه الامتثال لمؤشرات نضج التحول الرقمي وكود المنصات، وتسهّل إصدار التقارير بالربط بين الأدوات والبيانات وتحليلها بالذكاء الاصطناعي — لضمان تحسين تجربة العميل",
    cta: "ابدأ الجولة التعريفية",
  },
  {
    title: "حلّل منصاتك بالذكاء الاصطناعي",
    subtitle: "أدخل رابط منصتك ليقوم النظام بتحليل تجربة المستخدم وتوليد رحلات العميل، شخصيات المستخدمين، وتقييم كود المنصات تلقائيًا",
    cta: "ابدأ التحليل",
  },
  {
    title: "يقوم النظام بتحليل بياناتك",
    subtitle: "تعمل وكلاء الذكاء الاصطناعي على تحليل السلوك والأداء",
    cta: "متابعة",
  },
  {
    title: "اكتشف رحلات العميل تلقائيًا",
    subtitle: "تم إنشاء الرحلات بناءً على البيانات الفعلية",
    cta: "الخطوة التالية",
  },
  {
    title: "تعرف على شخصيات المستخدمين",
    subtitle: "تم إنشاء الشخصيات بناءً على سلوك المستخدمين",
    cta: "متابعة",
  },
  {
    title: "قيّم الامتثال لكود المنصات",
    subtitle: "يتم تقييم المنصة بناءً على تجربة المستخدم والبيانات",
    cta: "متابعة",
  },
  {
    title: "الهيكل التنظيمي",
    subtitle: "أنشئ هيكل الجهة لتمثيل إدارة تجربة المستفيد وربط المسؤوليات الاستراتيجية",
    cta: "متابعة",
  },
  {
    title: "إدارة المستخدمين",
    subtitle: "أضف المستخدمين واربطهم بالهيكل التنظيمي والمسؤوليات",
    cta: "متابعة",
  },
  {
    title: "ابنِ استراتيجية مدعومة بالبيانات",
    subtitle: "أنشئ استراتيجية وتابع تنفيذها وقياس نسبة الإنجاز",
    cta: "ابدأ بناء الاستراتيجية",
  },
  {
    title: "اربط أدواتك وأنشئ قناة بيانات موحدة",
    subtitle: "اجمع بياناتك من جميع المصادر في منصة واحدة لدعم التحليل واتخاذ القرار",
    cta: "إدارة التكاملات",
  },
  {
    title: "لوحات 360 لمتابعة الأداء والامتثال",
    subtitle: "راقب مؤشرات الأداء والتحول الرقمي وتجربة المستفيد في مكان واحد",
    cta: "رض اللوحات",
  },
  {
    title: "أنشئ تقارير متكاملة بسهولة",
    subtitle: "قم بإنشاء تقارير تدعم الامتثال باستخدام البيانات والملفات",
    cta: "إنشاء تقرير",
  }
];

const TRANSITION_MESSAGES: Record<number, string> = {
  3: "بناءً على هذه الرحلات...",
  4: "ومن خلال فهم المستخدمين...",
  5: "وبناءً على هذا التقييم...",
  6: "ومن خلال هذا الهيكل...",
  7: "وبتوزيع المسؤوليات...",
  8: "لضمان تنفيذ هذه الاستراتيجية...",
  9: "ولتفعيل ذلك بالبيانات...",
  10: "ومن خلال هذه البيانات...",
  11: "TX360 يوفر قناة بيانات موحدة، لوحات تحليل شاملة، وتقارير تدعم الامتثال واتخاذ القرار"
};

interface SlideNavProps {
  currentIndex: number;
  totalSlides: number;
  onNext: () => void;
  onPrev: () => void;
  onGoToHome: () => void;
}

export function SlideNav({ currentIndex, totalSlides, onNext, onPrev, onGoToHome }: SlideNavProps) {
  const content = SLIDE_CONTENT[currentIndex];
  const transitionMessage = TRANSITION_MESSAGES[currentIndex];

  return (
    <div className="flex flex-col h-full justify-between w-full max-w-md mx-auto relative z-10">
      {/* Back Arrow */}
      <button
        onClick={onPrev}
        disabled={currentIndex === 0}
        className={`flex items-center gap-2 self-start rounded-full border border-slate-200 bg-white px-3 py-1.5 text-slate-500 hover:bg-slate-50 hover:border-slate-300 transition-all mb-3 ${
          currentIndex === 0 ? "opacity-30 pointer-events-none" : "opacity-100"
        }`}
        aria-label="السابق"
      >
        <ChevronRight className="w-4 h-4" />
        <span className="text-xs font-bold">{currentIndex + 1}</span>
        <span className="text-xs text-slate-300">/</span>
        <span className="text-xs font-bold text-slate-400">{totalSlides}</span>
      </button>

      {/* Brand / Logo Area */}
      <div className="flex items-center justify-between">
        <div className="bg-slate-800 rounded-2xl px-4 py-2.5 shadow-lg flex items-center">
          <img src={logoImg} alt="TX360" className="h-9 w-auto" />
        </div>
      </div>

      {/* Dynamic Titles */}
      <div className="flex flex-col gap-6 relative h-[240px] justify-center mt-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="flex flex-col gap-4 absolute inset-0 justify-center"
          >
            <h1 className="text-[2.2rem] font-bold text-slate-900 leading-[1.25]">
              {content.title}
            </h1>
            <p className="text-base text-slate-500 leading-relaxed font-medium max-w-[95%]">
              {content.subtitle}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Controls */}
      <div className="flex flex-col gap-3 mt-auto mb-10">
        {/* CTA Button */}
        <button
          onClick={onNext}
          className="w-full bg-[#00C48C] hover:bg-[#00a877] text-white px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-3 transition-all shadow-lg shadow-[#00C48C]/25 hover:shadow-xl hover:shadow-[#00C48C]/35 group hover:-translate-y-0.5 active:translate-y-0"
        >
          <span>{content.cta}</span>
        </button>

        {/* Secondary: Home button */}
        <button
          onClick={onGoToHome}
          className="w-full px-4 py-3 rounded-xl text-slate-500 transition-all flex items-center justify-center gap-2 hover:bg-slate-100 hover:text-slate-700 active:translate-y-0 font-bold text-sm group border border-slate-200 bg-white"
        >
          <Home className="w-4 h-4 transition-transform group-hover:scale-110 shrink-0" />
          <span>الانتقال إلى الرئيسية</span>
        </button>

        {/* Progress Dots */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 mt-1" dir="ltr">
          {Array.from({ length: totalSlides }).map((_, i) => (
            <div
              key={i}
              className={`h-2 rounded-full transition-all duration-500 ease-out ${
                i === currentIndex
                  ? "w-8 bg-[#00C48C]"
                  : i < currentIndex
                  ? "w-2 bg-[#00C48C] opacity-40"
                  : "w-2 bg-slate-200"
              }`}
            />
          ))}
        </div>
        
      </div>
    </div>
  );
}