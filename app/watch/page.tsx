"use client";

import { useState, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import {
  Play, Pause, Volume2, VolumeX, Maximize2, Minimize2,
  BookOpen, Trash2, Download, Clock, ChevronLeft, ChevronRight,
  Settings, SkipBack, SkipForward, PanelLeftClose, PanelLeftOpen,
  Highlighter, Bold, Italic, List, Hash, Save, Mic
} from "lucide-react";

// --- Utility ---
function formatTime(sec: number) {
  const m = Math.floor(sec / 60).toString().padStart(2, "0");
  const s = Math.floor(sec % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

// --- Mock course data ---
const COURSE = {
  title: "Advanced React Patterns",
  instructor: "Sarah Chen",
  module: "Module 3: Performance & Architecture",
  lectures: [
    { id: 1, title: "Introduction to Memoization", duration: "14:32", done: true },
    { id: 2, title: "useMemo & useCallback Deep Dive", duration: "22:08", done: true },
    { id: 3, title: "Code Splitting Strategies", duration: "18:45", done: false, active: true },
    { id: 4, title: "Virtualization with react-window", duration: "20:12", done: false },
    { id: 5, title: "Profiling & DevTools", duration: "16:30", done: false },
  ],
};

const SAVED_NOTES = [
  { id: 1, time: "02:14", content: "React.memo shallow-compares props — remember to wrap with useMemo for object props." },
  { id: 2, time: "07:45", content: "useCallback dependency array must include every variable from the outer scope that changes." },
];

export default function LectureNotesPage() {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState([80]);
  const [progress, setProgress] = useState([28]);
  const [fullVideo, setFullVideo] = useState(false);
  const [collapseNav, setCollapseNav] = useState(false);
  const [noteText, setNoteText] = useState("");
  const [notes, setNotes] = useState(SAVED_NOTES);
  const [activeTab, setActiveTab] = useState("notes"); // notes | transcript
  const [speed, setSpeed] = useState(1);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const currentTime = formatTime((progress[0] / 100) * 1325);
  const totalTime = "22:05";

  const saveNote = useCallback(() => {
    if (!noteText.trim()) return;
    setNotes((prev) => [
      { id: Date.now(), time: currentTime, content: noteText.trim() },
      ...prev,
    ]);
    setNoteText("");
    textareaRef.current?.focus();
  }, [noteText, currentTime]);

  const deleteNote = (id:any) => setNotes((prev) => prev.filter((n) => n.id !== id));

  const insertFormat = (before:any, after = "") => {
    const ta:any = textareaRef.current;
    if (!ta) return;
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const selected = noteText.slice(start, end);
    const newText = noteText.slice(0, start) + before + selected + after + noteText.slice(end);
    setNoteText(newText);
    setTimeout(() => {
      ta.focus();
      ta.setSelectionRange(start + before.length, start + before.length + selected.length);
    }, 0);
  };

  return (
    <TooltipProvider>
      <div className="h-screen flex flex-col bg-[#0c0e14] text-[#e8eaf0] font-['DM_Sans',sans-serif] overflow-hidden">
        {/* ── Top Bar ── */}
        <header className="flex items-center justify-between px-5 py-3 border-b border-white/[0.07] bg-[#0f1117]/90 backdrop-blur-sm z-10 flex-shrink-0">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setCollapseNav(!collapseNav)}
              className="text-white/40 hover:text-white/80 transition-colors"
            >
              {collapseNav ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
            </button>
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-white/30 uppercase tracking-widest font-medium">{COURSE.module}</span>
              <span className="text-white/20">›</span>
              <span className="text-[13px] text-white/70 font-medium">Code Splitting Strategies</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="text-[10px] border-emerald-500/30 text-emerald-400 bg-emerald-500/10 px-2 py-0.5">
              3 / 5 Lectures
            </Badge>
            <div className="w-24 h-1 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full w-[60%] bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full" />
            </div>
            <span className="text-[11px] text-white/30">60%</span>
          </div>
        </header>

        {/* ── Main Content ── */}
        <div className="flex flex-1 overflow-hidden">

          {/* ── Left Nav (Lectures) ── */}
          {!collapseNav && (
            <aside className="w-64 flex-shrink-0 border-r border-white/[0.07] bg-[#0f1117] flex flex-col">
              <div className="px-4 py-3 border-b border-white/[0.06]">
                <p className="text-[11px] uppercase tracking-widest text-white/30 font-medium">Course Content</p>
              </div>
              <ScrollArea className="flex-1">
                <div className="py-2 px-2">
                  {COURSE.lectures.map((lec, i) => (
                    <button
                      key={lec.id}
                      className={`w-full text-left px-3 py-2.5 rounded-lg mb-0.5 flex items-start gap-3 group transition-all
                        ${lec.active ? "bg-violet-600/20 border border-violet-500/30" : "hover:bg-white/[0.04] border border-transparent"}`}
                    >
                      <div className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-[10px] font-bold border
                        ${lec.done ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-400" :
                          lec.active ? "bg-violet-500/20 border-violet-500/50 text-violet-300" :
                          "bg-white/5 border-white/10 text-white/20"}`}>
                        {lec.done ? "✓" : i + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-[12px] leading-snug font-medium truncate ${lec.active ? "text-violet-200" : lec.done ? "text-white/50" : "text-white/60"}`}>
                          {lec.title}
                        </p>
                        <p className="text-[11px] text-white/25 mt-0.5 flex items-center gap-1">
                          <Clock size={9} />{lec.duration}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </ScrollArea>
            </aside>
          )}

          {/* ── Video Panel ── */}
          <div className={`flex flex-col ${fullVideo ? "flex-1" : "flex-[1.1]"} min-w-0 border-r border-white/[0.07]`}>
            {/* Video Area */}
            <div className="relative flex-1 bg-black flex items-center justify-center overflow-hidden group">
              {/* Fake video placeholder */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#141629] to-[#0a0c13]" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  {/* Fake video frame decoration */}
                  <div className="w-80 h-48 bg-gradient-to-br from-violet-900/30 to-fuchsia-900/20 rounded-xl border border-white/10 flex items-center justify-center backdrop-blur-sm">
                    <div className="text-center space-y-3">
                      <div className="w-14 h-14 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mx-auto backdrop-blur-sm">
                        <Play size={22} className="text-white ml-1" />
                      </div>
                      <p className="text-[12px] text-white/40">Code Splitting Strategies</p>
                      <p className="text-[11px] text-white/20">by {COURSE.instructor}</p>
                    </div>
                  </div>
                  {/* Subtle grid overlay */}
                  <div className="absolute inset-0 rounded-xl opacity-10"
                    style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.1) 1px,transparent 1px)", backgroundSize: "20px 20px" }}
                  />
                </div>
              </div>

              {/* Video overlay controls on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-6">
                <button className="w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center hover:bg-black/70 transition-colors">
                  <SkipBack size={16} className="text-white" />
                </button>
                <button
                  onClick={() => setPlaying(!playing)}
                  className="w-14 h-14 rounded-full bg-violet-600/90 backdrop-blur-sm flex items-center justify-center hover:bg-violet-500 transition-colors shadow-lg shadow-violet-900/50"
                >
                  {playing ? <Pause size={22} className="text-white" /> : <Play size={22} className="text-white ml-1" />}
                </button>
                <button className="w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center hover:bg-black/70 transition-colors">
                  <SkipForward size={16} className="text-white" />
                </button>
              </div>
            </div>

            {/* Video Controls Bar */}
            <div className="bg-[#0d0f1a] border-t border-white/[0.06] px-4 py-3 space-y-2 flex-shrink-0">
              {/* Progress Slider */}
              <div className="flex items-center gap-3">
                <span className="text-[11px] text-white/30 font-mono tabular-nums">{currentTime}</span>
                <Slider
                  value={progress}
                  onValueChange={setProgress}
                  max={100}
                  step={0.1}
                  className="flex-1 [&>span:first-child]:bg-white/10 [&>span:first-child>span]:bg-gradient-to-r [&>span:first-child>span]:from-violet-500 [&>span:first-child>span]:to-fuchsia-500"
                />
                <span className="text-[11px] text-white/30 font-mono tabular-nums">{totalTime}</span>
              </div>

              {/* Control Buttons */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button onClick={() => setPlaying(!playing)} className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white/[0.08] text-white/70 hover:text-white transition-all">
                    {playing ? <Pause size={15} /> : <Play size={15} />}
                  </button>
                  <button onClick={() => setMuted(!muted)} className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white/[0.08] text-white/70 hover:text-white transition-all">
                    {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                  </button>
                  <div className="w-20">
                    <Slider value={volume} onValueChange={setVolume} max={100} step={1}
                      className="[&>span:first-child]:bg-white/10 [&>span:first-child>span]:bg-white/50" />
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {[0.5, 1, 1.25, 1.5, 2].map((s) => (
                    <button key={s} onClick={() => setSpeed(s)}
                      className={`text-[10px] px-2 py-1 rounded font-medium transition-all
                        ${speed === s ? "bg-violet-600 text-white" : "text-white/30 hover:text-white/60 hover:bg-white/[0.06]"}`}>
                      {s}×
                    </button>
                  ))}
                  <Separator orientation="vertical" className="h-4 bg-white/10 mx-1" />
                  <button onClick={() => setFullVideo(!fullVideo)} className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white/[0.08] text-white/50 hover:text-white transition-all">
                    {fullVideo ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
                  </button>
                </div>
              </div>
            </div>

            {/* Lecture Info */}
            <div className="px-5 py-3 border-t border-white/[0.06] bg-[#0c0e14] flex items-center justify-between flex-shrink-0">
              <div>
                <h2 className="text-[15px] font-semibold text-white/90 leading-tight">Code Splitting Strategies</h2>
                <p className="text-[12px] text-white/35 mt-0.5">Lecture 3 · {COURSE.instructor}</p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="text-[11px] h-7 bg-transparent border-white/10 text-white/40 hover:text-white hover:border-white/20 hover:bg-white/[0.05]">
                  <ChevronLeft size={12} className="mr-1" /> Prev
                </Button>
                <Button size="sm" className="text-[11px] h-7 bg-violet-600 hover:bg-violet-500 border-0">
                  Next <ChevronRight size={12} className="ml-1" />
                </Button>
              </div>
            </div>
          </div>

          {/* ── Notes Panel ── */}
          {!fullVideo && (
            <div className="flex-1 flex flex-col min-w-0 min-w-[320px]">
              {/* Panel Header / Tabs */}
              <div className="flex items-center border-b border-white/[0.07] bg-[#0f1117] px-4 flex-shrink-0">
                {[
                  { id: "notes", label: "Notes", icon: <BookOpen size={13} /> },
                  { id: "transcript", label: "Transcript", icon: <Mic size={13} /> },
                ].map((tab) => (
                  <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-1.5 px-3 py-3.5 text-[12px] font-medium border-b-2 transition-all -mb-px
                      ${activeTab === tab.id ? "border-violet-500 text-violet-300" : "border-transparent text-white/35 hover:text-white/60"}`}>
                    {tab.icon}{tab.label}
                  </button>
                ))}
                <div className="ml-auto flex items-center gap-1.5 py-2">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button className="w-7 h-7 rounded flex items-center justify-center text-white/30 hover:text-white/70 hover:bg-white/[0.06] transition-all">
                        <Download size={13} />
                      </button>
                    </TooltipTrigger>
                    <TooltipContent side="bottom" className="text-[11px]">Export Notes</TooltipContent>
                  </Tooltip>
                </div>
              </div>

              {activeTab === "notes" ? (
                <>
                  {/* Note Editor */}
                  <div className="border-b border-white/[0.06] flex-shrink-0 bg-[#0c0e14]">
                    {/* Formatting toolbar */}
                    <div className="flex items-center gap-0.5 px-3 pt-2.5 pb-2">
                      {[
                        { icon: <Bold size={12} />, action: () => insertFormat("**", "**"), tip: "Bold" },
                        { icon: <Italic size={12} />, action: () => insertFormat("_", "_"), tip: "Italic" },
                        { icon: <Highlighter size={12} />, action: () => insertFormat("==", "=="), tip: "Highlight" },
                        { icon: <List size={12} />, action: () => insertFormat("\n- "), tip: "List" },
                        { icon: <Hash size={12} />, action: () => insertFormat("### "), tip: "Heading" },
                      ].map((item, i) => (
                        <Tooltip key={i}>
                          <TooltipTrigger asChild>
                            <button onClick={item.action}
                              className="w-7 h-7 rounded flex items-center justify-center text-white/30 hover:text-white/70 hover:bg-white/[0.06] transition-all">
                              {item.icon}
                            </button>
                          </TooltipTrigger>
                          <TooltipContent side="bottom" className="text-[11px]">{item.tip}</TooltipContent>
                        </Tooltip>
                      ))}
                      <Separator orientation="vertical" className="h-4 bg-white/10 mx-1" />
                      <span className="text-[10px] text-white/20 flex items-center gap-1 ml-1">
                        <Clock size={9} /> {currentTime}
                      </span>
                    </div>

                    <textarea
                      ref={textareaRef}
                      value={noteText}
                      onChange={(e) => setNoteText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) saveNote();
                      }}
                      placeholder="Start typing your notes… (⌘ + Enter to save)"
                      className="w-full bg-transparent text-[13px] text-white/75 placeholder-white/20 resize-none px-4 pb-3 outline-none leading-relaxed min-h-[120px] font-['DM_Mono',monospace]"
                    />

                    <div className="flex justify-between items-center px-3 pb-3">
                      <span className="text-[10px] text-white/20">
                        {noteText.length > 0 ? `${noteText.length} chars` : "⌘+Enter to save"}
                      </span>
                      <Button size="sm" onClick={saveNote} disabled={!noteText.trim()}
                        className="h-7 text-[11px] bg-violet-600 hover:bg-violet-500 disabled:opacity-25 disabled:cursor-not-allowed border-0 gap-1.5">
                        <Save size={11} /> Save Note
                      </Button>
                    </div>
                  </div>

                  {/* Saved Notes */}
                  <ScrollArea className="flex-1">
                    <div className="p-4 space-y-3">
                      {notes.length === 0 && (
                        <div className="flex flex-col items-center justify-center py-16 text-center space-y-2">
                          <BookOpen size={28} className="text-white/10" />
                          <p className="text-[12px] text-white/25">No notes yet.</p>
                          <p className="text-[11px] text-white/15">Start typing above to capture insights.</p>
                        </div>
                      )}
                      {notes.map((note) => (
                        <div key={note.id}
                          className="group relative rounded-xl border border-white/[0.07] bg-white/[0.03] p-3.5 hover:border-white/[0.12] hover:bg-white/[0.05] transition-all">
                          <div className="flex items-center justify-between mb-2">
                            <button className="text-[10px] font-mono text-violet-400/70 bg-violet-500/10 border border-violet-500/20 px-2 py-0.5 rounded-md hover:bg-violet-500/20 transition-colors flex items-center gap-1">
                              <Clock size={8} /> {note.time}
                            </button>
                            <button onClick={() => deleteNote(note.id)}
                              className="opacity-0 group-hover:opacity-100 text-white/20 hover:text-red-400 transition-all">
                              <Trash2 size={12} />
                            </button>
                          </div>
                          <p className="text-[12.5px] text-white/65 leading-relaxed">{note.content}</p>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </>
              ) : (
                /* Transcript Tab */
                <ScrollArea className="flex-1">
                  <div className="p-4 space-y-4">
                    {[
                      { time: "00:00", text: "Welcome back everyone. Today we're going to explore code splitting, one of the most impactful performance optimization techniques in React." },
                      { time: "01:12", text: "Code splitting allows you to split your bundle into smaller chunks, which can then be loaded on demand." },
                      { time: "03:45", text: "The simplest way to introduce code splitting is through dynamic imports. React.lazy and Suspense work together to handle this." },
                      { time: "06:20", text: "Let me show you how to wrap a component with React.lazy — it takes a function that returns a dynamic import." },
                      { time: "09:01", text: "Route-based splitting is the most common pattern. Instead of splitting individual components, you split at the page level." },
                      { time: "12:40", text: "Preloading strategies help bridge the gap — you can trigger lazy imports before the user even clicks a link." },
                    ].map((line) => (
                      <div key={line.time} className="flex gap-3 group cursor-pointer">
                        <button className="text-[10px] font-mono text-violet-400/50 mt-0.5 hover:text-violet-400 transition-colors flex-shrink-0 bg-violet-500/0 hover:bg-violet-500/10 px-1.5 py-0.5 rounded">
                          {line.time}
                        </button>
                        <p className="text-[12.5px] text-white/50 leading-relaxed group-hover:text-white/75 transition-colors">{line.text}</p>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              )}
            </div>
          )}
        </div>
      </div>
    </TooltipProvider>
  );
}