import React, { useMemo, useState } from 'react';
import {
  X,
  CheckCircle2,
  Circle,
  Plus,
  Trash2,
  Clock,
  ListChecks,
  CalendarRange,
  Activity,
  Printer,
  UserCheck,
  Handshake,
  MessageCircle
} from 'lucide-react';
import {
  ONE_STOP_DIVISIONS,
  createDefaultProjectRundown,
  createDefaultProjectTasks,
  createDefaultProjectTimeline,
  createDefaultProjectVendors
} from '../../data/packageData';

const TIMELINE_STATUSES = ['Belum', 'Berjalan', 'Selesai'];
const VENDOR_CONFIRM_STATUSES = ['Belum', 'DP Vendor', 'Confirmed'];
const VENDOR_SOURCES = ['In-House', 'Partner WO', 'Vendor Luar Klien'];

export function ProjectWorkspaceModal({
  booking,
  woConfig,
  vendors = [],
  attires = [],
  paidAmount = 0,
  onUpdateProject,
  onClose
}) {
  const [activeTab, setActiveTab] = useState('monitor'); // 'monitor' | 'vendors' | 'checklist' | 'timeline' | 'rundown'

  // Add Project Vendor Form
  const [newVndDiv, setNewVndDiv] = useState('Makeup Artist (MUA)');
  const [newVndName, setNewVndName] = useState('');
  const [newVndSource, setNewVndSource] = useState('Partner WO');
  const [newVndContact, setNewVndContact] = useState('');
  const [newVndNote, setNewVndNote] = useState('');

  // Add Task Form
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDiv, setNewTaskDiv] = useState('Tim WO');
  const [newTaskPic, setNewTaskPic] = useState('');

  // Add Timeline Form
  const [newTlPhase, setNewTlPhase] = useState('H-7');
  const [newTlTitle, setNewTlTitle] = useState('');
  const [newTlPic, setNewTlPic] = useState('');

  // Add Rundown Form
  const [newRdTime, setNewRdTime] = useState('');
  const [newRdActivity, setNewRdActivity] = useState('');
  const [newRdPic, setNewRdPic] = useState('');
  const [newRdNote, setNewRdNote] = useState('');

  const tasks = useMemo(
    () => (booking?.tasks?.length ? booking.tasks : createDefaultProjectTasks()),
    [booking]
  );
  const timeline = useMemo(
    () => (booking?.timeline?.length ? booking.timeline : createDefaultProjectTimeline()),
    [booking]
  );
  const rundown = useMemo(
    () => (booking?.rundown?.length ? booking.rundown : createDefaultProjectRundown()),
    [booking]
  );
  const assignedVendors = useMemo(
    () => (booking?.assignedVendors?.length ? booking.assignedVendors : createDefaultProjectVendors()),
    [booking]
  );

  if (!booking) return null;

  const taskDone = tasks.filter((t) => t.done).length;
  const taskPct = tasks.length ? Math.round((taskDone / tasks.length) * 100) : 0;

  const tlDone = timeline.filter((t) => t.status === 'Selesai').length;
  const tlPct = timeline.length ? Math.round((tlDone / timeline.length) * 100) : 0;

  const checklistObj = booking.checklist || {};
  const divDone = ONE_STOP_DIVISIONS.filter((d) => Boolean(checklistObj[d.key])).length;
  const divPct = Math.round((divDone / ONE_STOP_DIVISIONS.length) * 100);

  const overallScore = Math.round((taskPct + tlPct + divPct) / 3);
  const contract = Number(booking.totalContract || 0);
  const payPct = contract > 0 ? Math.min(100, Math.round((paidAmount / contract) * 100)) : 0;

  // Task handlers
  const handleToggleTask = (taskId) => {
    const nextTasks = tasks.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t));
    onUpdateProject(booking.id, { tasks: nextTasks });
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    const nextTasks = [
      ...tasks,
      {
        id: `TSK-${Date.now().toString().slice(-4)}`,
        title: newTaskTitle.trim(),
        division: newTaskDiv,
        pic: newTaskPic.trim() || 'Tim WO',
        done: false
      }
    ];
    onUpdateProject(booking.id, { tasks: nextTasks });
    setNewTaskTitle('');
    setNewTaskPic('');
  };

  const handleDeleteTask = (taskId) => {
    onUpdateProject(booking.id, { tasks: tasks.filter((t) => t.id !== taskId) });
  };

  // Timeline handlers
  const handleUpdateTimelineStatus = (tlId, nextStatus) => {
    const nextTimeline = timeline.map((tl) =>
      tl.id === tlId ? { ...tl, status: nextStatus } : tl
    );
    onUpdateProject(booking.id, { timeline: nextTimeline });
  };

  const handleAddTimeline = (e) => {
    e.preventDefault();
    if (!newTlTitle.trim()) return;
    const nextTimeline = [
      ...timeline,
      {
        id: `TL-${Date.now().toString().slice(-4)}`,
        phase: newTlPhase.trim() || 'H-7',
        title: newTlTitle.trim(),
        pic: newTlPic.trim() || 'Project Officer',
        status: 'Belum'
      }
    ];
    onUpdateProject(booking.id, { timeline: nextTimeline });
    setNewTlTitle('');
    setNewTlPic('');
  };

  const handleDeleteTimeline = (tlId) => {
    onUpdateProject(booking.id, { timeline: timeline.filter((tl) => tl.id !== tlId) });
  };

  // Rundown handlers
  const handleAddRundown = (e) => {
    e.preventDefault();
    if (!newRdTime.trim() || !newRdActivity.trim()) return;
    const nextRundown = [
      ...rundown,
      {
        id: `RD-${Date.now().toString().slice(-4)}`,
        time: newRdTime.trim(),
        activity: newRdActivity.trim(),
        pic: newRdPic.trim() || 'All Crew WO',
        note: newRdNote.trim()
      }
    ];
    onUpdateProject(booking.id, { rundown: nextRundown });
    setNewRdTime('');
    setNewRdActivity('');
    setNewRdPic('');
    setNewRdNote('');
  };

  const handleDeleteRundown = (rdId) => {
    onUpdateProject(booking.id, { rundown: rundown.filter((r) => r.id !== rdId) });
  };

  // Assigned Vendors & Attire handlers
  const handleUpdateVendorField = (pvId, patch) => {
    const nextVendors = assignedVendors.map((v) =>
      v.id === pvId ? { ...v, ...patch } : v
    );
    onUpdateProject(booking.id, { assignedVendors: nextVendors });
  };

  const handleAddProjectVendor = (e) => {
    e.preventDefault();
    if (!newVndName.trim()) return;
    const cleaned = newVndContact.replace(/[^0-9]/g, '');
    const normalized = cleaned.startsWith('0') ? `62${cleaned.slice(1)}` : cleaned;

    const nextVendors = [
      ...assignedVendors,
      {
        id: `PV-${Date.now().toString().slice(-4)}`,
        division: newVndDiv,
        vendorName: newVndName.trim(),
        source: newVndSource,
        contact: normalized,
        status: 'Belum',
        note: newVndNote.trim()
      }
    ];
    onUpdateProject(booking.id, { assignedVendors: nextVendors });
    setNewVndName('');
    setNewVndContact('');
    setNewVndNote('');
  };

  const handleDeleteProjectVendor = (pvId) => {
    onUpdateProject(booking.id, {
      assignedVendors: assignedVendors.filter((v) => v.id !== pvId)
    });
  };

  const confirmedVendorCount = assignedVendors.filter((v) => v.status === 'Confirmed').length;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#1C221E]/65 backdrop-blur-xs flex items-center justify-center p-2.5 sm:p-5 overflow-y-auto animate-fadeIn"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#FAF8F3] rounded-3xl max-w-5xl w-full max-h-[92vh] overflow-hidden shadow-2xl border border-[#E6D7B9] flex flex-col"
      >
        {/* Top Bar */}
        <div className="bg-white px-5 sm:px-6 py-4 border-b border-[#E6D7B9] flex items-center justify-between gap-3 flex-shrink-0 no-print">
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-full bg-[#3F5E4D] text-white font-mono text-[10.5px] font-bold">
                {booking.id}
              </span>
              <span className="text-[11px] font-bold text-[#9A7B43]">
                {booking.eventDate} • {booking.venue}
              </span>
            </div>
            <h2 className="font-serif text-2xl font-bold text-[#1F2421] truncate mt-0.5">
              Ruang Proyek: {booking.coupleName}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-stone-100 hover:bg-[#EEF3EF] text-stone-600 flex items-center justify-center cursor-pointer flex-shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 5 Internal Tabs */}
        <div className="bg-white/80 px-5 sm:px-6 py-3 border-b border-[#E6D7B9]/70 flex flex-wrap gap-2 flex-shrink-0 no-print">
          {[
            { id: 'monitor', label: `Monitoring (${overallScore}%)`, icon: Activity },
            { id: 'vendors', label: `Vendor & Attire (${confirmedVendorCount}/${assignedVendors.length})`, icon: Handshake },
            { id: 'checklist', label: `Checklist (${taskDone}/${tasks.length})`, icon: ListChecks },
            { id: 'timeline', label: `Timeline (${tlDone}/${timeline.length})`, icon: CalendarRange },
            { id: 'rundown', label: `Rundown (${rundown.length})`, icon: Clock }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#3F5E4D] text-white shadow-xs'
                    : 'bg-white border border-stone-200 text-stone-600 hover:border-[#3F5E4D]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5 text-xs">
          {/* TAB 1: MONITORING PROGRES */}
          {activeTab === 'monitor' && (
            <div className="space-y-5 animate-fadeIn">
              {/* Project Officer + Overall Readiness */}
              <div className="bg-[#1C221E] text-white rounded-3xl p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                <div className="md:col-span-7 space-y-2">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#DFC38D] text-[10.5px] font-bold">
                    <UserCheck className="w-3.5 h-3.5" />
                    <span>Project Officer: {booking.projectOfficer || 'Sri Ayu Andhini'}</span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold">
                    Kesiapan Proyek: {overallScore}%
                  </h3>
                  <div className="w-full h-3 rounded-full bg-white/15 overflow-hidden">
                    <div
                      style={{ width: `${overallScore}%` }}
                      className="h-full rounded-full bg-gradient-to-r from-[#B5945B] to-emerald-400 transition-all duration-500"
                    />
                  </div>
                  <p className="text-[11.5px] text-stone-300">
                    Paket: <strong>{booking.packageName}</strong> • Status: <strong>{booking.status}</strong>
                  </p>
                </div>

                <div className="md:col-span-5 grid grid-cols-2 gap-2.5">
                  <div className="bg-white/8 rounded-2xl p-3.5">
                    <p className="text-[10px] text-stone-400 uppercase font-bold">Checklist Tugas</p>
                    <p className="font-serif text-2xl font-bold text-emerald-300 mt-0.5">{taskPct}%</p>
                    <p className="text-[10.5px] text-stone-300">{taskDone} dari {tasks.length} selesai</p>
                  </div>
                  <div className="bg-white/8 rounded-2xl p-3.5">
                    <p className="text-[10px] text-stone-400 uppercase font-bold">Timeline</p>
                    <p className="font-serif text-2xl font-bold text-[#DFC38D] mt-0.5">{tlPct}%</p>
                    <p className="text-[10.5px] text-stone-300">{tlDone} dari {timeline.length} fase</p>
                  </div>
                  <div className="bg-white/8 rounded-2xl p-3.5">
                    <p className="text-[10px] text-stone-400 uppercase font-bold">6 Divisi One Stop</p>
                    <p className="font-serif text-2xl font-bold text-white mt-0.5">{divPct}%</p>
                    <p className="text-[10.5px] text-stone-300">{divDone} dari 6 siap</p>
                  </div>
                  <div className="bg-white/8 rounded-2xl p-3.5">
                    <p className="text-[10px] text-stone-400 uppercase font-bold">Pembayaran</p>
                    <p className="font-serif text-2xl font-bold text-emerald-300 mt-0.5">{payPct}%</p>
                    <p className="text-[10.5px] text-stone-300">Rp{paidAmount.toLocaleString('id-ID')}</p>
                  </div>
                </div>
              </div>

              {/* Project Officer Quick Editor */}
              <div className="bg-white rounded-3xl p-5 border border-[#E6D7B9] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="font-bold text-stone-800">PIC / Project Officer Bertanggung Jawab</p>
                  <p className="text-[11px] text-stone-500">
                    Nama koordinator utama proyek pernikahan ini untuk koordinasi internal tim.
                  </p>
                </div>
                <input
                  type="text"
                  value={booking.projectOfficer || ''}
                  onChange={(e) => onUpdateProject(booking.id, { projectOfficer: e.target.value })}
                  placeholder="Nama Project Officer"
                  className="px-3.5 py-2 rounded-xl bg-stone-50 border border-stone-200 font-semibold text-xs sm:w-64"
                />
              </div>
            </div>
          )}

          {/* TAB 2: PENUGASAN VENDOR & ATTIRE PROYEK */}
          {activeTab === 'vendors' && (
            <div className="space-y-4 animate-fadeIn">
              <div className="bg-white rounded-3xl p-4 border border-[#E6D7B9] space-y-3">
                <p className="font-bold text-stone-800">
                  Kunci Vendor / Koleksi @pesona_attire / Vendor Luar Klien ke Proyek Ini
                </p>
                <form
                  onSubmit={handleAddProjectVendor}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2.5"
                >
                  <select
                    value={newVndDiv}
                    onChange={(e) => setNewVndDiv(e.target.value)}
                    className="sm:col-span-3 px-3 py-2 rounded-xl bg-stone-50 border border-stone-200"
                  >
                    <option value="Makeup Artist (MUA)">Makeup Artist (MUA)</option>
                    <option value="Dokumentasi (Foto & Video)">Dokumentasi (Foto &amp; Video)</option>
                    <option value="Wardrobe (@pesona_attire)">Wardrobe (@pesona_attire)</option>
                    <option value="Dekorasi & Pelaminan">Dekorasi &amp; Pelaminan</option>
                    <option value="Catering">Catering</option>
                    <option value="Entertainment & MC">Entertainment &amp; MC</option>
                  </select>
                  <input
                    type="text"
                    required
                    list="wo-vendor-attire-suggestions"
                    value={newVndName}
                    onChange={(e) => setNewVndName(e.target.value)}
                    placeholder="Nama Vendor / Kode Attire (mis. ATR-02 atau MUA Luar) *"
                    className="sm:col-span-4 px-3 py-2 rounded-xl bg-stone-50 border border-stone-200"
                  />
                  <datalist id="wo-vendor-attire-suggestions">
                    {vendors.map((v) => (
                      <option key={v.id} value={v.name} />
                    ))}
                    {attires.map((a) => (
                      <option key={a.id} value={`${a.code} — ${a.name}`} />
                    ))}
                  </datalist>
                  <select
                    value={newVndSource}
                    onChange={(e) => setNewVndSource(e.target.value)}
                    className="sm:col-span-2 px-2.5 py-2 rounded-xl bg-stone-50 border border-stone-200"
                  >
                    {VENDOR_SOURCES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={newVndContact}
                    onChange={(e) => setNewVndContact(e.target.value)}
                    placeholder="No. WA Vendor"
                    className="sm:col-span-2 px-3 py-2 rounded-xl bg-stone-50 border border-stone-200"
                  />
                  <button
                    type="submit"
                    className="sm:col-span-1 btn-glass-primary py-2 rounded-xl font-bold inline-flex items-center justify-center cursor-pointer"
                    title="Tambahkan vendor ke proyek"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                  <input
                    type="text"
                    value={newVndNote}
                    onChange={(e) => setNewVndNote(e.target.value)}
                    placeholder="Catatan teknis (mis. Call-time 05.00 WIB, ikut TM tanggal 18 Des, upgrade SDE...)"
                    className="sm:col-span-12 px-3 py-2 rounded-xl bg-stone-50 border border-stone-200"
                  />
                </form>
              </div>

              <div className="space-y-2.5">
                {assignedVendors.map((pv) => (
                  <div
                    key={pv.id}
                    className="bg-white rounded-2xl p-4 border border-[#E6D7B9]/80 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#EEF3EF] text-[#3F5E4D] text-[10.5px] font-bold">
                          {pv.division}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                            pv.source === 'In-House'
                              ? 'bg-[#F8F3E8] text-[#9A7B43] border-[#E6D7B9]'
                              : pv.source === 'Vendor Luar Klien'
                                ? 'bg-blue-50 text-blue-700 border-blue-200'
                                : 'bg-stone-50 text-stone-600 border-stone-200'
                          }`}
                        >
                          {pv.source}
                        </span>
                      </div>
                      <p className="font-bold text-stone-900 text-xs sm:text-sm">
                        {pv.vendorName}
                      </p>
                      {pv.note && <p className="text-[11px] text-stone-500">{pv.note}</p>}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 flex-shrink-0">
                      {pv.contact && (
                        <a
                          href={`https://api.whatsapp.com/send?phone=${pv.contact}&text=${encodeURIComponent(
                            `Halo tim ${pv.vendorName}, koordinasi acara *${booking.coupleName}* (${booking.eventDate} di ${booking.venue}) dari ${woConfig?.name || 'Pesona WO'}.`
                          )}`}
                          target="_blank"
                          rel="noreferrer"
                          className="px-2.5 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-[11px] font-bold inline-flex items-center gap-1"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>WA Vendor</span>
                        </a>
                      )}

                      <select
                        value={pv.status}
                        onChange={(e) =>
                          handleUpdateVendorField(pv.id, { status: e.target.value })
                        }
                        className={`px-3 py-1.5 rounded-xl border text-xs font-bold cursor-pointer ${
                          pv.status === 'Confirmed'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : pv.status === 'DP Vendor'
                              ? 'bg-amber-50 text-amber-800 border-amber-200'
                              : 'bg-stone-50 text-stone-600 border-stone-200'
                        }`}
                      >
                        {VENDOR_CONFIRM_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>

                      <button
                        type="button"
                        onClick={() => handleDeleteProjectVendor(pv.id)}
                        className="p-1.5 rounded-lg text-stone-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: CHECKLIST TUGAS INTERNAL */}
          {activeTab === 'checklist' && (
            <div className="space-y-4 animate-fadeIn">
              <form
                onSubmit={handleAddTask}
                className="bg-white rounded-3xl p-4 border border-[#E6D7B9] grid grid-cols-1 sm:grid-cols-12 gap-2.5"
              >
                <input
                  type="text"
                  required
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  placeholder="Tambah item checklist tugas baru..."
                  className="sm:col-span-5 px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
                />
                <select
                  value={newTaskDiv}
                  onChange={(e) => setNewTaskDiv(e.target.value)}
                  className="sm:col-span-3 px-3 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
                >
                  <option value="Tim WO">Tim WO</option>
                  <option value="Dekorasi">Dekorasi</option>
                  <option value="Wardrobe">Wardrobe</option>
                  <option value="Makeup">Makeup</option>
                  <option value="Catering">Catering</option>
                  <option value="Entertainment">Entertainment</option>
                </select>
                <input
                  type="text"
                  value={newTaskPic}
                  onChange={(e) => setNewTaskPic(e.target.value)}
                  placeholder="PIC (mis. Andhini)"
                  className="sm:col-span-2 px-3 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
                />
                <button
                  type="submit"
                  className="sm:col-span-2 btn-glass-primary py-2.5 rounded-xl font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tambah</span>
                </button>
              </form>

              <div className="bg-white rounded-3xl border border-[#E6D7B9]/80 divide-y divide-stone-100 overflow-hidden">
                {tasks.map((task) => (
                  <div
                    key={task.id}
                    className="p-4 flex items-center justify-between gap-3 hover:bg-stone-50/70"
                  >
                    <button
                      type="button"
                      onClick={() => handleToggleTask(task.id)}
                      className="flex items-start gap-3 text-left flex-1 min-w-0 cursor-pointer"
                    >
                      {task.done ? (
                        <CheckCircle2 className="w-5 h-5 text-[#3F5E4D] flex-shrink-0 mt-0.5" />
                      ) : (
                        <Circle className="w-5 h-5 text-stone-300 flex-shrink-0 mt-0.5" />
                      )}
                      <div className="min-w-0">
                        <p
                          className={`font-semibold text-xs sm:text-sm ${
                            task.done ? 'line-through text-stone-400' : 'text-stone-900'
                          }`}
                        >
                          {task.title}
                        </p>
                        <p className="text-[11px] text-stone-500 mt-0.5">
                          <span className="font-bold text-[#3F5E4D]">{task.division}</span> • PIC:{' '}
                          {task.pic}
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDeleteTask(task.id)}
                      className="p-1.5 rounded-lg text-stone-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: TIMELINE PERSIAPAN */}
          {activeTab === 'timeline' && (
            <div className="space-y-4 animate-fadeIn">
              <form
                onSubmit={handleAddTimeline}
                className="bg-white rounded-3xl p-4 border border-[#E6D7B9] grid grid-cols-1 sm:grid-cols-12 gap-2.5"
              >
                <input
                  type="text"
                  value={newTlPhase}
                  onChange={(e) => setNewTlPhase(e.target.value)}
                  placeholder="Fase (H-7)"
                  className="sm:col-span-2 px-3 py-2.5 rounded-xl bg-stone-50 border border-stone-200 font-bold"
                />
                <input
                  type="text"
                  required
                  value={newTlTitle}
                  onChange={(e) => setNewTlTitle(e.target.value)}
                  placeholder="Milestone persiapan (mis. Final Cek Sound & Katering) *"
                  className="sm:col-span-5 px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
                />
                <input
                  type="text"
                  value={newTlPic}
                  onChange={(e) => setNewTlPic(e.target.value)}
                  placeholder="PIC Tim"
                  className="sm:col-span-3 px-3 py-2.5 rounded-xl bg-stone-50 border border-stone-200"
                />
                <button
                  type="submit"
                  className="sm:col-span-2 btn-glass-primary py-2.5 rounded-xl font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tambah</span>
                </button>
              </form>

              <div className="space-y-2.5">
                {timeline.map((tl) => (
                  <div
                    key={tl.id}
                    className="bg-white rounded-2xl p-4 border border-[#E6D7B9]/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="px-3 py-1.5 rounded-xl bg-[#EEF3EF] border border-[#CBD9CF] text-[#3F5E4D] font-mono text-xs font-bold flex-shrink-0">
                        {tl.phase}
                      </span>
                      <div className="min-w-0">
                        <p className="font-bold text-stone-900 text-xs sm:text-sm">{tl.title}</p>
                        <p className="text-[11px] text-stone-500">PIC: {tl.pic}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0">
                      <select
                        value={tl.status}
                        onChange={(e) => handleUpdateTimelineStatus(tl.id, e.target.value)}
                        className={`px-3 py-1.5 rounded-xl border text-xs font-bold cursor-pointer ${
                          tl.status === 'Selesai'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : tl.status === 'Berjalan'
                              ? 'bg-amber-50 text-amber-800 border-amber-200'
                              : 'bg-stone-50 text-stone-600 border-stone-200'
                        }`}
                      >
                        {TIMELINE_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => handleDeleteTimeline(tl.id)}
                        className="p-1.5 rounded-lg text-stone-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: MASTER RUNDOWN HARI-H (+ CETAK) */}
          {activeTab === 'rundown' && (
            <div className="space-y-4 animate-fadeIn">
              <div className="flex flex-wrap items-center justify-between gap-2 no-print">
                <p className="text-stone-600 font-medium">
                  Susun &amp; cetak Master Rundown Hari-H untuk dibagikan ke seluruh crew HT dan vendor.
                </p>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="btn-glass-primary px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Cetak Master Rundown</span>
                </button>
              </div>

              <form
                onSubmit={handleAddRundown}
                className="bg-white rounded-3xl p-4 border border-[#E6D7B9] grid grid-cols-1 sm:grid-cols-12 gap-2.5 no-print"
              >
                <input
                  type="text"
                  required
                  value={newRdTime}
                  onChange={(e) => setNewRdTime(e.target.value)}
                  placeholder="Jam (10:30 - 11:00) *"
                  className="sm:col-span-2 px-3 py-2 rounded-xl bg-stone-50 border border-stone-200 font-mono"
                />
                <input
                  type="text"
                  required
                  value={newRdActivity}
                  onChange={(e) => setNewRdActivity(e.target.value)}
                  placeholder="Sesi Acara *"
                  className="sm:col-span-4 px-3 py-2 rounded-xl bg-stone-50 border border-stone-200"
                />
                <input
                  type="text"
                  value={newRdPic}
                  onChange={(e) => setNewRdPic(e.target.value)}
                  placeholder="PIC Crew"
                  className="sm:col-span-2 px-3 py-2 rounded-xl bg-stone-50 border border-stone-200"
                />
                <input
                  type="text"
                  value={newRdNote}
                  onChange={(e) => setNewRdNote(e.target.value)}
                  placeholder="Catatan Vendor/Cue"
                  className="sm:col-span-2 px-3 py-2 rounded-xl bg-stone-50 border border-stone-200"
                />
                <button
                  type="submit"
                  className="sm:col-span-2 btn-glass-primary py-2 rounded-xl font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tambah</span>
                </button>
              </form>

              <div
                id="printable-invoice"
                className="bg-white rounded-3xl border border-[#E6D7B9] overflow-hidden"
              >
                <div className="p-4 sm:p-5 bg-[#EEF3EF]/70 border-b border-[#CBD9CF] flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#9A7B43]">
                      MASTER RUNDOWN HARI-H • {woConfig?.name || 'Pesona Wedding Organizer'}
                    </p>
                    <h3 className="font-serif text-xl font-bold text-[#1F2421]">
                      {booking.coupleName} ({booking.eventDate}) — {booking.venue}
                    </h3>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#3F5E4D]">
                    PO: {booking.projectOfficer || 'Andhini'}
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-stone-50 border-b border-stone-200 text-[10.5px] uppercase text-stone-500">
                      <tr>
                        <th className="px-4 py-3 whitespace-nowrap">Waktu (WIB)</th>
                        <th className="px-4 py-3">Kegiatan / Sesi</th>
                        <th className="px-4 py-3">PIC Crew</th>
                        <th className="px-4 py-3">Catatan Teknis / Cue</th>
                        <th className="px-4 py-3 text-right no-print">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      {rundown.map((r) => (
                        <tr key={r.id} className="hover:bg-stone-50/70">
                          <td className="px-4 py-3 font-mono font-bold text-[#3F5E4D] whitespace-nowrap">
                            {r.time}
                          </td>
                          <td className="px-4 py-3 font-semibold text-stone-900">
                            {r.activity}
                          </td>
                          <td className="px-4 py-3 text-stone-700 whitespace-nowrap">
                            {r.pic}
                          </td>
                          <td className="px-4 py-3 text-stone-600">{r.note || '-'}</td>
                          <td className="px-4 py-3 text-right no-print">
                            <button
                              type="button"
                              onClick={() => handleDeleteRundown(r.id)}
                              className="p-1.5 rounded-lg text-stone-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
