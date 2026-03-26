// import { useState, useRef } from "react";

// const COLUMNS = [
//   { id: "wishlist",     label: "Wish List",    color: "#06b6d4", icon: "⭐" },
//   { id: "applied",      label: "Applied",      color: "#7c3aed", icon: "📤" },
//   { id: "interviewing", label: "Interviewing", color: "#16a34a", icon: "🎙️" },
//   { id: "offer",        label: "Offer",        color: "#d97706", icon: "🎉" },
//   { id: "rejected",     label: "Rejected",     color: "#dc2626", icon: "✕"  },
// ];

// const SKILL_COLORS = [
//   "bg-sky-100 text-sky-700",
//   "bg-violet-100 text-violet-700",
//   "bg-emerald-100 text-emerald-700",
//   "bg-orange-100 text-orange-700",
//   "bg-pink-100 text-pink-700",
//   "bg-indigo-100 text-indigo-700",
// ];

// const INITIAL_JOBS = [
//   { id: "1", title: "Software Developer",  company: "MU Company",  status: "wishlist",     link: "", skills: ["React","Tailwind","High Pay"], date: "2024-01-10", notes: "" },
//   { id: "2", title: "Front End Developer", company: "Stripe",      status: "wishlist",     link: "", skills: ["React","TypeScript"],           date: "2024-01-12", notes: "" },
//   { id: "3", title: "QA Engineer",         company: "Nutrishe",    status: "wishlist",     link: "", skills: ["GIT","Appium","CI/CD"],          date: "2024-01-15", notes: "Perform day-to-day QA operations" },
//   { id: "4", title: "DevOps Engineer",     company: "LeaFood",     status: "applied",      link: "", skills: ["promQL","Full-stack","Docker"],  date: "2024-01-08", notes: "" },
//   { id: "5", title: "Mobile Developer",    company: "Nomura",      status: "applied",      link: "", skills: ["React Native","Swift"],         date: "2024-01-09", notes: "" },
//   { id: "6", title: "UI/UX Designer",      company: "Wise",        status: "applied",      link: "", skills: ["Figma","Sketch"],               date: "2024-01-11", notes: "" },
//   { id: "7", title: "Web Designer",        company: "Retomotion", status: "interviewing", link: "", skills: ["Figma","React","Bootstrap"],     date: "2024-01-05", notes: "" },
//   { id: "8", title: "Product Manager",     company: "WorkLab",    status: "interviewing", link: "", skills: ["Agile","Jira"],                  date: "2024-01-06", notes: "Help drive product planning" },
//   { id: "9", title: "Software Developer",  company: "Profan",     status: "offer",        link: "", skills: ["Figma","Illustrator"],           date: "2024-01-03", notes: "" },
//   { id:"10", title: "UI Designer",         company: "MUS Logistics",status:"offer",        link: "", skills: ["Figma","Illustrator"],           date: "2024-01-04", notes: "" },
// ];

// let nextId = 100;

// function skillColor(skill) {
//   let hash = 0;
//   for (let c of skill) hash = (hash * 31 + c.charCodeAt(0)) % SKILL_COLORS.length;
//   return SKILL_COLORS[hash];
// }

// // ─── Job Card ──────────────────────────────────────────────────────────────────
// function JobCard({ job, onDragStart, onClick }) {
//   return (
//     <div
//       draggable
//       onDragStart={(e) => onDragStart(e, job.id)}
//       onClick={() => onClick(job)}
//       className="bg-white rounded-xl p-4 shadow-sm border border-slate-100 cursor-grab active:cursor-grabbing hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 select-none"
//     >
//       <p className="font-semibold text-slate-800 text-sm leading-tight">{job.title}</p>
//       <p className="text-xs text-slate-400 mt-0.5 mb-2">{job.company}</p>
//       {job.notes && <p className="text-xs text-slate-500 mb-2 line-clamp-2">{job.notes}</p>}
//       <div className="flex flex-wrap gap-1 mt-1">
//         {job.skills.map(s => (
//           <span key={s} className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${skillColor(s)}`}>{s}</span>
//         ))}
//       </div>
//       {job.date && <p className="text-[10px] text-slate-300 mt-2">{job.date}</p>}
//     </div>
//   );
// }

// // ─── Column ─────────────────────────────────────────────────────────────────────
// function Column({ col, jobs, onDragStart, onDrop, onDragOver, onAddJob, onCardClick }) {
//   return (
//     <div className="flex flex-col w-72 flex-shrink-0">
//       {/* Header */}
//       <div
//         className="flex items-center justify-between px-4 py-2.5 rounded-xl mb-3 text-white font-bold text-sm"
//         style={{ backgroundColor: col.color }}
//       >
//         <span>{col.icon} {col.label}</span>
//         <span className="bg-white/20 rounded-full px-2 py-0.5 text-xs font-semibold">{jobs.length}</span>
//       </div>
//       {/* Drop zone */}
//       <div
//         className="flex flex-col gap-3 flex-1 min-h-[200px] p-2 rounded-xl bg-slate-50/60 border-2 border-dashed border-transparent transition-colors"
//         onDrop={(e) => onDrop(e, col.id)}
//         onDragOver={onDragOver}
//         onDragEnter={(e) =>
//           e.currentTarget.classList.add("border-violet-400")
//         }

