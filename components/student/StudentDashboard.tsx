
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
import { CoursePlaceholder } from "./student_components/CoursePlaceholder";


export const StudentDashboard = ({ setActiveView }:any) => (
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