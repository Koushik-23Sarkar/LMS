"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Clock,
  PlayCircle,
  FileText,
  Star,
  Users,
  BookOpen,
  Lock,
  Unlock,
  ChevronRight,
  GraduationCap,
  BarChart2,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Teacher {
  id: string;
  name: string;
  avatar?: string;
}

interface Content {
  id: string;
  title: string;
  description?: string;
  type: "VIDEO" | "FILE" | string;
  duration?: number;
  preview: boolean;
}

interface Quiz {
  id: string;
  title: string;
  totalMarks: number;
}

interface Section {
  id: string;
  order: number;
  title: string;
  Contents: Content[];
  quizzes: Quiz[];
}

interface Review {
  id: string;
  rating: number;
  comment?: string;
  createdAt: string;
  user: { id: string; name: string; avatar?: string };
}

interface Course {
  id: string;
  title: string;
  description?: string;
  thumbnail?: string;
  price?: number;
  level?: string;
  teacher: Teacher;
  sections: Section[];
  reviews: Review[];
  _count: { enrollments: number; reviews: number };
  isEnrolled: boolean;
  avgRating: number | null;
  totalStudents: number;
  totalVideos: number;
  totalDuration: number; // seconds
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatDuration(seconds: number) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m`;
}

function formatContentDuration(seconds?: number) {
  if (!seconds) return null;
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={14}
          className={
            i <= Math.round(rating)
              ? "fill-amber-400 text-amber-400"
              : "fill-muted text-muted"
          }
        />
      ))}
    </span>
  );
}

// ─── Skeleton loaders ─────────────────────────────────────────────────────────

function CourseSkeleton() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-8">
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-5 w-1/2" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-4/6" />
        </div>
        <div>
          <Skeleton className="aspect-video w-full rounded-xl" />
          <Skeleton className="h-12 w-full mt-4 rounded-lg" />
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function CoursePage() {
  const params = useParams();
  const courseId = params?.courseId as string;
  console.log("courseId: ");
  console.log(courseId);
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!courseId) return;
    setLoading(true);
    fetch(`/api/course/${courseId}`)
      .then((res) => {
        if (!res.ok) throw new Error("Course not found");
        return res.json();
      })
      .then((data: Course) => {
        console.log("data: ")
        console.log(data)
        setCourse(data)
      })
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, [courseId]);

  if (loading) return <CourseSkeleton />;

  if (error || !course) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 text-center px-4">
        <GraduationCap size={48} className="text-muted-foreground" />
        <h1 className="text-2xl font-semibold">
          {error ?? "Course not found"}
        </h1>
        <p className="text-muted-foreground">
          The course you're looking for doesn't exist or is unavailable.
        </p>
        <Button asChild>
          <Link href="/courses">Browse courses</Link>
        </Button>
      </div>
    );
  }

  const totalSections = course.sections.length;
  const totalContents = course.sections.reduce(
    (sum, s) => sum + s.Contents.length,
    0
  );

  return (
    <div className="min-h-screen bg-background">
      {/* ── Hero Banner ── */}
      <div className="bg-muted/40 border-b">
        <div className="max-w-6xl mx-auto px-4 py-10 grid lg:grid-cols-3 gap-10">
          {/* Left: course meta */}
          <div className="lg:col-span-2 space-y-5">
            {course.level && (
              <Badge variant="secondary" className="uppercase tracking-wide text-xs">
                {course.level}
              </Badge>
            )}

            <h1 className="text-3xl lg:text-4xl font-bold leading-tight tracking-tight">
              {course.title}
            </h1>

            {course.description && (
              <p className="text-muted-foreground text-base leading-relaxed max-w-2xl">
                {course.description}
              </p>
            )}

            {/* Stats row */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              {course.avgRating !== null && (
                <span className="flex items-center gap-1.5 font-medium text-foreground">
                  <StarRating rating={course.avgRating} />
                  <span className="text-amber-500 font-semibold">
                    {course.avgRating}
                  </span>
                  <span className="text-muted-foreground font-normal">
                    ({course._count.reviews} reviews)
                  </span>
                </span>
              )}
              <span className="flex items-center gap-1">
                <Users size={14} /> {course.totalStudents.toLocaleString()} students
              </span>
              <span className="flex items-center gap-1">
                <Clock size={14} /> {formatDuration(course.totalDuration)}
              </span>
              <span className="flex items-center gap-1">
                <PlayCircle size={14} /> {course.totalVideos} videos
              </span>
            </div>

            {/* Teacher */}
            <div className="flex items-center gap-2 pt-1">
              <Avatar className="h-8 w-8">
                <AvatarImage src={course.teacher.avatar} />
                <AvatarFallback>{course.teacher.name[0]}</AvatarFallback>
              </Avatar>
              <span className="text-sm text-muted-foreground">
                Created by{" "}
                <span className="text-foreground font-medium">
                  {course.teacher.name}
                </span>
              </span>
            </div>
          </div>

          {/* Right: sticky card */}
          <div className="lg:row-start-1 lg:col-start-3">
            <div className="rounded-xl border bg-card shadow-lg overflow-hidden sticky top-6">
              {course.thumbnail ? (
                <div className="relative aspect-video w-full">
                  <Image
                    src={course.thumbnail}
                    alt={course.title}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              ) : (
                <div className="aspect-video w-full bg-muted flex items-center justify-center">
                  <BookOpen size={40} className="text-muted-foreground" />
                </div>
              )}

              <div className="p-5 space-y-4">
                {/* Price */}
                {course.price !== undefined && (
                  <p className="text-3xl font-bold">
                    {course.price === 0
                      ? "Free"
                      : `$${course.price.toFixed(2)}`}
                  </p>
                )}

                {/* CTA */}
                {course.isEnrolled ? (
                  <Button className="w-full" size="lg" asChild>
                    <Link href={`/learn/${course.id}`}>
                      Continue Learning <ChevronRight size={16} className="ml-1" />
                    </Link>
                  </Button>
                ) : (
                  <Button className="w-full" size="lg">
                    Enroll Now
                  </Button>
                )}

                {/* Quick stats */}
                <ul className="text-sm space-y-2 text-muted-foreground pt-1">
                  <li className="flex items-center gap-2">
                    <BarChart2 size={14} />
                    <span>{totalSections} sections · {totalContents} lessons</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Clock size={14} />
                    <span>{formatDuration(course.totalDuration)} total</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <PlayCircle size={14} />
                    <span>{course.totalVideos} video lessons</span>
                  </li>
                  {course.isEnrolled ? (
                    <li className="flex items-center gap-2 text-emerald-600">
                      <Unlock size={14} /> Full access granted
                    </li>
                  ) : (
                    <li className="flex items-center gap-2">
                      <Lock size={14} /> Enroll for full access
                    </li>
                  )}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Body ── */}
      <div className="max-w-6xl mx-auto px-4 py-12 grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-12">

          {/* Curriculum */}
          <section>
            <h2 className="text-xl font-semibold mb-4">Course Curriculum</h2>
            <p className="text-sm text-muted-foreground mb-5">
              {totalSections} sections · {totalContents} lessons ·{" "}
              {formatDuration(course.totalDuration)} total length
            </p>

            <Accordion type="multiple" className="border rounded-lg divide-y overflow-hidden">
              {course.sections.map((section) => (
                <AccordionItem
                  key={section.id}
                  value={section.id}
                  className="border-0"
                >
                  <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-muted/40 text-left">
                    <div className="flex flex-col gap-0.5">
                      <span className="font-medium text-sm">{section.title}</span>
                      <span className="text-xs text-muted-foreground font-normal">
                        {section.Contents.length} lessons
                        {section.quizzes.length > 0 &&
                          ` · ${section.quizzes.length} quiz`}
                      </span>
                    </div>
                  </AccordionTrigger>

                  <AccordionContent className="px-0 pb-0">
                    <ul className="divide-y">
                      {section.Contents.map((content) => (
                        <li
                          key={content.id}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-muted/30 transition-colors"
                        >
                          {content.type === "VIDEO" ? (
                            <PlayCircle
                              size={15}
                              className="shrink-0 text-muted-foreground"
                            />
                          ) : (
                            <FileText
                              size={15}
                              className="shrink-0 text-muted-foreground"
                            />
                          )}
                          <span className="flex-1 line-clamp-1">
                            {content.title}
                          </span>
                          <span className="flex items-center gap-1.5 text-xs text-muted-foreground shrink-0">
                            {content.preview ? (
                              <Badge
                                variant="outline"
                                className="text-[10px] px-1.5 py-0 h-4 border-emerald-500 text-emerald-600"
                              >
                                Preview
                              </Badge>
                            ) : (
                              <Lock size={11} className="text-muted-foreground/60" />
                            )}
                            {formatContentDuration(content.duration)}
                          </span>
                        </li>
                      ))}

                      {section.quizzes.map((quiz) => (
                        <li
                          key={quiz.id}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-muted/30 transition-colors"
                        >
                          <BarChart2
                            size={15}
                            className="shrink-0 text-muted-foreground"
                          />
                          <span className="flex-1">{quiz.title}</span>
                          <span className="text-xs text-muted-foreground">
                            {quiz.totalMarks} pts
                          </span>
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>

          {/* Reviews */}
          {course.reviews.length > 0 && (
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">Student Reviews</h2>
                {course.avgRating !== null && (
                  <div className="flex items-center gap-2">
                    <span className="text-3xl font-bold">{course.avgRating}</span>
                    <StarRating rating={course.avgRating} />
                  </div>
                )}
              </div>

              <div className="space-y-6">
                {course.reviews.map((review, i) => (
                  <div key={review.id}>
                    <div className="flex items-start gap-3">
                      <Avatar className="h-9 w-9 shrink-0">
                        <AvatarImage src={review.user.avatar} />
                        <AvatarFallback>{review.user.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-medium text-sm">
                            {review.user.name}
                          </span>
                          <StarRating rating={review.rating} />
                          <span className="text-xs text-muted-foreground">
                            {new Date(review.createdAt).toLocaleDateString(
                              undefined,
                              { year: "numeric", month: "short", day: "numeric" }
                            )}
                          </span>
                        </div>
                        {review.comment && (
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {review.comment}
                          </p>
                        )}
                      </div>
                    </div>
                    {i < course.reviews.length - 1 && (
                      <Separator className="mt-5" />
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right column — instructor card (desktop) */}
        <aside className="hidden lg:block space-y-6">
          <div className="rounded-xl border bg-card p-5 space-y-4">
            <h3 className="font-semibold">About the Instructor</h3>
            <div className="flex items-center gap-3">
              <Avatar className="h-12 w-12">
                <AvatarImage src={course.teacher.avatar} />
                <AvatarFallback className="text-lg">
                  {course.teacher.name[0]}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">{course.teacher.name}</p>
                <p className="text-xs text-muted-foreground">Instructor</p>
              </div>
            </div>
          </div>

          {/* Stats card */}
          <div className="rounded-xl border bg-card p-5 space-y-3">
            <h3 className="font-semibold text-sm">Course Stats</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex justify-between">
                <span>Total students</span>
                <span className="font-medium text-foreground">
                  {course.totalStudents.toLocaleString()}
                </span>
              </li>
              <li className="flex justify-between">
                <span>Reviews</span>
                <span className="font-medium text-foreground">
                  {course._count.reviews}
                </span>
              </li>
              <li className="flex justify-between">
                <span>Sections</span>
                <span className="font-medium text-foreground">
                  {totalSections}
                </span>
              </li>
              <li className="flex justify-between">
                <span>Lessons</span>
                <span className="font-medium text-foreground">
                  {totalContents}
                </span>
              </li>
              <li className="flex justify-between">
                <span>Duration</span>
                <span className="font-medium text-foreground">
                  {formatDuration(course.totalDuration)}
                </span>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}