//         onDragLeave={(e) =>
//           e.currentTarget.classList.remove("border-violet-400")
//         }
//       >
//         {jobs.map(job => (
//           <JobCard key={job.id} job={job} onDragStart={onDragStart} onClick={onCardClick} />
//         ))}
//         <button
//           onClick={() => onAddJob(col.id)}
//           className="mt-1 text-xs text-slate-400 hover:text-slate-600 border border-dashed border-slate-200 rounded-xl py-3 hover:border-slate-400 transition-colors"
//         >
//           + Add Job
//         </button>
//       </div>
//     </div>
//   );
// }

// // ─── Modal ──────────────────────────────────────────────────────────────────────
// function Modal({ title, children, onClose }) {
//   return (
//     <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
//       <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6" onClick={e => e.stopPropagation()}>
//         <div className="flex justify-between items-center mb-4">
//           <h2 className="text-lg font-bold text-slate-800">{title}</h2>
//           <button onClick={onClose} className="text-slate-400 hover:text-slate-700 text-xl leading-none">×</button>
//         </div>
//         {children}
//       </div>
//     </div>
//   );
// }

// // ─── Job Form ───────────────────────────────────────────────────────────────────
// function JobForm({ initial, onSave, onDelete }) {
//   const [form, setForm] = useState(initial);
//   const [skillInput, setSkillInput] = useState("");

//   const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

//   const addSkill = () => {
//     const s = skillInput.trim();
//     if (s && !form.skills.includes(s)) set("skills", [...form.skills, s]);
//     setSkillInput("");
//   };

//   return (
//     <div className="flex flex-col gap-3">
//       <input className="input" placeholder="Job Title *" value={form.title} onChange={e => set("title", e.target.value)} />
//       <input className="input" placeholder="Company *" value={form.company} onChange={e => set("company", e.target.value)} />
//       <input className="input" placeholder="Job Link (URL)" value={form.link} onChange={e => set("link", e.target.value)} />
//       <input className="input" type="date" value={form.date} onChange={e => set("date", e.target.value)} />
//       <select className="input" value={form.status} onChange={e => set("status", e.target.value)}>
//         {COLUMNS.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
//       </select>
//       <textarea className="input resize-none h-20" placeholder="Notes…" value={form.notes} onChange={e => set("notes", e.target.value)} />

//       {/* Skills */}
//       <div>
//         <label className="text-xs font-semibold text-slate-500 mb-1 block">Skills / Tags</label>
//         <div className="flex gap-2">
//           <input
//             className="input flex-1"
//             placeholder="e.g. React"
//             value={skillInput}
//             onChange={e => setSkillInput(e.target.value)}
//             onKeyDown={e => e.key === "Enter" && (e.preventDefault(), addSkill())}
//           />
//           <button onClick={addSkill} className="btn-secondary text-sm px-3">Add</button>
//         </div>
//         <div className="flex flex-wrap gap-1 mt-2">
//           {form.skills.map(s => (
//             <span key={s} className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${skillColor(s)} cursor-pointer`}
//               onClick={() => set("skills", form.skills.filter(x => x !== s))}>
//               {s} ×
//             </span>
//           ))}
//         </div>
//       </div>

//       <div className="flex gap-2 mt-2">
//         <button onClick={() => onSave(form)} className="btn-primary flex-1" disabled={!form.title || !form.company}>
//           Save
//         </button>
//         {onDelete && (
//           <button onClick={onDelete} className="btn-danger px-4">Delete</button>
//         )}
//       </div>
//     </div>
//   );
// }

// // ─── Dashboard Stats ─────────────────────────────────────────────────────────
// function Stats({ jobs }) {
//   const total = jobs.length;
//   const counts = Object.fromEntries(COLUMNS.map(c => [c.id, jobs.filter(j => j.status === c.id).length]));
//   const rate = total ? Math.round((counts.offer / total) * 100) : 0;

//   const cards = [
//     { label: "Total",        value: total,                  color: "from-slate-500 to-slate-700" },
//     { label: "Applied",      value: counts.applied,         color: "from-violet-500 to-violet-700" },
//     { label: "Interviewing", value: counts.interviewing,    color: "from-emerald-500 to-emerald-700" },
//     { label: "Offers",       value: counts.offer,           color: "from-amber-400 to-orange-500" },
//     { label: "Rejected",     value: counts.rejected,        color: "from-red-400 to-red-600" },
//     { label: "Offer Rate",   value: `${rate}%`,             color: "from-sky-400 to-cyan-600" },
//   ];

//   return (
//     <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mb-6">
//       {cards.map(c => (
//         <div key={c.label} className={`bg-gradient-to-br ${c.color} rounded-xl p-4 text-white text-center shadow-md`}>
//           <p className="text-2xl font-black">{c.value}</p>
//           <p className="text-xs font-medium opacity-80 mt-0.5">{c.label}</p>
//         </div>
//       ))}
//     </div>
//   );
// }

