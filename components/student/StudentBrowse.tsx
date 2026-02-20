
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
import { StarRating } from "./student_components/StarRating";
export const StudentBrowse = () => {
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