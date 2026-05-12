import React, { useState } from "react";
import { Users, Target, AlertTriangle, Activity, Pencil, Plus, X, Check, User } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

type Persona = {
  id: number;
  name: string;
  behavior: string;
  goals: string;
  challenges: string;
  colorKey: "green" | "blue" | "purple" | "amber" | "rose" | "teal";
};

const COLOR_MAP: Record<Persona["colorKey"], { bg: string; text: string; bar: string; icon: string }> = {
  green:  { bg: "bg-[#e6f9f3]",  text: "text-[#00C48C]",   bar: "from-[#00C48C] to-[#00a877]",  icon: "text-[#00C48C]" },
  blue:   { bg: "bg-blue-50",    text: "text-blue-500",     bar: "from-blue-400 to-blue-600",     icon: "text-blue-500" },
  purple: { bg: "bg-purple-50",  text: "text-purple-500",   bar: "from-purple-400 to-purple-600", icon: "text-purple-500" },
  amber:  { bg: "bg-amber-50",   text: "text-amber-500",    bar: "from-amber-400 to-amber-500",   icon: "text-amber-500" },
  rose:   { bg: "bg-rose-50",    text: "text-rose-500",     bar: "from-rose-400 to-rose-600",     icon: "text-rose-500" },
  teal:   { bg: "bg-teal-50",    text: "text-teal-500",     bar: "from-teal-400 to-teal-600",     icon: "text-teal-500" },
};

const COLORS = Object.keys(COLOR_MAP) as Persona["colorKey"][];

const INITIAL_PERSONAS: Persona[] = [
  {
    id: 1,
    name: "مواطن مقيم",
    behavior: "تصفح متكرر للخدمات الحكومية والإجراءات المدنية",
    goals: "إنجاز الخدمات بسرعة وسهولة دون تعقيد",
    challenges: "صعوبة إيجاد المتطلبات وتعدد الخطوات الإجرائية",
    colorKey: "green",
  },
  {
    id: 2,
    name: "موظف حكومي",
    behavior: "يستخدم الأنظمة الداخلية يومياً",
    goals: "رفع الكفاءة وتسريع إنجاز المعاملات",
    challenges: "تعدد الأنظمة وضعف التكامل بينها",
    colorKey: "amber",
  },
  {
    id: 3,
    name: "مستثمر",
    behavior: "يتابع فرص الأعمال والتراخيص التجارية",
    goals: "تسهيل إجراءات الاستثمار وتسريع التراخيص",
    challenges: "تعقيد اللوائح وتعدد الجهات المعنية",
    colorKey: "purple",
  },
];

const EMPTY_PERSONA: Omit<Persona, "id"> = {
  name: "",
  behavior: "",
  goals: "",
  challenges: "",
  colorKey: "teal",
};

type ModalState =
  | { mode: "closed" }
  | { mode: "edit"; persona: Persona }
  | { mode: "add" };