// // ─── App ─────────────────────────────────────────────────────────────────────
// export default function App() {
//   const [jobs, setJobs] = useState(INITIAL_JOBS);
//   const [search, setSearch] = useState("");
//   const [view, setView] = useState("board"); // board | dashboard
//   const [modal, setModal] = useState(null);  // null | { type: "add", status } | { type: "edit", job }
//   const dragId = useRef(null);

//   // ── Derived ──
//   const filtered = jobs.filter(j =>
//     j.title.toLowerCase().includes(search.toLowerCase()) ||
//     j.company.toLowerCase().includes(search.toLowerCase())
//   );

//   const jobsFor = (colId) => filtered.filter(j => j.status === colId);

//   // ── Drag & Drop ──
//   const handleDragStart = (e, id) => { dragId.current = id; };
//   const handleDragOver  = (e) => e.preventDefault();
//   const handleDrop = (e, colId) => {
//     e.preventDefault();
//     setJobs(prev => prev.map(j => j.id === dragId.current ? { ...j, status: colId } : j));
//     dragId.current = null;
//   };

//   // ── CRUD ──
//   const handleSave = (form) => {
//     if (modal.type === "add") {
//       setJobs(prev => [...prev, { ...form, id: String(nextId++) }]);
//     } else {
//       setJobs(prev => prev.map(j => j.id === form.id ? form : j));
//     }
//     setModal(null);
//   };

//   const handleDelete = (id) => {
//     setJobs(prev => prev.filter(j => j.id !== id));
//     setModal(null);
//   };

//   const blankJob = (status = "wishlist") => ({
//     id: "", title: "", company: "", status, link: "", skills: [], date: new Date().toISOString().slice(0,10), notes: ""
//   });

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-50 font-sans">

//       {/* Sidebar */}
//       <aside className="fixed left-0 top-0 h-full w-52 bg-white border-r border-slate-100 flex flex-col py-6 px-4 z-40 shadow-sm">
//         <div className="flex items-center gap-2 mb-8">
//           <span className="text-2xl">🎯</span>
//           <span className="font-black text-slate-800 text-lg tracking-tight">JobTrackr</span>
//         </div>
//         <nav className="flex flex-col gap-1">
//           {[
//             { id: "board",     icon: "▦",  label: "Board" },
//             { id: "dashboard", icon: "📊", label: "Dashboard" },
//           ].map(item => (
//             <button key={item.id} onClick={() => setView(item.id)}
//               className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors text-left ${
//                 view === item.id ? "bg-violet-50 text-violet-700" : "text-slate-500 hover:bg-slate-50"
//               }`}>
//               <span>{item.icon}</span> {item.label}
//             </button>
//           ))}
//         </nav>
//         <div className="mt-auto text-xs text-slate-300 text-center">Job Hunt 2026</div>
//       </aside>

//       {/* Main */}
//       <main className="ml-52 flex flex-col min-h-screen">

//         {/* Top bar */}
//         <header className="sticky top-0 bg-white/80 backdrop-blur border-b border-slate-100 z-30 px-6 py-3 flex items-center gap-4">
//           <input
//             className="flex-1 max-w-xs bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-violet-400 placeholder:text-slate-300"
//             placeholder="🔍  Search company or role…"
//             value={search}
//             onChange={e => setSearch(e.target.value)}
//           />
//           <button
//             onClick={() => setModal({ type: "add", status: "wishlist" })}
//             className="btn-primary ml-auto text-sm px-5 py-2"
//           >
//             + Add Job
//           </button>
//         </header>

//         <div className="flex-1 p-6">

//           {view === "dashboard" ? (
//             <div>
//               <h1 className="text-2xl font-black text-slate-800 mb-6">Dashboard</h1>
//               <Stats jobs={jobs} />

//               {/* Per-column breakdown */}
//               <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mt-6">
//                 {COLUMNS.map(col => {
//                   const colJobs = jobs.filter(j => j.status === col.id);
//                   return (
//                     <div key={col.id} className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
//                       <div className="flex items-center gap-2 mb-3">
//                         <span className="w-3 h-3 rounded-full" style={{background: col.color}}></span>
//                         <span className="text-sm font-bold text-slate-700">{col.label}</span>
//                         <span className="ml-auto text-xs text-slate-400">{colJobs.length}</span>
//                       </div>
//                       {colJobs.slice(0,4).map(j => (
//                         <div key={j.id} className="text-xs text-slate-500 py-1 border-b border-slate-50 last:border-0">
//                           <span className="font-medium text-slate-700">{j.title}</span> @ {j.company}
//                         </div>
//                       ))}
//                       {colJobs.length > 4 && <p className="text-xs text-slate-300 mt-1">+{colJobs.length-4} more</p>}
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>

