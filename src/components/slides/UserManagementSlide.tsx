import React from "react";
import { motion } from "motion/react";
import { ShieldCheck, UserPlus, Target, Building, Users, MoreVertical, Plus } from "lucide-react";

type UserData = {
  id: string;
  name: string;
  role: string;
  department: string;
  isCX: boolean;
  responsibility: string;
  assignments: string;
  status: "نشط" | "دعوة معلقة";
  initials: string;
  color: string;
};

const USERS: UserData[] = [
  {
    id: "1",
    name: "أحمد محمد",
    role: "مدير الاستراتيجية",
    department: "إدارة تجربة المستفيد",
    isCX: true,
    responsibility: "مالك استراتيجية",
    assignments: "مرتبط بـ: 2 استراتيجيات | 3 أهداف",
    status: "نشط",
    initials: "أ م",
    color: "bg-emerald-100 text-emerald-600"
  },
  {
    id: "2",
    name: "سارة خالد",
    role: "أخصائي تجربة مستفيد",
    department: "إدارة تجربة المستفيد",
    isCX: true,
    responsibility: "مسؤول تجربة المستفيد",
    assignments: "مرتبط بـ: 1 استراتيجية | 2 مبادرات",
    status: "نشط",
    initials: "س خ",
    color: "bg-blue-100 text-blue-600"
  },
  {
    id: "3",
    name: "خالد فهد",
    role: "مدير النظام",
    department: "قسم العمليات والدعم",
    isCX: false,
    responsibility: "مشرف تقارير",
    assignments: "مرتبط بـ: 1 استراتيجية | 4 مشاريع",
    status: "دعوة معلقة",
    initials: "خ ف",
    color: "bg-amber-100 text-amber-600"
  }
];

const ROLES = [
  { 
    title: "مدير الاستراتيجية", 
    desc: "مسؤول عن إدارة ومتابعة تنفيذ الاستراتيجيات",
    count: 1
  },
  { 
    title: "مدير النظام", 
    desc: "مسؤول عن إعدادات النظام وإدارة المستخدمين",
    count: 1
  },
  { 
    title: "أخصائي تجربة مستفيد", 
    desc: "مسؤول عن تحليل الرحلات وتقييم الامتثال",
    count: 1
  }
];