export function PersonaSlide() {
  const [personas, setPersonas] = useState<Persona[]>(INITIAL_PERSONAS);
  const [modal, setModal] = useState<ModalState>({ mode: "closed" });
  const [form, setForm] = useState<Omit<Persona, "id">>(EMPTY_PERSONA);
  const [nextId, setNextId] = useState(5);

  const openEdit = (p: Persona) => {
    setForm({ name: p.name, behavior: p.behavior, goals: p.goals, challenges: p.challenges, colorKey: p.colorKey });
    setModal({ mode: "edit", persona: p });
  };

  const openAdd = () => {
    const usedColors = personas.map((p) => p.colorKey);
    const freeColor = COLORS.find((c) => !usedColors.includes(c)) ?? "green";
    setForm({ ...EMPTY_PERSONA, colorKey: freeColor });
    setModal({ mode: "add" });
  };

  const closeModal = () => setModal({ mode: "closed" });

  const saveEdit = () => {
    if (modal.mode !== "edit") return;
    setPersonas((prev) =>
      prev.map((p) => (p.id === modal.persona.id ? { ...p, ...form } : p))
    );
    closeModal();
  };

  const saveAdd = () => {
    if (!form.name.trim()) return;
    setPersonas((prev) => [...prev, { id: nextId, ...form }]);
    setNextId((n) => n + 1);
    closeModal();
  };

  const deletePersona = (id: number) => {
    setPersonas((prev) => prev.filter((p) => p.id !== id));
    closeModal();
  };

  const isModalOpen = modal.mode !== "closed";

  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative p-6">

      {/* Top Badge */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="absolute top-5 bg-white border border-slate-200 text-slate-600 px-5 py-2 rounded-full font-bold text-sm flex items-center gap-2 shadow-sm"
      >
        <Users className="w-4 h-4 text-[#00C48C]" />
        مستندة إلى البيانات
      </motion.div>

      {/* Cards Grid — 3 cards */}
      <div className="w-full mt-14 grid grid-cols-3 gap-4 max-w-4xl">

        {/* Card 1: مواطن مقيم */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="bg-white rounded-2xl border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.05)] flex flex-col overflow-hidden group hover:-translate-y-1 transition-all duration-200"
        >
          <div className="h-1.5 w-full bg-gradient-to-r from-[#00C48C] to-[#00a877]" />
          <div className="p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-[#e6f9f3]">
                  <User className="w-5 h-5 text-[#00C48C]" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-sm">مواطن مقيم</h3>
                  <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">تلقائي</span>
                </div>
              </div>
              <button
                onClick={() => openEdit(INITIAL_PERSONAS[0])}
                className="opacity-0 group-hover:opacity-100 transition-opacity w-7 h-7 rounded-lg bg-slate-100 hover:bg-[#e6f9f3] flex items-center justify-center"
              >
                <Pencil className="w-3 h-3 text-slate-500" />
              </button>
            </div>
            <div className="w-full h-px bg-slate-100" />
            <div className="flex flex-col gap-3">
              {[
                { icon: Activity,      label: "السلوك",    val: "تصفح متكرر للخدمات الحكومية والإجراءات المدنية" },
                { icon: Target,        label: "الأهداف",   val: "إنجاز الخدمات بسرعة وسهولة دون تعقيد" },
                { icon: AlertTriangle, label: "التحديات",  val: "صعوبة إيجاد المتطلبات وتعدد الخطوات الإجرائية" },
              ].map(({ icon: Icon, label, val }) => (
                <div key={label} className="flex gap-2.5 items-start">
                  <div className="w-6 h-6 rounded-md bg-slate-50 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400 font-bold mb-0.5">{label}</div>
                    <div className="text-xs font-medium text-slate-600 leading-relaxed">{val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Card 2: موظف حكومي */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, type: "spring" }}
          className="bg-white rounded-2xl border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.05)] flex flex-col overflow-hidden group hover:-translate-y-1 transition-all duration-200"
        >
          <div className="h-1.5 w-full bg-gradient-to-r from-amber-400 to-amber-500" />
          <div className="p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-amber-50">
                  <User className="w-5 h-5 text-amber-500" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-sm">موظف حكومي</h3>
                  <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">تلقائي</span>
                </div>
              </div>
              <button
                onClick={() => openEdit(INITIAL_PERSONAS[1])}
                className="opacity-0 group-hover:opacity-100 transition-opacity w-7 h-7 rounded-lg bg-slate-100 hover:bg-[#e6f9f3] flex items-center justify-center"
              >
                <Pencil className="w-3 h-3 text-slate-500" />
              </button>
            </div>
            <div className="w-full h-px bg-slate-100" />
            <div className="flex flex-col gap-3">
              {[
                { icon: Activity,      label: "السلوك",    val: "يستخدم الأنظمة الداخلية يومياً" },
                { icon: Target,        label: "الأهداف",   val: "رفع الكفاءة وتسريع إنجاز المعاملات" },
                { icon: AlertTriangle, label: "التحديات",  val: "تعدد الأنظمة وضعف التكامل بينها" },
              ].map(({ icon: Icon, label, val }) => (
                <div key={label} className="flex gap-2.5 items-start">
                  <div className="w-6 h-6 rounded-md bg-slate-50 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400 font-bold mb-0.5">{label}</div>
                    <div className="text-xs font-medium text-slate-600 leading-relaxed">{val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Card 3: مستثمر */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, type: "spring" }}
          className="bg-white rounded-2xl border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.05)] flex flex-col overflow-hidden group hover:-translate-y-1 transition-all duration-200"
        >
          <div className="h-1.5 w-full bg-gradient-to-r from-purple-400 to-purple-600" />
          <div className="p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-purple-50">
                  <User className="w-5 h-5 text-purple-500" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-sm">مستثمر</h3>
                  <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">تلقائي</span>
                </div>
              </div>
              <button
                onClick={() => openEdit(INITIAL_PERSONAS[2])}
                className="opacity-0 group-hover:opacity-100 transition-opacity w-7 h-7 rounded-lg bg-slate-100 hover:bg-[#e6f9f3] flex items-center justify-center"
              >
                <Pencil className="w-3 h-3 text-slate-500" />
              </button>
            </div>
            <div className="w-full h-px bg-slate-100" />
            <div className="flex flex-col gap-3">
              {[
                { icon: Activity,      label: "السلوك",    val: "يتابع فرص الأعمال والتراخيص التجارية" },
                { icon: Target,        label: "الأهداف",   val: "تسهيل إجراءات الاستثمار وتسريع التراخيص" },
                { icon: AlertTriangle, label: "التحديات",  val: "تعقيد اللوائح وتعدد الجهات المعنية" },
              ].map(({ icon: Icon, label, val }) => (
                <div key={label} className="flex gap-2.5 items-start">
                  <div className="w-6 h-6 rounded-md bg-slate-50 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400 font-bold mb-0.5">{label}</div>
                    <div className="text-xs font-medium text-slate-600 leading-relaxed">{val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>

      {/* Add Persona Button */}
      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        onClick={openAdd}
        className="mt-4 flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-[#00C48C] border border-dashed border-slate-300 hover:border-[#00C48C] px-5 py-2.5 rounded-xl transition-all hover:bg-[#00C48C]/5"
      >
        <Plus className="w-4 h-4" />
        إضافة شخصية جديدة
      </motion.button>

      {/* ── Modal ── */}
      <AnimatePresence>
        {isModalOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
              onClick={closeModal}
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 w-full max-w-md p-7 flex flex-col gap-5">

                {/* Modal Header */}
                <div className="flex items-center justify-between">
                  <h2 className="font-bold text-slate-800">
                    {modal.mode === "add" ? "إضافة شخصية جديدة" : `تعديل: ${modal.mode === "edit" ? modal.persona.name : ""}`}
                  </h2>
                  <button onClick={closeModal} className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors">
                    <X className="w-4 h-4 text-slate-500" />
                  </button>
                </div>

                {/* Color Picker */}
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-bold text-slate-400">اللون:</span>
                  {COLORS.map((c) => (
                    <button
                      key={c}
                      onClick={() => setForm((f) => ({ ...f, colorKey: c }))}
                      className={`w-6 h-6 rounded-full bg-gradient-to-br ${COLOR_MAP[c].bar} transition-all ${form.colorKey === c ? "ring-2 ring-offset-2 ring-[#00C48C] scale-110" : "opacity-60 hover:opacity-100"}`}
                    />
                  ))}
                </div>

                {/* Fields */}
                {[
                  { key: "name",       label: "اسم الشخصية",  placeholder: "مثال: مواطن" },
                  { key: "behavior",   label: "السلوك",        placeholder: "كيف يتصرف هذا المستخدم؟" },
                  { key: "goals",      label: "الأهداف",       placeholder: "ماذا يريد أن يحقق؟" },
                  { key: "challenges", label: "التحديات",      placeholder: "ما الصعوبات التي يواجهها؟" },
                ].map(({ key, label, placeholder }) => (
                  <div key={key} className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-500">{label}</label>
                    <input
                      type="text"
                      placeholder={placeholder}
                      value={form[key as keyof typeof form] as string}
                      onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                      className="bg-[#F0F2F5] border-2 border-transparent focus:border-[#00C48C] focus:bg-white focus:ring-2 focus:ring-[#00C48C]/15 rounded-xl py-3 px-4 text-sm text-slate-700 transition-all outline-none"
                    />
                  </div>
                ))}

                {/* Actions */}
                <div className={`flex gap-3 pt-1 ${modal.mode === "edit" ? "justify-between" : "justify-end"}`}>
                  {modal.mode === "edit" && (
                    <button
                      onClick={() => deletePersona(modal.persona.id)}
                      className="px-4 py-2.5 rounded-xl border-2 border-red-200 text-red-400 hover:bg-red-50 font-bold text-sm transition-all"
                    >
                      حذف الشخصية
                    </button>
                  )}
                  <div className="flex gap-3">
                    <button onClick={closeModal} className="px-4 py-2.5 rounded-xl border-2 border-slate-200 text-slate-500 hover:bg-slate-50 font-bold text-sm transition-all">
                      إلغاء
                    </button>
                    <button
                      onClick={modal.mode === "add" ? saveAdd : saveEdit}
                      className="px-5 py-2.5 rounded-xl bg-[#00C48C] hover:bg-[#00a877] text-white font-bold text-sm flex items-center gap-2 transition-all shadow-md shadow-[#00C48C]/20"
                    >
                      <Check className="w-4 h-4" />
                      {modal.mode === "add" ? "إضافة" : "حفظ التعديلات"}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}