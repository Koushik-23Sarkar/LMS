
"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuTrigger, DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow
} from "@/components/ui/table";
import {
  BookOpen, LayoutDashboard, Users, Star, Play, FileText,
  BarChart3, DollarSign, Settings, LogOut, Bell, Search,
  ChevronRight, TrendingUp, Award, Clock, CheckCircle2,
  PlusCircle, Edit3, Trash2, Eye, ArrowUpRight, GraduationCap,
  BookMarked, HelpCircle, StickyNote, Shield, ChevronDown,
  Video, File, AlertTriangle, MoreHorizontal, Filter,
  CircleDollarSign, UserCheck, BookOpenCheck, Layers
} from "lucide-react";
import { MOCK_ADMIN_PAYMENTS, MOCK_ADMIN_USERS, MOCK_CATALOG, MOCK_ENROLLED_COURSES, MOCK_NOTES, MOCK_TEACHER_COURSES } from "@/testing/mockData";

// ─── Helpers ─────────────────────────────────────────────────────────────────

const GradientCard = ({ gradient, children, className = "" }:any) => (
  <div className={`relative overflow-hidden rounded-xl ${className}`} style={{ background: gradient }}>
    {children}
  </div>
);

const StatusBadge = ({ status }:any) => {
  const map:any = {
    SUCCESS:  { label: "Success",  className: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30" },
    PENDING:  { label: "Pending",  className: "bg-amber-500/15 text-amber-400 border-amber-500/30" },
    REFUNDED: { label: "Refunded", className: "bg-blue-500/15 text-blue-400 border-blue-500/30" },
    FAILED:   { label: "Failed",   className: "bg-red-500/15 text-red-400 border-red-500/30" },
    Published:{ label: "Published",className: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30" },
    Draft:    { label: "Draft",    className: "bg-slate-500/15 text-slate-400 border-slate-500/30" },
  };
  const s = map[status] ?? { label: status, className: "" };
  return <Badge variant="outline" className={`text-xs font-medium ${s.className}`}>{s.label}</Badge>;
};

const RoleBadge = ({ role }:any) => {
  const map:any = {
    STUDENT: "bg-blue-500/15 text-blue-400 border-blue-500/30",
    TEACHER: "bg-violet-500/15 text-violet-400 border-violet-500/30",
    ADMIN:   "bg-rose-500/15 text-rose-400 border-rose-500/30",
  };
  return <Badge variant="outline" className={`text-xs font-medium ${map[role] ?? ""}`}>{role}</Badge>;
};

const StarRating = ({ rating, size = "sm" }:any) => (
  <span className={`flex items-center gap-1 ${size === "sm" ? "text-xs" : "text-sm"}`}>
    <Star className={`${size === "sm" ? "h-3 w-3" : "h-4 w-4"} fill-amber-400 text-amber-400`} />
    <span className="text-amber-400 font-semibold">{rating}</span>
  </span>
);

const CoursePlaceholder = ({ title, category }:any) => {
  const gradients = [
    "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
    "linear-gradient(135deg, #1a0533, #2d1b69, #11998e)",
    "linear-gradient(135deg, #200122, #6f0000, #200122)",
    "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
    "linear-gradient(135deg, #134e5e, #71b280)",
    "linear-gradient(135deg, #373b44, #4286f4)",
  ];
  const idx = title.charCodeAt(0) % gradients.length;
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4" style={{ background: gradients[idx] }}>
      <BookOpen className="h-8 w-8 text-white/50 mb-2" />
      <span className="text-xs text-white/40 text-center font-medium">{category}</span>
    </div>
  );
};

// ─── Shared Layout ────────────────────────────────────────────────────────────

const AppLayout = ({ activeView, setActiveView, currentRole, setCurrentRole, children }:any) => {
  const studentNav = [
    { icon: LayoutDashboard, label: "Dashboard",  key: "s-dashboard" },
    { icon: BookOpen,         label: "My Courses", key: "s-courses" },
    { icon: Search,           label: "Browse",     key: "s-browse" },
    { icon: StickyNote,       label: "Notes",      key: "s-notes" },
    { icon: Award,            label: "Certificates",key: "s-certs" },
  ];
  const teacherNav = [
    { icon: LayoutDashboard, label: "Dashboard", key: "t-dashboard" },
    { icon: BookOpen,        label: "My Courses", key: "t-courses" },
    { icon: BarChart3,       label: "Analytics",  key: "t-analytics" },
    { icon: DollarSign,      label: "Earnings",   key: "t-earnings" },
  ];
  const adminNav = [
    { icon: LayoutDashboard, label: "Overview",  key: "a-dashboard" },
    { icon: Users,           label: "Users",     key: "a-users" },
    { icon: BookOpen,        label: "Courses",   key: "a-courses" },
    { icon: DollarSign,      label: "Payments",  key: "a-payments" },
  ];

  const navMap:any = { student: studentNav, teacher: teacherNav, admin: adminNav };
  const nav = navMap[currentRole];

  const roleColors:any = {
    student: "from-blue-600 to-cyan-500",
    teacher: "from-violet-600 to-fuchsia-500",
    admin:   "from-rose-600 to-orange-500",
  };

  return (
    <div className="flex h-screen bg-[#080a0f] text-slate-100 overflow-hidden" style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>
      {/* Sidebar */}
      <aside className="w-64 flex flex-col border-r border-white/5 bg-[#0c0f18]">
        {/* Logo */}
        <div className="px-5 py-5 border-b border-white/5">
          <div className="flex items-center gap-2.5">
            <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${roleColors[currentRole]} flex items-center justify-center`}>
              <GraduationCap className="h-4 w-4 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight text-white">LearnForge</span>
          </div>
        </div>

        {/* Role Switcher */}
        <div className="px-4 py-4 border-b border-white/5">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="w-full justify-between h-9 px-3 text-slate-300 hover:text-white hover:bg-white/5">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${roleColors[currentRole]}`} />
                  <span className="text-sm capitalize font-medium">{currentRole} View</span>
                </div>
                <ChevronDown className="h-3.5 w-3.5 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-52 bg-[#0c0f18] border-white/10">
              {["student", "teacher", "admin"].map((r) => (
                <DropdownMenuItem key={r} onClick={() => { setCurrentRole(r); setActiveView(`${r[0]}-dashboard`); }}
                  className="capitalize text-slate-300 hover:text-white focus:text-white focus:bg-white/5 cursor-pointer">
                  <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${roleColors[r]} mr-2`} />
                  {r} view
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          {nav.map(({ icon: Icon, label, key }:any) => (
            <button key={key} onClick={() => setActiveView(key)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                activeView === key
                  ? `bg-gradient-to-r ${roleColors[currentRole]} text-white font-semibold shadow-lg shadow-black/20`
                  : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
              }`}>
              <Icon className="h-4 w-4 flex-shrink-0" />
              {label}
            </button>
          ))}
        </nav>

        {/* Bottom */}
        <div className="px-3 py-4 border-t border-white/5 space-y-0.5">
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-400 hover:text-slate-200 hover:bg-white/5 transition-all">
            <Settings className="h-4 w-4" /> Settings
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-400 hover:text-rose-400 hover:bg-rose-500/5 transition-all">
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="h-14 flex items-center justify-between px-6 border-b border-white/5 bg-[#0c0f18]">
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-500" />
            <Input placeholder="Search anything..." className="pl-9 h-8 bg-white/5 border-white/10 text-sm text-slate-300 placeholder:text-slate-600 focus-visible:ring-1 focus-visible:ring-white/20" />
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-white hover:bg-white/5 relative">
              <Bell className="h-4 w-4" />
              <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-rose-500 rounded-full" />
            </Button>
            <Avatar className="h-7 w-7">
              <AvatarFallback className={`text-xs font-bold bg-gradient-to-br ${roleColors[currentRole]} text-white`}>
                {currentRole === "student" ? "JL" : currentRole === "teacher" ? "SC" : "AD"}
              </AvatarFallback>
            </Avatar>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

// ─── STUDENT VIEWS ────────────────────────────────────────────────────────────

const StudentDashboard = ({ setActiveView }:any) => (
  <div className="p-6 space-y-6">
    {/* Header */}
    <div className="flex items-start justify-between">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Welcome back, James 👋</h1>
        <p className="text-slate-400 text-sm mt-1">You're on a 7-day learning streak. Keep it up!</p>
      </div>
      <Button onClick={() => setActiveView("s-browse")} className="bg-blue-600 hover:bg-blue-500 text-white h-9 text-sm gap-2">
        <Search className="h-3.5 w-3.5" /> Browse Courses
      </Button>
    </div>

    {/* Stats */}
    <div className="grid grid-cols-4 gap-4">
      {[
        { label: "Courses Enrolled", value: "3", icon: BookOpen, grad: "from-blue-600/20 to-cyan-500/20", iconColor: "text-blue-400" },
        { label: "Hours Learned", value: "48.5h", icon: Clock, grad: "from-violet-600/20 to-fuchsia-500/20", iconColor: "text-violet-400" },
        { label: "Certificates", value: "1", icon: Award, grad: "from-amber-600/20 to-orange-500/20", iconColor: "text-amber-400" },
        { label: "Avg. Progress", value: "64%", icon: TrendingUp, grad: "from-emerald-600/20 to-teal-500/20", iconColor: "text-emerald-400" },
      ].map(({ label, value, icon: Icon, grad, iconColor }) => (
        <Card key={label} className={`bg-gradient-to-br ${grad} border-white/10`}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-slate-400 font-medium">{label}</span>
              <Icon className={`h-4 w-4 ${iconColor}`} />
            </div>
            <p className="text-2xl font-bold text-white">{value}</p>
          </CardContent>
        </Card>
      ))}
    </div>

    {/* Continue Learning */}
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-semibold text-white">Continue Learning</h2>
        <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white text-xs gap-1" onClick={() => setActiveView("s-courses")}>
          View all <ChevronRight className="h-3 w-3" />
        </Button>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {MOCK_ENROLLED_COURSES.map((course) => (
          <Card key={course.id} className="bg-[#0f1420] border-white/8 overflow-hidden hover:border-white/15 transition-all group cursor-pointer">
            <div className="h-32 relative overflow-hidden">
              <CoursePlaceholder title={course.title} category={course.category} />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all bg-black/40">
                <Button size="sm" className="bg-white text-black hover:bg-white/90 h-8 text-xs gap-1.5">
                  <Play className="h-3 w-3 fill-black" /> Continue
                </Button>
              </div>
              <Badge className="absolute top-2 right-2 bg-black/60 text-white border-0 text-xs">{course.category}</Badge>
            </div>
            <CardContent className="p-4">
              <h3 className="font-semibold text-sm text-white leading-snug mb-1 line-clamp-1">{course.title}</h3>
              <p className="text-xs text-slate-500 mb-3">{course.teacher}</p>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">{course.progress}% complete</span>
                  <span className="text-slate-500">{course.totalVideos} lessons</span>
                </div>
                <Progress value={course.progress} className="h-1 bg-white/10" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>

    {/* Recent Notes */}
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-semibold text-white">Recent Notes</h2>
        <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white text-xs gap-1" onClick={() => setActiveView("s-notes")}>
          View all <ChevronRight className="h-3 w-3" />
        </Button>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {MOCK_NOTES.map((note) => (
          <Card key={note.id} className="bg-[#0f1420] border-white/8 hover:border-white/15 transition-all cursor-pointer">
            <CardContent className="p-4">
              <div className="flex items-start justify-between gap-2 mb-3">
                <Badge variant="outline" className="text-xs border-blue-500/30 text-blue-400 bg-blue-500/10 shrink-0">{note.course.split(" ").slice(0,2).join(" ")}</Badge>
                <span className="text-xs text-slate-600">{note.createdAt}</span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed line-clamp-3">{note.content}</p>
              <div className="mt-3 flex items-center gap-1 text-xs text-slate-500">
                <Video className="h-3 w-3" /> {note.video} · {note.time}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </div>
);

const StudentCourses = () => (
  <div className="p-6 space-y-6">
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">My Courses</h1>
        <p className="text-slate-400 text-sm mt-1">{MOCK_ENROLLED_COURSES.length} enrolled courses</p>
      </div>
      <div className="flex items-center gap-2">
        <Input placeholder="Search courses..." className="w-56 h-9 bg-white/5 border-white/10 text-sm text-slate-300 placeholder:text-slate-600" />
      </div>
    </div>

    <div className="space-y-3">
      {MOCK_ENROLLED_COURSES.map((course) => (
        <Card key={course.id} className="bg-[#0f1420] border-white/8 hover:border-white/15 transition-all group cursor-pointer">
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <div className="w-20 h-16 rounded-lg overflow-hidden flex-shrink-0">
                <CoursePlaceholder title={course.title} category={course.category} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="font-semibold text-white text-sm leading-snug mb-0.5">{course.title}</h3>
                    <p className="text-xs text-slate-500">{course.teacher}</p>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <StarRating rating={course.rating} />
                    <Badge variant="outline" className="text-xs border-white/10 text-slate-400">{course.duration}</Badge>
                    <Button size="sm" className="bg-blue-600/20 hover:bg-blue-600 text-blue-400 hover:text-white border border-blue-500/30 hover:border-blue-500 h-8 text-xs gap-1.5 transition-all">
                      <Play className="h-3 w-3" /> Resume
                    </Button>
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-4">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-slate-500">{course.progress}% complete</span>
                      <span className="text-xs text-slate-600">{Math.round(course.totalVideos * course.progress / 100)}/{course.totalVideos} lessons</span>
                    </div>
                    <Progress value={course.progress} className="h-1.5 bg-white/10" />
                  </div>
                  {course.progress >= 90 && (
                    <Badge className="bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs">
                      <CheckCircle2 className="h-3 w-3 mr-1" /> Near Complete
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  </div>
);

const StudentBrowse = () => {
  const [search, setSearch] = useState("");
  const filtered = MOCK_CATALOG.filter(c =>
    c.title.toLowerCase().includes(search.toLowerCase()) ||
    c.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Browse Courses</h1>
        <p className="text-slate-400 text-sm mt-1">Discover your next skill</p>
      </div>
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
          <Input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search courses, categories..." className="pl-10 h-10 bg-white/5 border-white/10 text-slate-200 placeholder:text-slate-600" />
        </div>
        <Button variant="outline" size="sm" className="border-white/10 text-slate-400 hover:text-white bg-white/5 gap-2">
          <Filter className="h-3.5 w-3.5" /> Filter
        </Button>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {filtered.map((course) => (
          <Card key={course.id} className="bg-[#0f1420] border-white/8 hover:border-white/15 transition-all group cursor-pointer overflow-hidden">
            <div className="h-36 relative">
              <CoursePlaceholder title={course.title} category={course.category} />
              <Badge className="absolute top-3 left-3 bg-black/60 text-white border-0 text-xs">{course.category}</Badge>
            </div>
            <CardContent className="p-4">
              <h3 className="font-semibold text-sm text-white mb-1 line-clamp-2 leading-snug">{course.title}</h3>
              <p className="text-xs text-slate-500 mb-3">{course.teacher}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <StarRating rating={course.rating} />
                  <span className="text-xs text-slate-500">{course.students.toLocaleString()} students</span>
                </div>
                <span className="font-bold text-white text-sm">${course.amount}</span>
              </div>
              <Button className="w-full mt-3 h-8 text-xs bg-blue-600/15 hover:bg-blue-600 text-blue-400 hover:text-white border border-blue-500/20 hover:border-transparent transition-all">
                Enroll Now
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

const StudentNotes = () => {
  const [editing, setEditing] = useState(null);
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">My Notes</h1>
          <p className="text-slate-400 text-sm mt-1">{MOCK_NOTES.length} notes across 3 courses</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-500 text-white h-9 text-sm gap-2">
          <PlusCircle className="h-3.5 w-3.5" /> Add Note
        </Button>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {MOCK_NOTES.map((note) => (
          <Card key={note.id} className="bg-[#0f1420] border-white/8 hover:border-white/15 transition-all">
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="space-y-1">
                  <Badge variant="outline" className="text-xs border-blue-500/30 text-blue-400 bg-blue-500/10">{note.course.split(" ").slice(0,3).join(" ")}</Badge>
                </div>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="icon" className="h-7 w-7 text-slate-500 hover:text-white hover:bg-white/5">
                    <Edit3 className="h-3.5 w-3.5" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-7 w-7 text-slate-500 hover:text-rose-400 hover:bg-rose-500/5">
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
              <p className="text-sm text-slate-200 leading-relaxed mb-4">{note.content}</p>
              <Separator className="bg-white/5 mb-3" />
              <div className="flex items-center justify-between text-xs text-slate-500">
                <div className="flex items-center gap-1.5">
                  <Video className="h-3 w-3" />
                  <span>{note.video}</span>
                  <span className="text-slate-600">·</span>
                  <span className="font-mono text-blue-400">{note.time}</span>
                </div>
                <span>{note.createdAt}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

const StudentCerts = () => (
  <div className="p-6 space-y-6">
    <h1 className="text-2xl font-bold text-white tracking-tight">Certificates</h1>
    <div className="grid grid-cols-2 gap-4">
      <Card className="bg-gradient-to-br from-amber-600/10 to-orange-600/10 border-amber-500/20">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center flex-shrink-0">
              <Award className="h-6 w-6 text-amber-400" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-white mb-1">UI/UX Design Fundamentals</h3>
              <p className="text-sm text-slate-400 mb-1">Issued by Maya Patel · Feb 2026</p>
              <p className="text-xs text-slate-500 mb-4">Certificate ID: CERT-2026-UXDF-9284</p>
              <div className="flex gap-2">
                <Button size="sm" className="h-8 text-xs bg-amber-500/20 hover:bg-amber-500 text-amber-400 hover:text-black border border-amber-500/30 hover:border-transparent transition-all">
                  View Certificate
                </Button>
                <Button size="sm" variant="ghost" className="h-8 text-xs text-slate-400 hover:text-white border border-white/10">
                  Download PDF
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card className="bg-[#0f1420] border-white/8 border-dashed flex items-center justify-center min-h-[140px]">
        <div className="text-center">
          <Award className="h-8 w-8 text-slate-600 mx-auto mb-2" />
          <p className="text-sm text-slate-500">Complete a course to earn your next certificate</p>
        </div>
      </Card>
    </div>
  </div>
);

// ─── TEACHER VIEWS ────────────────────────────────────────────────────────────

const TeacherDashboard = () => (
  <div className="p-6 space-y-6">
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Teacher Dashboard</h1>
        <p className="text-slate-400 text-sm mt-1">Here's how your courses are performing</p>
      </div>
      <Button className="bg-violet-600 hover:bg-violet-500 text-white h-9 text-sm gap-2">
        <PlusCircle className="h-3.5 w-3.5" /> Create Course
      </Button>
    </div>

    <div className="grid grid-cols-4 gap-4">
      {[
        { label: "Total Revenue", value: "$232,470", icon: DollarSign, grad: "from-emerald-600/20 to-teal-600/20", iconColor: "text-emerald-400", trend: "+18.2%" },
        { label: "Total Students", value: "2,583", icon: Users, grad: "from-blue-600/20 to-cyan-600/20", iconColor: "text-blue-400", trend: "+9.4%" },
        { label: "Avg. Rating", value: "4.83", icon: Star, grad: "from-amber-600/20 to-orange-600/20", iconColor: "text-amber-400", trend: "+0.1" },
        { label: "Courses", value: "3", icon: BookOpen, grad: "from-violet-600/20 to-fuchsia-600/20", iconColor: "text-violet-400", trend: "2 live" },
      ].map(({ label, value, icon: Icon, grad, iconColor, trend }) => (
        <Card key={label} className={`bg-gradient-to-br ${grad} border-white/10`}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-slate-400 font-medium">{label}</span>
              <Icon className={`h-4 w-4 ${iconColor}`} />
            </div>
            <p className="text-2xl font-bold text-white mb-1">{value}</p>
            <p className="text-xs text-emerald-400 flex items-center gap-1"><ArrowUpRight className="h-3 w-3" />{trend}</p>
          </CardContent>
        </Card>
      ))}
    </div>

    <div>
      <h2 className="text-base font-semibold text-white mb-4">Your Courses</h2>
      <div className="space-y-3">
        {MOCK_TEACHER_COURSES.map((course:any) => (
          <Card key={course.id} className="bg-[#0f1420] border-white/8 hover:border-white/15 transition-all">
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-12 rounded-lg overflow-hidden flex-shrink-0">
                  <CoursePlaceholder title={course.title} category="Dev" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-white text-sm">{course.title}</h3>
                    <StatusBadge status={course.status} />
                  </div>
                  <div className="flex items-center gap-4 text-xs text-slate-400">
                    <span className="flex items-center gap-1"><Users className="h-3 w-3" /> {course.students.toLocaleString()} students</span>
                    <span className="flex items-center gap-1"><Video className="h-3 w-3" /> {course.totalVideos} lessons</span>
                    <StarRating rating={course.avgRating} />
                  </div>
                </div>
                <div className="flex items-center gap-4 flex-shrink-0">
                  <div className="text-right">
                    <p className="text-base font-bold text-white">${course.revenue.toLocaleString()}</p>
                    <p className="text-xs text-slate-500">revenue</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-white hover:bg-white/5"><Eye className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-white hover:bg-white/5"><Edit3 className="h-4 w-4" /></Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </div>
);

const TeacherCourses = () => (
  <div className="p-6 space-y-6">
    <div className="flex items-center justify-between">
      <h1 className="text-2xl font-bold text-white tracking-tight">Course Manager</h1>
      <Button className="bg-violet-600 hover:bg-violet-500 text-white h-9 text-sm gap-2">
        <PlusCircle className="h-3.5 w-3.5" /> New Course
      </Button>
    </div>

    <Tabs defaultValue="all">
      <TabsList className="bg-white/5 border border-white/10">
        <TabsTrigger value="all" className="data-[state=active]:bg-violet-600 data-[state=active]:text-white text-slate-400 text-sm">All Courses</TabsTrigger>
        <TabsTrigger value="published" className="data-[state=active]:bg-violet-600 data-[state=active]:text-white text-slate-400 text-sm">Published</TabsTrigger>
        <TabsTrigger value="draft" className="data-[state=active]:bg-violet-600 data-[state=active]:text-white text-slate-400 text-sm">Drafts</TabsTrigger>
      </TabsList>

      <TabsContent value="all" className="mt-4">
        <div className="grid grid-cols-3 gap-4">
          {MOCK_TEACHER_COURSES.map((course:any) => (
            <Card key={course.id} className="bg-[#0f1420] border-white/8 overflow-hidden group hover:border-white/15 transition-all">
              <div className="h-32 relative">
                <CoursePlaceholder title={course.title} category="Dev" />
                <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-all">
                  <Button size="icon" className="h-7 w-7 bg-black/70 hover:bg-black text-white border-0"><Edit3 className="h-3.5 w-3.5" /></Button>
                  <Button size="icon" className="h-7 w-7 bg-black/70 hover:bg-rose-600 text-white border-0"><Trash2 className="h-3.5 w-3.5" /></Button>
                </div>
                <StatusBadge status={course.status} />
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold text-sm text-white mb-3 line-clamp-2">{course.title}</h3>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-white/5 rounded-lg p-2">
                    <p className="text-slate-500">Students</p>
                    <p className="text-white font-semibold">{course.students.toLocaleString()}</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-2">
                    <p className="text-slate-500">Revenue</p>
                    <p className="text-white font-semibold">${(course.revenue / 1000).toFixed(1)}k</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-2">
                    <p className="text-slate-500">Rating</p>
                    <p className="text-amber-400 font-semibold">★ {course.avgRating}</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-2">
                    <p className="text-slate-500">Lessons</p>
                    <p className="text-white font-semibold">{course.totalVideos}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          <Card className="bg-[#0f1420] border-white/8 border-dashed flex items-center justify-center min-h-[240px] cursor-pointer hover:border-violet-500/40 hover:bg-violet-500/5 transition-all group">
            <div className="text-center">
              <PlusCircle className="h-8 w-8 text-slate-600 group-hover:text-violet-400 mx-auto mb-2 transition-colors" />
              <p className="text-sm text-slate-500 group-hover:text-slate-300 transition-colors">Create New Course</p>
            </div>
          </Card>
        </div>
      </TabsContent>
      <TabsContent value="published" className="mt-4">
        <p className="text-slate-400 text-sm">2 published courses</p>
      </TabsContent>
      <TabsContent value="draft" className="mt-4">
        <p className="text-slate-400 text-sm">1 draft course</p>
      </TabsContent>
    </Tabs>
  </div>
);

const TeacherAnalytics = () => (
  <div className="p-6 space-y-6">
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Analytics</h1>
        <p className="text-slate-400 text-sm mt-1">Performance insights across all courses</p>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" className="border-white/10 text-slate-400 bg-white/5 text-xs">Last 30 days</Button>
        <Button variant="outline" size="sm" className="border-white/10 text-slate-400 bg-white/5 text-xs">Export CSV</Button>
      </div>
    </div>

    <div className="grid grid-cols-3 gap-4">
      {MOCK_TEACHER_COURSES.map((course:any) => (
        <Card key={course.id} className="bg-[#0f1420] border-white/8">
          <CardHeader className="pb-2 pt-4 px-4">
            <CardTitle className="text-sm font-semibold text-white line-clamp-1">{course.title}</CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">Students</span>
              <span className="font-semibold text-white">{course.students.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">Avg. Rating</span>
              <StarRating rating={course.avgRating} size="md" />
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">Revenue</span>
              <span className="font-semibold text-emerald-400">${course.revenue.toLocaleString()}</span>
            </div>
            <Separator className="bg-white/5" />
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                <span>Completion Rate</span><span className="text-white">73%</span>
              </div>
              <Progress value={73} className="h-1.5 bg-white/10" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                <span>Avg. Watch Time</span><span className="text-white">68%</span>
              </div>
              <Progress value={68} className="h-1.5 bg-white/10" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>

    <Card className="bg-[#0f1420] border-white/8">
      <CardHeader className="pb-4">
        <CardTitle className="text-base text-white">Top Content by Watch Time</CardTitle>
        <CardDescription className="text-slate-500 text-sm">Most watched videos across all courses</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {[
            { title: "React Hooks Deep Dive", course: "Full-Stack React", views: 2840, watchTime: "94%" },
            { title: "TypeScript Generics", course: "Advanced TypeScript", views: 1920, watchTime: "88%" },
            { title: "useCallback vs useMemo", course: "Full-Stack React", views: 1680, watchTime: "82%" },
            { title: "Database Migrations", course: "Full-Stack React", views: 1450, watchTime: "79%" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4">
              <span className="text-xs font-mono text-slate-600 w-4">{i + 1}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-white font-medium truncate">{item.title}</p>
                <p className="text-xs text-slate-500">{item.course}</p>
              </div>
              <span className="text-xs text-slate-500">{item.views.toLocaleString()} views</span>
              <div className="w-24 flex items-center gap-2">
                <Progress value={parseInt(item.watchTime)} className="h-1.5 bg-white/10 flex-1" />
                <span className="text-xs text-slate-400 w-8">{item.watchTime}</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  </div>
);

const TeacherEarnings = () => (
  <div className="p-6 space-y-6">
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Earnings</h1>
        <p className="text-slate-400 text-sm mt-1">Revenue breakdown and payout history</p>
      </div>
      <Button variant="outline" className="border-white/10 text-slate-300 bg-white/5 h-9 text-sm gap-2">
        <File className="h-3.5 w-3.5" /> Export Statement
      </Button>
    </div>

    <div className="grid grid-cols-3 gap-4">
      {[
        { label: "Total Earnings", value: "$232,470", sub: "All time", color: "from-emerald-600/20 to-teal-600/20", textColor: "text-emerald-400" },
        { label: "This Month", value: "$18,240", sub: "+22% from last month", color: "from-blue-600/20 to-cyan-600/20", textColor: "text-blue-400" },
        { label: "Pending Payout", value: "$4,890", sub: "Next payout: Mar 1", color: "from-amber-600/20 to-orange-600/20", textColor: "text-amber-400" },
      ].map(({ label, value, sub, color, textColor }) => (
        <Card key={label} className={`bg-gradient-to-br ${color} border-white/10`}>
          <CardContent className="p-5">
            <p className="text-xs text-slate-400 mb-2">{label}</p>
            <p className={`text-3xl font-bold ${textColor} mb-1`}>{value}</p>
            <p className="text-xs text-slate-500">{sub}</p>
          </CardContent>
        </Card>
      ))}
    </div>

    <Card className="bg-[#0f1420] border-white/8">
      <CardHeader className="pb-2">
        <CardTitle className="text-base text-white">Revenue by Course</CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-4">
          {MOCK_TEACHER_COURSES.map((course:any) => {
            const total = MOCK_TEACHER_COURSES.reduce((s:any, c:any) => s + c.revenue, 0);
            const pct = Math.round((course.revenue / total) * 100);
            return (
              <div key={course.id}>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <span className="text-slate-300 truncate flex-1">{course.title}</span>
                  <div className="flex items-center gap-3 flex-shrink-0 ml-4">
                    <span className="text-slate-500 text-xs">{pct}%</span>
                    <span className="font-semibold text-white">${course.revenue.toLocaleString()}</span>
                  </div>
                </div>
                <Progress value={pct} className="h-1.5 bg-white/10" />
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>

    <Card className="bg-[#0f1420] border-white/8">
      <CardHeader className="pb-2">
        <CardTitle className="text-base text-white">Recent Transactions</CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <Table>
          <TableHeader>
            <TableRow className="border-white/5 hover:bg-transparent">
              <TableHead className="text-slate-500 text-xs">Student</TableHead>
              <TableHead className="text-slate-500 text-xs">Course</TableHead>
              <TableHead className="text-slate-500 text-xs">Date</TableHead>
              <TableHead className="text-slate-500 text-xs text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {MOCK_ADMIN_PAYMENTS.filter(p => p.status === "SUCCESS").map((p) => (
              <TableRow key={p.id} className="border-white/5 hover:bg-white/2">
                <TableCell className="text-sm text-white py-3">{p.user}</TableCell>
                <TableCell className="text-sm text-slate-400 py-3 truncate max-w-[180px]">{p.course}</TableCell>
                <TableCell className="text-sm text-slate-500 py-3">{p.date}</TableCell>
                <TableCell className="text-sm text-emerald-400 font-semibold py-3 text-right">${p.amount}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  </div>
);

// ─── ADMIN VIEWS ──────────────────────────────────────────────────────────────

const AdminDashboard = () => (
  <div className="p-6 space-y-6">
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Platform Overview</h1>
        <p className="text-slate-400 text-sm mt-1">All key metrics at a glance</p>
      </div>
      <Badge className="bg-rose-500/15 text-rose-400 border border-rose-500/30 text-xs gap-1.5">
        <Shield className="h-3 w-3" /> Admin Access
      </Badge>
    </div>

    <div className="grid grid-cols-4 gap-4">
      {[
        { label: "Total Users",    value: "14,832", icon: Users,              grad: "from-blue-600/20 to-cyan-600/20",    iColor: "text-blue-400",    trend: "+142 this week" },
        { label: "Total Courses",  value: "284",    icon: BookOpenCheck,      grad: "from-violet-600/20 to-fuchsia-600/20",iColor: "text-violet-400",  trend: "12 pending review" },
        { label: "Total Revenue",  value: "$1.2M",  icon: CircleDollarSign,   grad: "from-emerald-600/20 to-teal-600/20", iColor: "text-emerald-400", trend: "+18.4% MoM" },
        { label: "Enrollments",    value: "89,240", icon: UserCheck,          grad: "from-amber-600/20 to-orange-600/20", iColor: "text-amber-400",   trend: "+2,840 this month" },
      ].map(({ label, value, icon: Icon, grad, iColor, trend }) => (
        <Card key={label} className={`bg-gradient-to-br ${grad} border-white/10`}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-slate-400">{label}</span>
              <Icon className={`h-4 w-4 ${iColor}`} />
            </div>
            <p className="text-2xl font-bold text-white mb-1">{value}</p>
            <p className="text-xs text-slate-500">{trend}</p>
          </CardContent>
        </Card>
      ))}
    </div>

    <div className="grid grid-cols-2 gap-4">
      <Card className="bg-[#0f1420] border-white/8">
        <CardHeader className="pb-2">
          <CardTitle className="text-base text-white">Recent Enrollments</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {MOCK_ADMIN_PAYMENTS.slice(0, 4).map((p) => (
              <div key={p.id} className="flex items-center gap-3">
                <Avatar className="h-7 w-7 flex-shrink-0">
                  <AvatarFallback className="text-xs bg-slate-700 text-slate-300">{p.user.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white font-medium">{p.user}</p>
                  <p className="text-xs text-slate-500 truncate">{p.course}</p>
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge status={p.status} />
                  <span className="text-xs font-semibold text-white">${p.amount}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-[#0f1420] border-white/8">
        <CardHeader className="pb-2">
          <CardTitle className="text-base text-white">Courses Pending Review</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { title: "Python for Data Science", teacher: "Dr. Rita Patel", submitted: "Feb 15" },
              { title: "Blockchain Fundamentals", teacher: "Alex Moore", submitted: "Feb 14" },
              { title: "Vue.js 4 Complete Guide", teacher: "Laura Kim", submitted: "Feb 13" },
            ].map((c, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg overflow-hidden flex-shrink-0">
                  <CoursePlaceholder title={c.title} category="New" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white font-medium truncate">{c.title}</p>
                  <p className="text-xs text-slate-500">{c.teacher} · {c.submitted}</p>
                </div>
                <div className="flex gap-1">
                  <Button size="sm" className="h-7 text-xs bg-emerald-500/15 hover:bg-emerald-500 text-emerald-400 hover:text-white border border-emerald-500/30 hover:border-transparent transition-all px-2">Approve</Button>
                  <Button size="sm" className="h-7 text-xs bg-rose-500/15 hover:bg-rose-500 text-rose-400 hover:text-white border border-rose-500/30 hover:border-transparent transition-all px-2">Reject</Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  </div>
);

const AdminUsers = () => {
  const [search, setSearch] = useState("");
  const filtered = MOCK_ADMIN_USERS.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">User Management</h1>
          <p className="text-slate-400 text-sm mt-1">{MOCK_ADMIN_USERS.length} total users</p>
        </div>
        <Button className="bg-rose-600 hover:bg-rose-500 text-white h-9 text-sm gap-2">
          <PlusCircle className="h-3.5 w-3.5" /> Invite User
        </Button>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-500" />
          <Input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search by name or email..." className="pl-9 h-9 bg-white/5 border-white/10 text-slate-200 placeholder:text-slate-600 text-sm" />
        </div>
        <Button variant="outline" size="sm" className="border-white/10 text-slate-400 bg-white/5 gap-2 text-xs">
          <Filter className="h-3.5 w-3.5" /> Filter by Role
        </Button>
      </div>

      <Card className="bg-[#0f1420] border-white/8">
        <Table>
          <TableHeader>
            <TableRow className="border-white/5 hover:bg-transparent">
              <TableHead className="text-slate-500 text-xs">User</TableHead>
              <TableHead className="text-slate-500 text-xs">Role</TableHead>
              <TableHead className="text-slate-500 text-xs">Courses / Enrolled</TableHead>
              <TableHead className="text-slate-500 text-xs">Joined</TableHead>
              <TableHead className="text-slate-500 text-xs text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((user) => (
              <TableRow key={user.id} className="border-white/5 hover:bg-white/2">
                <TableCell className="py-3">
                  <div className="flex items-center gap-2.5">
                    <Avatar className="h-7 w-7">
                      <AvatarFallback className="text-xs bg-slate-700 text-slate-300 font-semibold">
                        {user.name.split(" ").map(n => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm text-white font-medium">{user.name}</p>
                      <p className="text-xs text-slate-500">{user.email}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="py-3"><RoleBadge role={user.role} /></TableCell>
                <TableCell className="py-3">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    {user.role === "TEACHER" ? (
                      <span>{user.courses} course{user.courses !== 1 ? "s" : ""} created</span>
                    ) : user.role === "STUDENT" ? (
                      <span>{user.enrolled} course{user.enrolled !== 1 ? "s" : ""} enrolled</span>
                    ) : (
                      <span className="text-slate-600">—</span>
                    )}
                  </div>
                </TableCell>
                <TableCell className="py-3 text-xs text-slate-500">{user.joined}</TableCell>
                <TableCell className="py-3">
                  <div className="flex items-center justify-end gap-1">
                    <Button variant="ghost" size="icon" className="h-7 w-7 text-slate-500 hover:text-white hover:bg-white/5"><Eye className="h-3.5 w-3.5" /></Button>
                    <Button variant="ghost" size="icon" className="h-7 w-7 text-slate-500 hover:text-white hover:bg-white/5"><Edit3 className="h-3.5 w-3.5" /></Button>
                    <Button variant="ghost" size="icon" className="h-7 w-7 text-slate-500 hover:text-rose-400 hover:bg-rose-500/5"><Trash2 className="h-3.5 w-3.5" /></Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
};

const AdminCourses = () => (
  <div className="p-6 space-y-6">
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Course Moderation</h1>
        <p className="text-slate-400 text-sm mt-1">Review and manage all platform courses</p>
      </div>
      <div className="flex items-center gap-2">
        <Badge className="bg-amber-500/15 text-amber-400 border border-amber-500/30 gap-1">
          <AlertTriangle className="h-3 w-3" /> 3 pending review
        </Badge>
      </div>
    </div>

    <Card className="bg-[#0f1420] border-white/8">
      <Table>
        <TableHeader>
          <TableRow className="border-white/5 hover:bg-transparent">
            <TableHead className="text-slate-500 text-xs">Course</TableHead>
            <TableHead className="text-slate-500 text-xs">Teacher</TableHead>
            <TableHead className="text-slate-500 text-xs">Students</TableHead>
            <TableHead className="text-slate-500 text-xs">Revenue</TableHead>
            <TableHead className="text-slate-500 text-xs">Rating</TableHead>
            <TableHead className="text-slate-500 text-xs">Status</TableHead>
            <TableHead className="text-slate-500 text-xs text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {MOCK_TEACHER_COURSES.concat([
            { id: "r1", title: "Python for Data Science", students: 0, revenue: 0, avgRating: null, totalVideos: 18, status: "Pending" },
            { id: "r2", title: "Blockchain Fundamentals", students: 0, revenue: 0, avgRating: null, totalVideos: 24, status: "Pending" },
          ]).map((course:any) => (
            <TableRow key={course.id} className="border-white/5 hover:bg-white/2">
              <TableCell className="py-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded overflow-hidden flex-shrink-0">
                    <CoursePlaceholder title={course.title} category="Dev" />
                  </div>
                  <p className="text-sm text-white font-medium max-w-[200px] truncate">{course.title}</p>
                </div>
              </TableCell>
              <TableCell className="py-3 text-sm text-slate-400">Sarah Chen</TableCell>
              <TableCell className="py-3 text-sm text-white">{course.students.toLocaleString()}</TableCell>
              <TableCell className="py-3 text-sm text-emerald-400 font-semibold">{course.revenue > 0 ? `$${course.revenue.toLocaleString()}` : "—"}</TableCell>
              <TableCell className="py-3">{course.avgRating ? <StarRating rating={course.avgRating} /> : <span className="text-slate-600 text-xs">—</span>}</TableCell>
              <TableCell className="py-3"><StatusBadge status={course.status} /></TableCell>
              <TableCell className="py-3">
                <div className="flex items-center justify-end gap-1">
                  {course.status === "Pending" ? (
                    <>
                      <Button size="sm" className="h-7 text-xs bg-emerald-500/15 hover:bg-emerald-500 text-emerald-400 hover:text-white border border-emerald-500/30 hover:border-transparent transition-all px-2">Approve</Button>
                      <Button size="sm" className="h-7 text-xs bg-rose-500/15 hover:bg-rose-500 text-rose-400 hover:text-white border border-rose-500/30 hover:border-transparent transition-all px-2">Reject</Button>
                    </>
                  ) : (
                    <>
                      <Button variant="ghost" size="icon" className="h-7 w-7 text-slate-500 hover:text-white hover:bg-white/5"><Eye className="h-3.5 w-3.5" /></Button>
                      <Button variant="ghost" size="icon" className="h-7 w-7 text-slate-500 hover:text-rose-400 hover:bg-rose-500/5"><Trash2 className="h-3.5 w-3.5" /></Button>
                    </>
                  )}
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  </div>
);

const AdminPayments = () => (
  <div className="p-6 space-y-6">
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Payment Management</h1>
        <p className="text-slate-400 text-sm mt-1">All transactions and refund management</p>
      </div>
      <Button variant="outline" className="border-white/10 text-slate-300 bg-white/5 h-9 text-sm gap-2">
        <File className="h-3.5 w-3.5" /> Export CSV
      </Button>
    </div>

    <div className="grid grid-cols-4 gap-4">
      {[
        { label: "Total Revenue", value: "$1,240,580", color: "text-emerald-400" },
        { label: "Successful",    value: "8,240",      color: "text-blue-400" },
        { label: "Pending",       value: "142",        color: "text-amber-400" },
        { label: "Refunded",      value: "38",         color: "text-rose-400" },
      ].map(({ label, value, color }) => (
        <Card key={label} className="bg-[#0f1420] border-white/8">
          <CardContent className="p-4">
            <p className="text-xs text-slate-400 mb-1">{label}</p>
            <p className={`text-xl font-bold ${color}`}>{value}</p>
          </CardContent>
        </Card>
      ))}
    </div>

    <Card className="bg-[#0f1420] border-white/8">
      <Table>
        <TableHeader>
          <TableRow className="border-white/5 hover:bg-transparent">
            <TableHead className="text-slate-500 text-xs">User</TableHead>
            <TableHead className="text-slate-500 text-xs">Course</TableHead>
            <TableHead className="text-slate-500 text-xs">Date</TableHead>
            <TableHead className="text-slate-500 text-xs">Status</TableHead>
            <TableHead className="text-slate-500 text-xs text-right">Amount</TableHead>
            <TableHead className="text-slate-500 text-xs text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {MOCK_ADMIN_PAYMENTS.map((p) => (
            <TableRow key={p.id} className="border-white/5 hover:bg-white/2">
              <TableCell className="py-3 text-sm text-white">{p.user}</TableCell>
              <TableCell className="py-3 text-sm text-slate-400 max-w-[200px] truncate">{p.course}</TableCell>
              <TableCell className="py-3 text-sm text-slate-500">{p.date}</TableCell>
              <TableCell className="py-3"><StatusBadge status={p.status} /></TableCell>
              <TableCell className="py-3 text-sm font-semibold text-white text-right">${p.amount}</TableCell>
              <TableCell className="py-3">
                <div className="flex items-center justify-end gap-1">
                  {p.status === "SUCCESS" && (
                    <Button size="sm" variant="ghost" className="h-7 text-xs text-rose-400 hover:bg-rose-500/10 px-2">Refund</Button>
                  )}
                  <Button variant="ghost" size="icon" className="h-7 w-7 text-slate-500 hover:text-white hover:bg-white/5"><MoreHorizontal className="h-3.5 w-3.5" /></Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  </div>
);

// ─── Root App ─────────────────────────────────────────────────────────────────

export default function LMSApp() {
  const [currentRole, setCurrentRole] = useState("student");
  const [activeView, setActiveView] = useState("s-dashboard");

  const viewMap:any = {
    "s-dashboard": <StudentDashboard setActiveView={setActiveView} />,
    "s-courses":   <StudentCourses />,
    "s-browse":    <StudentBrowse />,
    "s-notes":     <StudentNotes />,
    "s-certs":     <StudentCerts />,
    "t-dashboard": <TeacherDashboard />,
    "t-courses":   <TeacherCourses />,
    "t-analytics": <TeacherAnalytics />,
    "t-earnings":  <TeacherEarnings />,
    "a-dashboard": <AdminDashboard />,
    "a-users":     <AdminUsers />,
    "a-courses":   <AdminCourses />,
    "a-payments":  <AdminPayments />,
  };

  return (
    <AppLayout
      activeView={activeView}
      setActiveView={setActiveView}
      currentRole={currentRole}
      setCurrentRole={setCurrentRole}
    >
      {viewMap[activeView] ?? <StudentDashboard setActiveView={setActiveView} />}
    </AppLayout>
  );
}