export function UserManagementSlide() {
  return (
    <div className="w-full h-full flex flex-col p-10 max-w-6xl mx-auto overflow-hidden">
      
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-between items-end mb-8 shrink-0"
      >
        <div>
          <h2 className="text-[2rem] font-bold text-slate-800 tracking-tight leading-tight">المستخدمين</h2>
          <p className="text-sm font-semibold text-slate-500 mt-2 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#00C48C]" />
            يساعدك ذلك على توضيح من المسؤول عن كل جزء ودعم متطلبات الامتثال
          </p>
        </div>
        <button className="bg-[#00C48C] text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg shadow-[#00C48C]/20 flex items-center gap-2 hover:bg-[#00a877] transition-all hover:-translate-y-0.5 active:translate-y-0">
          <Plus className="w-4 h-4" /> إضافة مستخدم
        </button>
      </motion.div>

      {/* Callouts (Onboarding Hints) */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-3 gap-5 mb-8 shrink-0"
      >
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-start gap-3 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1 h-full bg-[#00C48C]" />
          <div className="w-8 h-8 rounded-full bg-[#E6F7F1] flex items-center justify-center shrink-0 text-[#00C48C] font-bold text-sm">1</div>
          <span className="text-sm font-bold text-slate-700 leading-snug mt-1.5">أضف المستخدمين وحدد أدوارهم</span>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-start gap-3 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1 h-full bg-[#00C48C]" />
          <div className="w-8 h-8 rounded-full bg-[#E6F7F1] flex items-center justify-center shrink-0 text-[#00C48C] font-bold text-sm">2</div>
          <span className="text-sm font-bold text-slate-700 leading-snug mt-1.5">اربط كل مستخدم بالقسم المناسب من الهيكل التنظيمي</span>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-start gap-3 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1 h-full bg-[#00C48C]" />
          <div className="w-8 h-8 rounded-full bg-[#E6F7F1] flex items-center justify-center shrink-0 text-[#00C48C] font-bold text-sm">3</div>
          <span className="text-sm font-bold text-slate-700 leading-snug mt-1.5">حدد المسؤوليات لضمان وضوح الحوكمة والامتثال</span>
        </div>
      </motion.div>

      {/* Main Split Layout */}
      <div className="flex gap-8 flex-1 min-h-0">
        
        {/* Right Column: User List Cards (2/3 width) */}
        <div className="w-2/3 flex flex-col gap-4 overflow-y-auto pr-2 pb-4 scrollbar-hide">
          {USERS.map((user, idx) => (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + (idx * 0.1) }}
              className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-start justify-between hover:border-[#00C48C]/50 transition-colors group"
            >
              <div className="flex gap-5">
                {/* Avatar */}
                <div className={`w-14 h-14 rounded-full flex items-center justify-center font-bold text-lg shrink-0 mt-1 ${user.color}`}>
                  {user.initials}
                </div>

                {/* User Info */}
                <div className="flex flex-col gap-2.5">
                  
                  {/* Name & Primary Tags */}
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-base text-slate-800">{user.name}</span>
                    
                    {user.isCX && (
                      <span className="text-[10px] bg-[#E6F7F1] text-[#00C48C] px-2 py-0.5 rounded font-bold border border-[#00C48C]/20 shrink-0">
                        مرتبط بتجربة المستفيد
                      </span>
                    )}

                    <span className={`text-[10px] px-2 py-0.5 rounded font-bold shrink-0 ${
                      user.status === "نشط" 
                        ? "bg-emerald-50 text-emerald-600 border border-emerald-100" 
                        : "bg-amber-50 text-amber-600 border border-amber-100"
                    }`}>
                      {user.status}
                    </span>
                  </div>

                  {/* Secondary Details */}
                  <div className="flex items-center gap-2 flex-wrap">
                    {/* Role */}
                    <span className="text-xs font-semibold text-slate-500">{user.role}</span>
                    <span className="text-slate-300">•</span>
                    
                    {/* Department Tag */}
                    <span className="text-[11px] bg-[#E6F7F1] text-[#00C48C] px-2.5 py-1 rounded-md font-bold">
                      القسم: {user.department}
                    </span>
                    <span className="text-slate-300">•</span>

                    {/* Responsibility Tag */}
                    <span className="text-[11px] text-[#1A2B3C] bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-md font-bold">
                      {user.responsibility}
                    </span>
                  </div>

                  {/* Assignment Hint (Light visual) */}
                  <div className="text-[11px] text-slate-400 font-bold flex items-center gap-1.5 mt-1">
                    <Target className="w-3.5 h-3.5" /> 
                    {user.assignments}
                  </div>

                </div>
              </div>

              {/* Actions */}
              <button className="w-8 h-8 rounded-full hover:bg-slate-50 flex items-center justify-center text-slate-400 hover:text-slate-700 transition-colors opacity-0 group-hover:opacity-100 shrink-0">
                <MoreVertical className="w-5 h-5" />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Left Column: Roles Section (1/3 width) */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="w-1/3 bg-[#F0F2F5] rounded-3xl p-6 border border-slate-200 flex flex-col h-full overflow-hidden"
        >
          <div className="flex items-center justify-between mb-4">
             <h3 className="font-bold text-lg text-slate-800">الأدوار والصلاحيات</h3>
             <Users className="w-5 h-5 text-slate-400" />
          </div>
          
          <div className="text-xs font-bold text-[#00C48C] mb-6 bg-[#E6F7F1] p-3 rounded-xl border border-[#00C48C]/20 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            الأدوار تعكس المسؤوليات وليس فقط الصلاحيات
          </div>

          <div className="flex flex-col gap-3 overflow-y-auto pr-1 pb-4 scrollbar-hide flex-1">
            {ROLES.map((role, idx) => (
              <div key={idx} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col gap-2 relative overflow-hidden group hover:border-[#00C48C]/30 transition-colors">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-sm text-[#1A2B3C]">{role.title}</h4>
                  <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full group-hover:bg-[#E6F7F1] group-hover:text-[#00C48C] transition-colors">
                    {role.count} مستخدم
                  </span>
                </div>
                <p className="text-xs text-slate-500 font-medium leading-relaxed">
                  {role.desc}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  );
}
