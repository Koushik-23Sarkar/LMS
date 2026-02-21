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
  Highlighter, Bold, Italic, List, Hash, Save, Mic, Sparkles, Share2
} from "lucide-react";

// --- Utility ---
function formatTime(sec: number) {
  const m = Math.floor(sec / 60).toString().padStart(2, "0");
  const s = Math.floor(sec % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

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
  { id: 2, time: "07:45", content: "useCallback dependency array must include every variable from the outer scope." },
];

export default function EnhancedLecturePage() {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState([80]);
  const [progress, setProgress] = useState([28]);
  const [fullVideo, setFullVideo] = useState(false);
  const [collapseNav, setCollapseNav] = useState(false);
  const [noteText, setNoteText] = useState("");
  const [notes, setNotes] = useState(SAVED_NOTES);
  const [activeTab, setActiveTab] = useState("notes");
  const [speed, setSpeed] = useState(1);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const currentTime = formatTime((progress[0] / 100) * 1325);
  const totalTime = "22:05";

  const saveNote = useCallback(() => {
    if (!noteText.trim()) return;
    setNotes((prev) => [{ id: Date.now(), time: currentTime, content: noteText.trim() }, ...prev]);
    setNoteText("");
  }, [noteText, currentTime]);

  return (
    <TooltipProvider>
      <div className="h-screen flex flex-col bg-[#05060a] text-slate-200 font-sans overflow-hidden">
        
        {/* ── Header: Glassmorphism ── */}
        <header className="h-16 flex items-center justify-between px-6 border-b border-white/5 bg-[#090b11]/80 backdrop-blur-xl z-20 flex-shrink-0">
          <div className="flex items-center gap-6">
            <button onClick={() => setCollapseNav(!collapseNav)} className="p-2 hover:bg-white/5 rounded-lg transition-colors text-slate-400">
              {collapseNav ? <PanelLeftOpen size={20} /> : <PanelLeftClose size={20} />}
            </button>
            <div className="hidden md:flex flex-col">
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-violet-400 font-bold">
                <Sparkles size={10} />
                {COURSE.title}
              </div>
              <h1 className="text-sm font-semibold text-white tracking-tight">3.3 {COURSE.lectures[2].title}</h1>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end gap-1">
              <div className="flex items-center gap-3">
                 <span className="text-[10px] font-mono text-slate-500">PROGRESS</span>
                 <span className="text-[10px] font-bold text-slate-300">60%</span>
              </div>
              <div className="w-32 h-1 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full w-[60%] bg-gradient-to-r from-violet-600 to-indigo-400 shadow-[0_0_8px_rgba(139,92,246,0.5)]" />
              </div>
            </div>
            <Separator orientation="vertical" className="h-8 bg-white/5 mx-2" />
            <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white"><Share2 size={18}/></Button>
            <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white"><Settings size={18}/></Button>
          </div>
        </header>

        <div className="flex flex-1 overflow-hidden relative">
          
          {/* ── Sidebar: Depth & Blur ── */}
          {!collapseNav && (
            <aside className="w-72 flex-shrink-0 bg-[#090b11]/50 border-r border-white/5 flex flex-col animate-in slide-in-from-left duration-300">
              <div className="p-4 flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-500 tracking-widest uppercase">Curriculum</span>
                <Badge className="bg-violet-500/10 text-violet-400 border-violet-500/20 text-[10px]">5 Lessons</Badge>
              </div>
              <ScrollArea className="flex-1 px-3">
                <div className="space-y-1 pb-6">
                  {COURSE.lectures.map((lec, i) => (
                    <button key={lec.id} className={`w-full group relative flex items-center gap-3 p-3 rounded-xl transition-all duration-200 ${lec.active ? "bg-violet-600/10 border border-violet-500/20 shadow-[0_0_15px_rgba(139,92,246,0.05)]" : "hover:bg-white/[0.03] border border-transparent"}`}>
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-[11px] font-bold transition-colors ${lec.done ? "bg-emerald-500/10 text-emerald-400" : lec.active ? "bg-violet-500 text-white" : "bg-slate-800 text-slate-500"}`}>
                        {lec.done ? "✓" : `0${i + 1}`}
                      </div>
                      <div className="flex-1 text-left min-w-0">
                        <p className={`text-[13px] font-medium truncate ${lec.active ? "text-white" : "text-slate-400"}`}>{lec.title}</p>
                        <p className="text-[10px] text-slate-600 flex items-center gap-1 mt-0.5"><Clock size={10}/> {lec.duration}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </ScrollArea>
            </aside>
          )}

          {/* ── Center: Cinema Experience ── */}
          <main className="flex-1 flex flex-col bg-black relative">
            <div className="flex-1 flex flex-col items-center justify-center p-4 md:p-8">
              <div className="relative w-full max-w-5xl aspect-video rounded-2xl overflow-hidden shadow-2xl shadow-violet-900/20 border border-white/10 group">
                {/* Video Placeholder Gradient */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[#0a0c14] via-[#161a2d] to-[#0a0c14]" />
                
                {/* Floating Glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/2 h-1/2 bg-violet-600/20 blur-[120px] rounded-full" />

                <div className="absolute inset-0 flex items-center justify-center">
                  <button onClick={() => setPlaying(!playing)} className="w-20 h-20 rounded-full bg-white/5 backdrop-blur-md border border-white/10 flex items-center justify-center hover:scale-110 transition-transform hover:bg-white/10">
                    {playing ? <Pause size={32} className="text-white fill-white" /> : <Play size={32} className="text-white fill-white ml-1" />}
                  </button>
                </div>

                {/* Video HUD Overlay */}
                <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Slider value={progress} onValueChange={setProgress} max={100} step={0.1} className="mb-4 cursor-pointer" />
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <button className="text-white/80 hover:text-white transition-colors"><SkipBack size={20}/></button>
                      <button onClick={() => setPlaying(!playing)} className="text-white">{playing ? <Pause size={24}/> : <Play size={24}/>}</button>
                      <button className="text-white/80 hover:text-white transition-colors"><SkipForward size={20}/></button>
                      <div className="flex items-center gap-2 ml-4">
                        <Volume2 size={18} className="text-white/60"/>
                        <div className="w-20"><Slider value={volume} onValueChange={setVolume} max={100} /></div>
                      </div>
                      <span className="text-[12px] font-mono text-white/60 ml-2">{currentTime} / {totalTime}</span>
                    </div>
                    <div className="flex items-center gap-3">
                       <Badge variant="secondary" className="bg-white/10 text-white border-0 hover:bg-white/20 cursor-pointer">1.5x</Badge>
                       <button onClick={() => setFullVideo(!fullVideo)} className="text-white/80 hover:text-white"><Maximize2 size={20}/></button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Navigation Arrows (Outside Video) */}
              <div className="w-full max-w-5xl mt-6 flex justify-between items-center">
                <Button variant="ghost" className="text-slate-400 hover:text-white hover:bg-white/5">
                  <ChevronLeft className="mr-2" size={16}/> Previous Lesson
                </Button>
                <div className="text-center">
                   <h2 className="text-lg font-bold text-white leading-none">Code Splitting Strategies</h2>
                   <p className="text-xs text-slate-500 mt-1">Instructor: Sarah Chen</p>
                </div>
                <Button className="bg-violet-600 hover:bg-violet-500 text-white border-0 px-6">
                  Next Lesson <ChevronRight className="ml-2" size={16}/>
                </Button>
              </div>
            </div>
          </main>

          {/* ── Right Panel: Productivity Center ── */}
          {!fullVideo && (
            <aside className="w-[400px] flex-shrink-0 bg-[#090b11] border-l border-white/5 flex flex-col">
              <div className="flex p-2 bg-black/20 m-4 rounded-xl">
                {['notes', 'transcript'].map((t) => (
                  <button key={t} onClick={() => setActiveTab(t)} className={`flex-1 py-2 text-[12px] font-bold rounded-lg transition-all ${activeTab === t ? "bg-white/5 text-white shadow-sm" : "text-slate-500 hover:text-slate-300"}`}>
                    {t.toUpperCase()}
                  </button>
                ))}
              </div>

              <div className="flex-1 flex flex-col min-h-0 px-4">
                {activeTab === 'notes' && (
                  <>
                    <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4 mb-4 focus-within:border-violet-500/50 transition-colors">
                      <div className="flex gap-2 mb-3 text-slate-500">
                        <button className="hover:text-violet-400 transition-colors"><Bold size={14}/></button>
                        <button className="hover:text-violet-400 transition-colors"><Italic size={14}/></button>
                        <button className="hover:text-violet-400 transition-colors"><List size={14}/></button>
                        <div className="ml-auto text-[10px] font-mono bg-violet-500/10 px-2 py-0.5 rounded text-violet-400">@ {currentTime}</div>
                      </div>
                      <textarea 
                        ref={textareaRef}
                        value={noteText}
                        onChange={(e) => setNoteText(e.target.value)}
                        placeholder="Write a thought..."
                        className="w-full bg-transparent resize-none text-sm outline-none min-h-[80px] text-slate-300 placeholder:text-slate-600"
                      />
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-[10px] text-slate-700">⌘ + Enter to quick save</span>
                        <Button onClick={saveNote} size="sm" className="h-8 bg-violet-600 hover:bg-violet-500 text-[11px] font-bold">Save Note</Button>
                      </div>
                    </div>

                    <ScrollArea className="flex-1 -mx-4 px-4">
                      <div className="space-y-4 pb-8">
                        {notes.map(note => (
                          <div key={note.id} className="group p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.05] transition-all relative overflow-hidden">
                            <div className="flex justify-between items-start mb-2">
                              <Badge variant="outline" className="font-mono text-[10px] border-white/10 text-slate-400 hover:bg-violet-500 hover:text-white cursor-pointer transition-colors">
                                {note.time}
                              </Badge>
                              <button className="opacity-0 group-hover:opacity-100 text-slate-600 hover:text-red-400 transition-all"><Trash2 size={14}/></button>
                            </div>
                            <p className="text-[13px] leading-relaxed text-slate-400 group-hover:text-slate-200 transition-colors">{note.content}</p>
                            <div className="absolute left-0 top-0 w-[2px] h-full bg-violet-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                  </>
                )}
              </div>
            </aside>
          )}
        </div>
      </div>
    </TooltipProvider>
  );
}