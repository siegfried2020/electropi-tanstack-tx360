import React, { useState } from "react";
import { WelcomeSlide } from "./slides/WelcomeSlide";
import { DataInputSlide } from "./slides/DataInputSlide";
import { AnalysisSlide } from "./slides/AnalysisSlide";
import { JourneySlide } from "./slides/JourneySlide";
import { PersonaSlide } from "./slides/PersonaSlide";
import { NDSEvaluationSlide } from "./slides/NDSEvaluationSlide";
import { OrgStructureSlide } from "./slides/OrgStructureSlide";
import { UserManagementSlide } from "./slides/UserManagementSlide";
import { StrategySlide } from "./slides/StrategySlide";
import { ToolsIntegrationSlide } from "./slides/ToolsIntegrationSlide";
import { DashboardsSlide } from "./slides/DashboardsSlide";
import { ReportGenerationSlide } from "./slides/ReportGenerationSlide";
import { SlideNav } from "./SlideNav";
import { AnimatePresence, motion } from "motion/react";
import { Home } from "lucide-react";

const SLIDES = [
  { id: "welcome", Component: WelcomeSlide, name: "الترحيب" },
  { id: "data-input", Component: DataInputSlide, name: "البيانات الأساسية" },
  { id: "analysis", Component: AnalysisSlide, name: "التحليل الذكي" },
  { id: "journey", Component: JourneySlide, name: "رحلات العميل" },
  { id: "personas", Component: PersonaSlide, name: "شخصيا المستخدمين" },
  { id: "nds-eval", Component: NDSEvaluationSlide, name: "التقييم" },
  { id: "org-structure", Component: OrgStructureSlide, name: "الهيكل التنظيمي" },
  { id: "user-management", Component: UserManagementSlide, name: "إدارة المستخدمين" },
  { id: "strategy", Component: StrategySlide, name: "الاستراتيجية" },
  { id: "tools-integration", Component: ToolsIntegrationSlide, name: "التكامل مع الأنظمة" },
  { id: "dashboards", Component: DashboardsSlide, name: "لوحات التحكم" },
  { id: "reports", Component: ReportGenerationSlide, name: "التقارير" },
];

interface OnboardingFlowProps {
  currentIndex: number;
  onNext: (newIndex: number) => void;
  onPrev: (newIndex: number) => void;
  onGoToHome: () => void;
}

export function OnboardingFlow({ currentIndex, onNext, onPrev, onGoToHome }: OnboardingFlowProps) {
  const [direction, setDirection] = useState(1);

  const nextSlide = () => {
    if (currentIndex < SLIDES.length - 1) {
      setDirection(1);
      onNext(currentIndex + 1);
    } else {
      onNext(SLIDES.length); // Mark as fully completed
      onGoToHome();
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setDirection(-1);
      onPrev(currentIndex - 1);
    }
  };

  const CurrentSlideComponent = SLIDES[Math.min(currentIndex, SLIDES.length - 1)].Component;

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 800 : -800,
      opacity: 0,
      scale: 0.95
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -800 : 800,
      opacity: 0,
      scale: 0.95
    }),
  };

  return (
    <div className="flex h-screen w-full flex-row-reverse overflow-hidden bg-white relative">
      
      {/* Left Column: Navigation & Titles (1/3 Width) */}
      <div className="w-1/3 h-full bg-[#F0F2F5] p-10 flex flex-col justify-center shrink-0 z-10 border-r border-slate-200/70 shadow-[8px_0_24px_rgba(0,0,0,0.03)]">
        <SlideNav 
          currentIndex={Math.min(currentIndex, SLIDES.length - 1)} 
          totalSlides={SLIDES.length} 
          onNext={nextSlide} 
          onPrev={prevSlide}
          onGoToHome={onGoToHome}
        />
      </div>

      {/* Right Column: Main Content (2/3 Width) */}
      <div className="w-2/3 h-full relative bg-white overflow-hidden flex items-center justify-center">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", stiffness: 280, damping: 28 }}
            className="w-full h-full flex flex-col items-center justify-center z-10"
          >
            <CurrentSlideComponent onNext={nextSlide} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}