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
import { MOCK_ENROLLED_COURSES } from "@/testing/mockData";
import { CoursePlaceholder } from "./student_components/CoursePlaceholder";
import { StarRating } from "./student_components/StarRating";

export const StudentCourses = () => (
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