//           ) : (
//             <>
//               <h1 className="text-2xl font-black text-slate-800 mb-1">Kanban Board</h1>
//               <p className="text-sm text-slate-400 mb-5">Drag cards between columns to update status</p>
//               <div className="flex gap-5 overflow-x-auto pb-4">
//                 {COLUMNS.map(col => (
//                   <Column
//                     key={col.id}
//                     col={col}
//                     jobs={jobsFor(col.id)}
//                     onDragStart={handleDragStart}
//                     onDrop={handleDrop}
//                     onDragOver={handleDragOver}
//                     onAddJob={(status) => setModal({ type: "add", status })}
//                     onCardClick={(job) => setModal({ type: "edit", job })}
//                   />
//                 ))}
//               </div>
//             </>
//           )}
//         </div>
//       </main>

//       {/* Modals */}
//       {modal?.type === "add" && (
//         <Modal title="Add New Job" onClose={() => setModal(null)}>
//           <JobForm initial={blankJob(modal.status)} onSave={handleSave} />
//         </Modal>
//       )}
//       {modal?.type === "edit" && (
//         <Modal title="Edit Job" onClose={() => setModal(null)}>
//           <JobForm
//             initial={modal.job}
//             onSave={handleSave}
//             onDelete={() => handleDelete(modal.job.id)}
//           />
//         </Modal>
//       )}

//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');
//         * { font-family: 'Plus Jakarta Sans', sans-serif; box-sizing: border-box; }
//         .input {
//           width: 100%; border: 1.5px solid #e2e8f0; border-radius: 10px;
//           padding: 8px 12px; font-size: 13px; outline: none;
//           transition: border-color .15s; color: #1e293b; background: #f8fafc;
//         }
//         .input:focus { border-color: #7c3aed; background: white; }
//         .btn-primary {
//           background: linear-gradient(135deg,#7c3aed,#6d28d9);
//           color: white; border: none; border-radius: 10px;
//           padding: 9px 18px; font-weight: 700; font-size: 13px;
//           cursor: pointer; transition: opacity .15s, transform .1s;
//         }
//         .btn-primary:hover:not(:disabled) { opacity: .9; transform: translateY(-1px); }
//         .btn-primary:disabled { opacity: .4; cursor: not-allowed; }
//         .btn-secondary {
//           background: #f1f5f9; color: #475569; border: 1.5px solid #e2e8f0;
//           border-radius: 10px; font-weight: 600; font-size: 13px;
//           cursor: pointer; transition: background .15s;
//         }
//         .btn-secondary:hover { background: #e2e8f0; }
//         .btn-danger {
//           background: #fef2f2; color: #dc2626; border: 1.5px solid #fecaca;
//           border-radius: 10px; font-weight: 600; font-size: 13px;
//           cursor: pointer; transition: background .15s;
//         }
//         .btn-danger:hover { background: #fee2e2; }
//         .line-clamp-2 { display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
//       `}</style>
//     </div>
//   );
// }





import { useState, useRef } from "react";

const COLUMNS = [
  { id: "wishlist",     label: "Wish List",    color: "#06b6d4", icon: "⭐" },
  { id: "applied",      label: "Applied",      color: "#7c3aed", icon: "📤" },
  { id: "interviewing", label: "Interviewing", color: "#16a34a", icon: "🎙️" },
  { id: "offer",        label: "Offer",        color: "#d97706", icon: "🎉" },
  { id: "rejected",     label: "Rejected",     color: "#dc2626", icon: "✕"  },
];

const SKILL_COLORS = [
  "bg-sky-100 text-sky-700 dark:bg-sky-900 dark:text-sky-300",
  "bg-violet-100 text-violet-700 dark:bg-violet-900 dark:text-violet-300",
  "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300",
  "bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300",
  "bg-pink-100 text-pink-700 dark:bg-pink-900 dark:text-pink-300",
  "bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300",
];

const INITIAL_JOBS = [
  { id: "1", title: "Software Developer",  company: "MU Company",   status: "wishlist",     link: "", skills: ["React","Tailwind","High Pay"], date: "2024-01-10", notes: "" },
  { id: "2", title: "Front End Developer", company: "Stripe",       status: "wishlist",     link: "", skills: ["React","TypeScript"],          date: "2024-01-12", notes: "" },
  { id: "3", title: "QA Engineer",         company: "Nutrishe",     status: "wishlist",     link: "", skills: ["GIT","Appium","CI/CD"],         date: "2024-01-15", notes: "Perform day-to-day QA operations" },
  { id: "4", title: "DevOps Engineer",     company: "LeaFood",      status: "applied",      link: "", skills: ["promQL","Full-stack","Docker"], date: "2024-01-08", notes: "" },
  { id: "5", title: "Mobile Developer",    company: "Nomura",       status: "applied",      link: "", skills: ["React Native","Swift"],        date: "2024-01-09", notes: "" },
  { id: "6", title: "UI/UX Designer",      company: "Wise",         status: "applied",      link: "", skills: ["Figma","Sketch"],              date: "2024-01-11", notes: "" },
  { id: "7", title: "Web Designer",        company: "Retomotion",   status: "interviewing", link: "", skills: ["Figma","React","Bootstrap"],   date: "2024-01-05", notes: "" },
  { id: "8", title: "Product Manager",     company: "WorkLab",      status: "interviewing", link: "", skills: ["Agile","Jira"],                date: "2024-01-06", notes: "Help drive product planning" },
  { id: "9", title: "Software Developer",  company: "Profan",       status: "offer",        link: "", skills: ["Figma","Illustrator"],         date: "2024-01-03", notes: "" },
  { id:"10", title: "UI Designer",         company: "MUS Logistics", status: "offer",       link: "", skills: ["Figma","Illustrator"],         date: "2024-01-04", notes: "" },
];

