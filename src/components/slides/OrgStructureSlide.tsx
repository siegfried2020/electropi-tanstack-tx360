import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ShieldCheck, Target, Pin, Rocket, BarChart2, 
  User, Plus, X, Link as LinkIcon, Edit3, Network 
} from "lucide-react";

type OrgNode = {
  id: string;
  title: string;
  isCX: boolean;
  description: string;
  responsibility: string;
  stats: { strategies: number; goals: number; initiatives: number; projects: number };
  owner: string;
  linkedStrategy: string;
  children?: OrgNode[];
};

const ORG_DATA: OrgNode = {
  id: "1",
  title: "إدارة تجربة المستفيد",
  isCX: true,
  description: "مسؤول عن تحسين تجربة المستفيد ومتابعة الامتثال لكود المنصات",
  responsibility: "تجربة المستفيد",
  stats: { strategies: 3, goals: 5, initiatives: 2, projects: 4 },
  owner: "أحمد عبدالله",
  linkedStrategy: "استراتيجية التحول الرقمي",
  children: [
    {
      id: "2",
      title: "قسم العمليات والدعم",
      isCX: false,
      description: "ضمان سلاسة العمليات وحل مشكلات المستفيدين اليومية",
      responsibility: "العمليات",
      stats: { strategies: 1, goals: 3, initiatives: 4, projects: 2 },
      owner: "سارة محمد",
      linkedStrategy: "استراتيجية التشغيل المتميز",
    },
    {
      id: "3",
      title: "قسم التحليل والاستراتيجية",
      isCX: false,
      description: "تحليل بيانات رحلات العميل وتقديم رؤى للتطوير",
      responsibility: "الاستراتيجية",
      stats: { strategies: 2, goals: 4, initiatives: 1, projects: 3 },
      owner: "خالد فهد",
      linkedStrategy: "استراتيجية الذكاء الاصطناعي",
    }
  ]
};