let nextId = 100;

function skillColor(skill) {
  let hash = 0;
  for (let c of skill) hash = (hash * 31 + c.charCodeAt(0)) % SKILL_COLORS.length;
  return SKILL_COLORS[hash];
}

// ─── Job Card ──────────────────────────────────────────────────────────────────
function JobCard({ job, onDragStart, onDragEnd, onClick, isDragging }) {
  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, job.id)}
      onDragEnd={onDragEnd}
      onClick={() => onClick(job)}
      className={`bg-white dark:bg-slate-800 rounded-xl p-4 shadow-sm border border-slate-100 dark:border-slate-700 cursor-grab active:cursor-grabbing hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 select-none ${isDragging ? "opacity-40 scale-95" : "opacity-100"}`}
    >
      <p className="font-semibold text-slate-800 dark:text-slate-100 text-sm leading-tight">{job.title}</p>
      <p className="text-xs text-slate-400 dark:text-slate-400 mt-0.5 mb-2">{job.company}</p>
      {job.notes && <p className="text-xs text-slate-500 dark:text-slate-400 mb-2 line-clamp-2">{job.notes}</p>}
      <div className="flex flex-wrap gap-1 mt-1">
        {job.skills.map(s => (
          <span key={s} className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${skillColor(s)}`}>{s}</span>
        ))}
      </div>
      {job.date && <p className="text-[10px] text-slate-300 dark:text-slate-500 mt-2">{job.date}</p>}
    </div>
  );
}

// ─── Column ─────────────────────────────────────────────────────────────────────
function Column({ col, jobs, onDragStart, onDragEnd, onDrop, onAddJob, onCardClick, dragOverCol, setDragOverCol, draggingId }) {
  const isOver = dragOverCol === col.id;

  return (
    <div className="flex flex-col flex-shrink-0 w-72" style={{ height: "calc(100vh - 130px)" }}>
      {/* Fixed Header */}
      <div
        className="flex items-center justify-between px-4 py-2.5 rounded-xl mb-3 text-white font-bold text-sm flex-shrink-0"
        style={{ backgroundColor: col.color }}
      >
        <span>{col.icon} {col.label}</span>
        <span className="bg-white/20 rounded-full px-2 py-0.5 text-xs font-semibold">{jobs.length}</span>
      </div>

      {/* Scrollable cards + drop zone */}
      <div
        className={`flex flex-col flex-1 overflow-y-auto min-h-0 rounded-xl px-2 pt-2 border-2 border-dashed transition-colors duration-150 ${
          isOver
            ? "border-violet-400 bg-violet-50 dark:bg-violet-950/30"
            : "border-transparent bg-slate-50/60 dark:bg-slate-800/40"
        }`}
        onDragOver={(e) => {
          e.preventDefault();
          e.dataTransfer.dropEffect = "move";
          setDragOverCol(col.id);
        }}
        onDragEnter={(e) => {
          e.preventDefault();
          setDragOverCol(col.id);
        }}
        onDragLeave={(e) => {
          // Only clear if leaving the column container entirely
          if (!e.currentTarget.contains(e.relatedTarget)) {
            setDragOverCol(null);
          }
        }}
        onDrop={(e) => {
          e.preventDefault();
          onDrop(e, col.id);
          setDragOverCol(null);
        }}
      >
        <div className="flex flex-col gap-3 pb-2">
          {jobs.map(job => (
            <JobCard
              key={job.id}
              job={job}
              onDragStart={onDragStart}
              onDragEnd={onDragEnd}
              onClick={onCardClick}
              isDragging={draggingId === job.id}
            />
          ))}
        </div>
      </div>

      {/* Fixed Footer: Add Job button */}
      <div className="flex-shrink-0 pt-2">
        <button
          onClick={() => onAddJob(col.id)}
          className="w-full text-xs text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 border border-dashed border-slate-200 dark:border-slate-600 rounded-xl py-3 hover:border-slate-400 dark:hover:border-slate-400 transition-colors bg-white dark:bg-slate-800/60"
        >
          + Add Job
        </button>
      </div>
    </div>
  );
}

// ─── Modal ──────────────────────────────────────────────────────────────────────
function Modal({ title, children, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-md p-6 max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">{title}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 text-xl leading-none">×</button>
        </div>
        {children}
      </div>
    </div>
  );
}

// ─── Job Form ───────────────────────────────────────────────────────────────────
function JobForm({ initial, onSave, onDelete }) {
  const [form, setForm] = useState(initial);
  const [skillInput, setSkillInput] = useState("");

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const addSkill = () => {
    const s = skillInput.trim();
    if (s && !form.skills.includes(s)) set("skills", [...form.skills, s]);
    setSkillInput("");
  };

  return (
    <div className="flex flex-col gap-3">
      <input className="input" placeholder="Job Title *" value={form.title} onChange={e => set("title", e.target.value)} />
      <input className="input" placeholder="Company *" value={form.company} onChange={e => set("company", e.target.value)} />
      <input className="input" placeholder="Job Link (URL)" value={form.link} onChange={e => set("link", e.target.value)} />
      <input className="input" type="date" value={form.date} onChange={e => set("date", e.target.value)} />
      <select className="input" value={form.status} onChange={e => set("status", e.target.value)}>
        {COLUMNS.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
      </select>
      <textarea className="input resize-none h-20" placeholder="Notes…" value={form.notes} onChange={e => set("notes", e.target.value)} />

      <div>
        <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1 block">Skills / Tags</label>
        <div className="flex gap-2">
          <input
            className="input flex-1"
            placeholder="e.g. React"
            value={skillInput}
            onChange={e => setSkillInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && (e.preventDefault(), addSkill())}
          />
          <button onClick={addSkill} className="btn-secondary text-sm px-3">Add</button>
        </div>
        <div className="flex flex-wrap gap-1 mt-2">
          {form.skills.map(s => (
            <span key={s} className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${skillColor(s)} cursor-pointer`}
              onClick={() => set("skills", form.skills.filter(x => x !== s))}>
              {s} ×
            </span>
          ))}
        </div>
      </div>

      <div className="flex gap-2 mt-2">
        <button onClick={() => onSave(form)} className="btn-primary flex-1" disabled={!form.title || !form.company}>
          Save
        </button>
        {onDelete && (
          <button onClick={onDelete} className="btn-danger px-4">Delete</button>
        )}
      </div>
    </div>
  );
}