export function OrgStructureSlide() {
  const [selectedNode, setSelectedNode] = useState<OrgNode | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSelectedNode(ORG_DATA);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const NodeCard = ({ node }: { node: OrgNode }) => (
    <div
      onClick={() => setSelectedNode(node)}
      className={`w-[300px] rounded-2xl p-4 text-right cursor-pointer group relative border-2 transition-all bg-white hover:-translate-y-1 shadow-sm hover:shadow-xl ${
        node.isCX ? 'bg-[#E6F7F1] border-[#00C48C] shadow-[0_8px_30px_rgb(0,196,140,0.12)]' : 'border-slate-200 hover:border-[#00C48C]'
      }`}
    >
      {/* Hover tooltip */}
      <div className="absolute -top-12 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-800 text-white text-xs font-medium px-4 py-2 rounded-xl whitespace-nowrap pointer-events-none z-20 shadow-lg">
        مرتبط بـ: {node.linkedStrategy}
        <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 border-[6px] border-transparent border-t-slate-800" />
      </div>

      <div className="flex justify-between items-start mb-3 gap-2">
        <h4 className="font-bold text-sm text-slate-800 leading-snug">{node.title}</h4>
        {node.isCX && (
           <span className="text-[10px] font-bold text-[#00a877] bg-[#00C48C]/15 px-2 py-1 rounded shrink-0">
             عنصر أساسي للامتثال
           </span>
        )}
      </div>

      <p className="text-[#5B6B7C] text-xs leading-relaxed mb-4">
        {node.description}
      </p>

      <div className="flex items-center gap-1.5 mb-3">
        <span className="text-[10px] font-bold text-slate-400">مسؤول عن:</span>
        <span className="text-[10px] font-bold text-slate-700 bg-slate-100 px-2 py-1 rounded">
          {node.responsibility}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
         <span className="flex items-center gap-1 text-[10px] font-semibold bg-slate-50 border border-slate-100 px-2 py-1 rounded text-slate-600"><Target className="w-3 h-3 text-red-400"/> {node.stats.strategies} استراتيجيات</span>
         <span className="flex items-center gap-1 text-[10px] font-semibold bg-slate-50 border border-slate-100 px-2 py-1 rounded text-slate-600"><Pin className="w-3 h-3 text-amber-400"/> {node.stats.goals} أهداف</span>
         <span className="flex items-center gap-1 text-[10px] font-semibold bg-slate-50 border border-slate-100 px-2 py-1 rounded text-slate-600"><Rocket className="w-3 h-3 text-blue-400"/> {node.stats.initiatives} مبادرات</span>
         <span className="flex items-center gap-1 text-[10px] font-semibold bg-slate-50 border border-slate-100 px-2 py-1 rounded text-slate-600"><BarChart2 className="w-3 h-3 text-[#00C48C]"/> {node.stats.projects} مشاريع</span>
      </div>

      <div className="flex items-center gap-2 pt-3 border-t border-slate-100 text-xs font-bold text-slate-500">
         <User className="w-3.5 h-3.5 text-slate-400" />
         المسؤول: <span className="text-slate-700">{node.owner}</span>
      </div>
    </div>
  );

  return (
    <div className="w-full h-full relative overflow-hidden flex items-center justify-center bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]">
      
      {/* Compliance Label (Top Left) */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="absolute top-6 left-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 z-10 w-48"
      >
        <div className="text-xs font-bold text-slate-800 mb-3 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#00C48C]" />
          يدعم الامتثال لـ:
        </div>
        <ul className="text-xs font-medium text-slate-500 flex flex-col gap-2">
          <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#00C48C]"/> تجربة المستفيد</li>
          <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#00C48C]"/> التحول الرقمي</li>
          <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#00C48C]"/> كود المنصات</li>
        </ul>
      </motion.div>

      {/* Main Tree (Moves right if panel is open) */}
      <motion.div 
        animate={{ x: selectedNode ? 140 : 0 }} // Shift to right (positive X in RTL space)
        transition={{ type: "spring", bounce: 0, duration: 0.4 }}
        className="flex flex-col items-center pt-8"
      >
        {/* Parent Node */}
        <NodeCard node={ORG_DATA} />

        {/* Down Line */}
        <div className="w-px h-8 bg-slate-300" />

        {/* TX360 Logo centered on connector */}
        <div className="w-[332px] h-px bg-slate-300 relative flex items-center justify-center">
           <div className="absolute left-0 top-0 w-px h-8 bg-slate-300" />
           <div className="absolute right-0 top-0 w-px h-8 bg-slate-300" />
           {/* Logo badge */}
           <motion.div
             initial={{ opacity: 0, scale: 0.7 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
             className="absolute -top-5 flex items-center gap-1 bg-white border-2 border-[#00C48C] px-3 py-1.5 rounded-xl shadow-lg shadow-[#00C48C]/15 z-10"
           >
             <span className="text-slate-800 font-black text-sm tracking-tight">TX</span>
             <span className="text-[#00C48C] font-black text-sm tracking-tight">360</span>
           </motion.div>
        </div>

        {/* Children row */}
        <div className="flex gap-8 pt-8">
           {ORG_DATA.children?.map((child) => (
             <NodeCard key={child.id} node={child} />
           ))}
        </div>
      </motion.div>

      {/* Side Panel Overlay */}
      <AnimatePresence>
        {selectedNode && (
          <motion.div
            initial={{ x: 400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 400, opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="absolute top-0 left-0 h-full w-80 bg-white shadow-[20px_0_60px_rgba(0,0,0,0.05)] border-r border-slate-200 z-50 p-6 overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-bold text-lg text-slate-800 line-clamp-1">{selectedNode.title}</h3>
              <button 
                onClick={() => setSelectedNode(null)}
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-200 transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col gap-6">
              {/* Description */}
              <div>
                <div className="text-xs font-bold text-slate-400 mb-2">الوصف</div>
                <p className="text-sm font-medium text-slate-600 bg-slate-50 p-4 rounded-xl border border-slate-100 leading-relaxed">
                  {selectedNode.description}
                </p>
              </div>

              {/* Linked strategy */}
              <div>
                 <div className="text-xs font-bold text-slate-400 mb-2">الارتباط الاستراتيجي</div>
                 <div className="flex items-center gap-3 text-sm font-bold text-[#00C48C] bg-[#e6f9f3] p-4 rounded-xl border border-[#00C48C]/20">
                   <LinkIcon className="w-4 h-4 shrink-0" />
                   {selectedNode.linkedStrategy}
                 </div>
              </div>

              {/* Quick Actions Update */}
              <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-6">
                 <div className="text-xs font-bold text-slate-400 mb-2">إجراءات سريعة</div>
                 <button className="flex items-center gap-3 text-sm font-bold text-slate-600 bg-white border border-slate-200 hover:border-[#00C48C] hover:text-[#00C48C] hover:bg-[#F0F2F5]/50 p-3.5 rounded-xl transition-all group">
                    <LinkIcon className="w-4 h-4 text-slate-400 group-hover:text-[#00C48C]" /> ربط باستراتيجية
                 </button>
                 <button className="flex items-center gap-3 text-sm font-bold text-slate-600 bg-white border border-slate-200 hover:border-[#00C48C] hover:text-[#00C48C] hover:bg-[#F0F2F5]/50 p-3.5 rounded-xl transition-all group">
                    <User className="w-4 h-4 text-slate-400 group-hover:text-[#00C48C]" /> تعيين مسؤول
                 </button>
                 <button className="flex items-center gap-3 text-sm font-bold text-slate-600 bg-white border border-slate-200 hover:border-[#00C48C] hover:text-[#00C48C] hover:bg-[#F0F2F5]/50 p-3.5 rounded-xl transition-all group">
                    <Edit3 className="w-4 h-4 text-slate-400 group-hover:text-[#00C48C]" /> إضافة وصف
                 </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}