// ─── Dashboard Stats ─────────────────────────────────────────────────────────
function Stats({ jobs }) {
  const total = jobs.length;
  const counts = Object.fromEntries(COLUMNS.map(c => [c.id, jobs.filter(j => j.status === c.id).length]));
  const rate = total ? Math.round((counts.offer / total) * 100) : 0;

  const cards = [
    { label: "Total",        value: total,             color: "from-slate-500 to-slate-700" },
    { label: "Applied",      value: counts.applied,    color: "from-violet-500 to-violet-700" },
    { label: "Interviewing", value: counts.interviewing, color: "from-emerald-500 to-emerald-700" },
    { label: "Offers",       value: counts.offer,      color: "from-amber-400 to-orange-500" },
    { label: "Rejected",     value: counts.rejected,   color: "from-red-400 to-red-600" },
    { label: "Offer Rate",   value: `${rate}%`,        color: "from-sky-400 to-cyan-600" },
  ];

  return (
    <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mb-6">
      {cards.map(c => (
        <div key={c.label} className={`bg-gradient-to-br ${c.color} rounded-xl p-4 text-white text-center shadow-md`}>
          <p className="text-2xl font-black">{c.value}</p>
          <p className="text-xs font-medium opacity-80 mt-0.5">{c.label}</p>
        </div>
      ))}
    </div>
  );
}

// ─── App ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [jobs, setJobs] = useState(INITIAL_JOBS);
  const [search, setSearch] = useState("");
  const [view, setView] = useState("board");
  const [modal, setModal] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [draggingId, setDraggingId] = useState(null);
  const [dragOverCol, setDragOverCol] = useState(null);
  const dragId = useRef(null);

  // Dark class is applied directly to the root wrapper div below.
  // This is environment-safe (works in iframes/sandboxes) because
  // Tailwind's `dark:` variants only need a `.dark` ancestor in the DOM.

  // ── Derived ──
  const filtered = jobs.filter(j =>
    j.title.toLowerCase().includes(search.toLowerCase()) ||
    j.company.toLowerCase().includes(search.toLowerCase())
  );

  const jobsFor = (colId) => filtered.filter(j => j.status === colId);

  // ── Drag & Drop ──
  const handleDragStart = (e, id) => {
    dragId.current = id;
    setDraggingId(id);
    // Required for Firefox
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", id);
  };

  const handleDragEnd = () => {
    setDraggingId(null);
    setDragOverCol(null);
    dragId.current = null;
  };

  const handleDrop = (e, colId) => {
    e.preventDefault();
    if (dragId.current) {
      setJobs(prev => prev.map(j => j.id === dragId.current ? { ...j, status: colId } : j));
    }
    setDraggingId(null);
    setDragOverCol(null);
    dragId.current = null;
  };

  // ── CRUD ──
  const handleSave = (form) => {
    if (modal.type === "add") {
      setJobs(prev => [...prev, { ...form, id: String(nextId++) }]);
    } else {
      setJobs(prev => prev.map(j => j.id === form.id ? form : j));
    }
    setModal(null);
  };

  const handleDelete = (id) => {
    setJobs(prev => prev.filter(j => j.id !== id));
    setModal(null);
  };

  const blankJob = (status = "wishlist") => ({
    id: "", title: "", company: "", status, link: "", skills: [], date: new Date().toISOString().slice(0,10), notes: ""
  });

  // ── Sidebar content (shared between desktop and mobile) ──
  const SidebarContent = () => (
    <>
      <div className="flex items-center gap-2 mb-8">
        <span className="text-2xl">🎯</span>
        <span className="font-black text-slate-800 dark:text-slate-100 text-lg tracking-tight">JobTrackr</span>
      </div>
      <nav className="flex flex-col gap-1">
        {[
          { id: "board",     icon: "▦",  label: "Board" },
          { id: "dashboard", icon: "📊", label: "Dashboard" },
        ].map(item => (
          <button key={item.id} onClick={() => { setView(item.id); setSidebarOpen(false); }}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors text-left ${
              view === item.id
                ? "bg-violet-50 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300"
                : "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
            }`}>
            <span>{item.icon}</span> {item.label}
          </button>
        ))}
      </nav>
      <div className="mt-auto">
        <div className="text-xs text-slate-300 dark:text-slate-600 text-center mb-3">Job Hunt 2026</div>
        {/* Dark mode toggle */}
        <button
          onClick={() => setDarkMode(d => !d)}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors border border-slate-100 dark:border-slate-700"
        >
          {darkMode ? "☀️" : "🌙"}
          <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>
        </button>
      </div>
    </>
  );

  return (
    <div className={`${darkMode ? "dark" : ""} min-h-screen`}>
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-50 dark:from-slate-900 dark:to-slate-800 font-sans transition-colors duration-200">

      {/* ── Mobile top bar ── */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-40 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-700 px-4 py-3 flex items-center gap-3">
        <button
          onClick={() => setSidebarOpen(o => !o)}
          className="text-slate-600 dark:text-slate-300 text-xl w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          {sidebarOpen ? "✕" : "☰"}
        </button>
        <div className="flex items-center gap-2">
          <span className="text-xl">🎯</span>
          <span className="font-black text-slate-800 dark:text-slate-100 text-base tracking-tight">JobTrackr</span>
        </div>
        <button
          onClick={() => setModal({ type: "add", status: "wishlist" })}
          className="btn-primary ml-auto text-xs px-4 py-2"
        >
          + Add Job
        </button>
      </div>

      {/* ── Mobile sidebar overlay ── */}
      {sidebarOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/40 z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ── Mobile sidebar drawer ── */}
      <aside className={`md:hidden fixed left-0 top-0 h-full w-52 bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-700 flex flex-col py-6 px-4 z-50 shadow-xl transition-transform duration-200 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <SidebarContent />
      </aside>

      {/* ── Desktop sidebar ── */}
      <aside className="hidden md:flex fixed left-0 top-0 h-full w-52 bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-700 flex-col py-6 px-4 z-40 shadow-sm">
        <SidebarContent />
      </aside>

      {/* ── Main content ── */}
      <main className="md:ml-52 flex flex-col min-h-screen pt-[56px] md:pt-0">

        {/* Top bar (desktop only — mobile top bar is separate above) */}
        <header className="hidden md:flex sticky top-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur border-b border-slate-100 dark:border-slate-700 z-30 px-6 py-3 items-center gap-4">
          <input
            className="flex-1 max-w-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-lg px-4 py-2 text-sm outline-none focus:border-violet-400 placeholder:text-slate-300 dark:placeholder:text-slate-500 text-slate-800 dark:text-slate-100"
            placeholder="🔍  Search company or role…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <button
            onClick={() => setModal({ type: "add", status: "wishlist" })}
            className="btn-primary ml-auto text-sm px-5 py-2"
          >
            + Add Job
          </button>
        </header>

        {/* Mobile search bar */}
        <div className="md:hidden px-4 pt-3 pb-2 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-700">
          <input
            className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-lg px-4 py-2 text-sm outline-none focus:border-violet-400 placeholder:text-slate-300 dark:placeholder:text-slate-500 text-slate-800 dark:text-slate-100"
            placeholder="🔍  Search…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className="flex-1 p-4 md:p-6 overflow-hidden">

          {view === "dashboard" ? (
            <div className="overflow-y-auto h-full">
              <h1 className="text-2xl font-black text-slate-800 dark:text-slate-100 mb-6">Dashboard</h1>
              <Stats jobs={jobs} />
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-6">
                {COLUMNS.map(col => {
                  const colJobs = jobs.filter(j => j.status === col.id);
                  return (
                    <div key={col.id} className="bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-sm border border-slate-100 dark:border-slate-700">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="w-3 h-3 rounded-full" style={{background: col.color}}></span>
                        <span className="text-sm font-bold text-slate-700 dark:text-slate-200">{col.label}</span>
                        <span className="ml-auto text-xs text-slate-400">{colJobs.length}</span>
                      </div>
                      {colJobs.slice(0,4).map(j => (
                        <div key={j.id} className="text-xs text-slate-500 dark:text-slate-400 py-1 border-b border-slate-50 dark:border-slate-700 last:border-0">
                          <span className="font-medium text-slate-700 dark:text-slate-200">{j.title}</span> @ {j.company}
                        </div>
                      ))}
                      {colJobs.length > 4 && <p className="text-xs text-slate-300 dark:text-slate-500 mt-1">+{colJobs.length-4} more</p>}
                    </div>
                  );
                })}
              </div>
            </div>

          ) : (
            <div className="flex flex-col h-full">
              <div className="flex-shrink-0 mb-4">
                <h1 className="text-2xl font-black text-slate-800 dark:text-slate-100 mb-0.5">Kanban Board</h1>
                <p className="text-sm text-slate-400 dark:text-slate-500">Drag cards between columns to update status</p>
              </div>
              {/* Horizontally scrollable columns container */}
              <div className="flex gap-5 overflow-x-auto pb-2 flex-1 min-h-0"
                style={{ scrollbarWidth: "thin" }}
              >
                {COLUMNS.map(col => (
                  <Column
                    key={col.id}
                    col={col}
                    jobs={jobsFor(col.id)}
                    onDragStart={handleDragStart}
                    onDragEnd={handleDragEnd}
                    onDrop={handleDrop}
                    onAddJob={(status) => setModal({ type: "add", status })}
                    onCardClick={(job) => setModal({ type: "edit", job })}
                    dragOverCol={dragOverCol}
                    setDragOverCol={setDragOverCol}
                    draggingId={draggingId}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Modals */}
      {modal?.type === "add" && (
        <Modal title="Add New Job" onClose={() => setModal(null)}>
          <JobForm initial={blankJob(modal.status)} onSave={handleSave} />
        </Modal>
      )}
      {modal?.type === "edit" && (
        <Modal title="Edit Job" onClose={() => setModal(null)}>
          <JobForm
            initial={modal.job}
            onSave={handleSave}
            onDelete={() => handleDelete(modal.job.id)}
          />
        </Modal>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');
        * { font-family: 'Plus Jakarta Sans', sans-serif; box-sizing: border-box; }

        .input {
          width: 100%; border: 1.5px solid #e2e8f0; border-radius: 10px;
          padding: 8px 12px; font-size: 13px; outline: none;
          transition: border-color .15s; color: #1e293b; background: #f8fafc;
        }
        .dark .input {
          border-color: #334155; color: #f1f5f9; background: #1e293b;
        }
        .input:focus { border-color: #7c3aed; background: white; }
        .dark .input:focus { background: #0f172a; border-color: #7c3aed; }

        .btn-primary {
          background: linear-gradient(135deg,#7c3aed,#6d28d9);
          color: white; border: none; border-radius: 10px;
          padding: 9px 18px; font-weight: 700; font-size: 13px;
          cursor: pointer; transition: opacity .15s, transform .1s;
        }
        .btn-primary:hover:not(:disabled) { opacity: .9; transform: translateY(-1px); }
        .btn-primary:disabled { opacity: .4; cursor: not-allowed; }

        .btn-secondary {
          background: #f1f5f9; color: #475569; border: 1.5px solid #e2e8f0;
          border-radius: 10px; font-weight: 600; font-size: 13px;
          cursor: pointer; transition: background .15s;
        }
        .dark .btn-secondary {
          background: #1e293b; color: #94a3b8; border-color: #334155;
        }
        .btn-secondary:hover { background: #e2e8f0; }
        .dark .btn-secondary:hover { background: #334155; }

        .btn-danger {
          background: #fef2f2; color: #dc2626; border: 1.5px solid #fecaca;
          border-radius: 10px; font-weight: 600; font-size: 13px;
          cursor: pointer; transition: background .15s;
        }
        .dark .btn-danger {
          background: #1e293b; color: #f87171; border-color: #7f1d1d;
        }
        .btn-danger:hover { background: #fee2e2; }
        .dark .btn-danger:hover { background: #2d1818; }

        .line-clamp-2 { display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }

        /* Custom scrollbar for columns */
        .overflow-y-auto::-webkit-scrollbar { width: 4px; }
        .overflow-y-auto::-webkit-scrollbar-track { background: transparent; }
        .overflow-y-auto::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 4px; }
        .dark .overflow-y-auto::-webkit-scrollbar-thumb { background: #334155; }

        /* Horizontal scrollbar for board */
        .overflow-x-auto::-webkit-scrollbar { height: 6px; }
        .overflow-x-auto::-webkit-scrollbar-track { background: transparent; }
        .overflow-x-auto::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 4px; }
        .dark .overflow-x-auto::-webkit-scrollbar-thumb { background: #334155; }
      `}</style>
    </div>
    </div>
  );
}
