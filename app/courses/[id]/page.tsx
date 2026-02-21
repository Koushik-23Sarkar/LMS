"use client";

import { useState } from "react";
import {
  ChevronDown, ChevronUp, Play, Lock, FileQuestion, Star,
  Globe, Clock, BarChart2, Users, Award, CheckCircle2,
  Share2, Heart, ShoppingCart, MonitorPlay, Download,
  Smartphone, ChevronRight, AlarmClock, BookOpen, Trophy,
} from "lucide-react";

// ─── TYPES ───────────────────────────────────────────────────────────────────

type LessonType = "video" | "quiz" | "article";

interface Lesson {
  id: string;
  title: string;
  type: LessonType;
  duration?: string;
  questions?: number;
  isPreview: boolean;
}

interface Section {
  id: string;
  title: string;
  lessons: Lesson[];
  totalDuration: string;
}

// ─── DATA ─────────────────────────────────────────────────────────────────────

const SECTIONS: Section[] = [
  {
    id: "s1", title: "Welcome & Course Overview", totalDuration: "45min",
    lessons: [
      { id: "l1", title: "Welcome to the Course!", type: "video", duration: "3:22", isPreview: true },
      { id: "l2", title: "How to Get the Most Out of This Course", type: "video", duration: "7:15", isPreview: true },
      { id: "l3", title: "Setting Up Your Development Environment", type: "video", duration: "18:40", isPreview: false },
      { id: "l4", title: "Course Resources & Community", type: "article", isPreview: false },
      { id: "l5", title: "Quick Check: Are You Ready?", type: "quiz", questions: 5, isPreview: false },
    ],
  },
  {
    id: "s2", title: "HTML5 — The Foundation of the Web", totalDuration: "3h 20min",
    lessons: [
      { id: "l6", title: "What is HTML?", type: "video", duration: "8:55", isPreview: true },
      { id: "l7", title: "HTML Document Structure", type: "video", duration: "12:30", isPreview: false },
      { id: "l8", title: "Headings, Paragraphs & Text Formatting", type: "video", duration: "15:00", isPreview: false },
      { id: "l9", title: "Links & Navigation", type: "video", duration: "11:20", isPreview: false },
      { id: "l10", title: "Images, Audio & Video", type: "video", duration: "20:10", isPreview: false },
      { id: "l11", title: "HTML Forms Deep Dive", type: "video", duration: "34:00", isPreview: false },
      { id: "l12", title: "Semantic HTML5 Elements", type: "video", duration: "18:45", isPreview: false },
      { id: "l13", title: "HTML Quiz", type: "quiz", questions: 15, isPreview: false },
    ],
  },
  {
    id: "s3", title: "CSS3 — Styling the Web", totalDuration: "5h 10min",
    lessons: [
      { id: "l14", title: "CSS Basics & Selectors", type: "video", duration: "22:00", isPreview: false },
      { id: "l15", title: "The Box Model Explained", type: "video", duration: "17:30", isPreview: false },
      { id: "l16", title: "Flexbox — The Complete Guide", type: "video", duration: "45:00", isPreview: false },
      { id: "l17", title: "CSS Grid Layout", type: "video", duration: "38:20", isPreview: false },
      { id: "l18", title: "Responsive Design & Media Queries", type: "video", duration: "29:10", isPreview: false },
      { id: "l19", title: "CSS Animations & Transitions", type: "video", duration: "24:00", isPreview: false },
      { id: "l20", title: "CSS Quiz", type: "quiz", questions: 20, isPreview: false },
    ],
  },
  {
    id: "s4", title: "JavaScript — Making Pages Interactive", totalDuration: "8h 45min",
    lessons: [
      { id: "l22", title: "JavaScript Fundamentals", type: "video", duration: "30:00", isPreview: false },
      { id: "l23", title: "Variables, Data Types & Operators", type: "video", duration: "25:10", isPreview: false },
      { id: "l24", title: "Functions & Scope", type: "video", duration: "35:20", isPreview: false },
      { id: "l25", title: "Arrays & Objects", type: "video", duration: "42:00", isPreview: false },
      { id: "l26", title: "DOM Manipulation", type: "video", duration: "38:15", isPreview: false },
      { id: "l27", title: "Events & Event Listeners", type: "video", duration: "28:30", isPreview: false },
      { id: "l28", title: "Async JavaScript — Promises & Async/Await", type: "video", duration: "55:00", isPreview: false },
      { id: "l29", title: "JavaScript Quiz", type: "quiz", questions: 25, isPreview: false },
    ],
  },
  {
    id: "s5", title: "React.js — Building Modern UIs", totalDuration: "10h 20min",
    lessons: [
      { id: "l30", title: "Introduction to React", type: "video", duration: "20:00", isPreview: false },
      { id: "l31", title: "JSX & Components", type: "video", duration: "26:10", isPreview: false },
      { id: "l32", title: "Props & State", type: "video", duration: "32:30", isPreview: false },
      { id: "l33", title: "React Hooks — useState & useEffect", type: "video", duration: "44:00", isPreview: false },
      { id: "l34", title: "Context API & Global State", type: "video", duration: "35:00", isPreview: false },
      { id: "l35", title: "React Router v6", type: "video", duration: "28:45", isPreview: false },
      { id: "l36", title: "React Quiz", type: "quiz", questions: 20, isPreview: false },
    ],
  },
  {
    id: "s6", title: "Node.js & Express — Backend Development", totalDuration: "7h 30min",
    lessons: [
      { id: "l37", title: "Node.js Fundamentals", type: "video", duration: "35:00", isPreview: false },
      { id: "l38", title: "Building REST APIs with Express", type: "video", duration: "52:00", isPreview: false },
      { id: "l39", title: "Middleware & Error Handling", type: "video", duration: "27:15", isPreview: false },
      { id: "l40", title: "Authentication with JWT", type: "video", duration: "48:00", isPreview: false },
      { id: "l41", title: "Backend Quiz", type: "quiz", questions: 18, isPreview: false },
    ],
  },
];

const LEARN_ITEMS = [
  "Build 25+ real-world projects from scratch",
  "Master HTML5, CSS3, and modern JavaScript (ES6+)",
  "React.js with hooks, context, and advanced patterns",
  "Node.js and Express.js for backend development",
  "MongoDB and SQL databases",
  "REST APIs and GraphQL",
  "Authentication with JWT and OAuth",
  "Deploy apps to AWS, Vercel, and Railway",
  "Git, GitHub, and professional workflow",
  "TypeScript fundamentals",
  "Testing with Jest and Cypress",
  "Performance optimization techniques",
];

// ─── STAR RATING ──────────────────────────────────────────────────────────────

function Stars({ rating, size = 13 }: { rating: number; size?: number }) {
  return (
    <span className="flex items-center gap-[2px]">
      {[1, 2, 3, 4, 5].map((i) => {
        const pct = Math.round(Math.min(1, Math.max(0, rating - (i - 1))) * 100);
        const id = `s${i}r${String(rating).replace(".", "")}`;
        return (
          <svg key={i} width={size} height={size} viewBox="0 0 20 20" style={{ display: "block" }}>
            <defs>
              <linearGradient id={id}>
                <stop offset={`${pct}%`} stopColor="#f59e0b" />
                <stop offset={`${pct}%`} stopColor="#d1d5db" />
              </linearGradient>
            </defs>
            <polygon
              points="10,1.5 12.6,7.2 19,7.9 14.2,12.4 15.7,18.8 10,15.6 4.3,18.8 5.8,12.4 1,7.9 7.4,7.2"
              fill={`url(#${id})`}
            />
          </svg>
        );
      })}
    </span>
  );
}

// ─── ACCORDION SECTION ────────────────────────────────────────────────────────

function SectionAccordion({ section, defaultOpen = false }: { section: Section; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-gray-200 last:border-b-0">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center gap-3 px-5 py-4 bg-gray-50 hover:bg-gray-100 transition-colors text-left"
      >
        <span className="text-gray-600 flex-shrink-0">
          {open ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
        </span>
        <span className="flex-1 text-[14px] font-semibold text-gray-900">{section.title}</span>
        <span className="text-[12px] text-gray-500 whitespace-nowrap ml-2 flex-shrink-0">
          {section.lessons.length} lectures · {section.totalDuration}
        </span>
      </button>

      {open && (
        <div className="bg-white">
          {section.lessons.map((lesson) => {
            const Icon =
              lesson.type === "video" ? Play :
              lesson.type === "quiz" ? FileQuestion : BookOpen;
            return (
              <div
                key={lesson.id}
                className={`flex items-center gap-3 px-5 py-3 border-t border-gray-100 text-[13px] ${lesson.isPreview ? "cursor-pointer hover:bg-purple-50 group" : ""}`}
              >
                <Icon
                  size={14}
                  className={`flex-shrink-0 ${lesson.isPreview ? "text-purple-600" : "text-gray-400"}`}
                  fill={lesson.type === "video" ? "currentColor" : "none"}
                />
                <span className={`flex-1 ${lesson.isPreview ? "text-purple-700 group-hover:underline" : "text-gray-700"}`}>
                  {lesson.title}
                </span>
                <div className="flex items-center gap-2 ml-2 flex-shrink-0">
                  {lesson.isPreview && (
                    <span className="text-[11px] border border-purple-600 text-purple-600 px-1.5 py-0.5 rounded font-medium leading-none">
                      Preview
                    </span>
                  )}
                  {lesson.type === "quiz" && <span className="text-[12px] text-gray-400">{lesson.questions} questions</span>}
                  {lesson.type === "video" && lesson.duration && <span className="text-[12px] text-gray-400">{lesson.duration}</span>}
                  {!lesson.isPreview && <Lock size={12} className="text-gray-300" />}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─── PURCHASE CARD ────────────────────────────────────────────────────────────

function PurchaseCard() {
  const [wishlisted, setWishlisted] = useState(false);
  const [couponOpen, setCouponOpen] = useState(false);

  return (
    <div className="bg-white border border-gray-200 shadow-2xl overflow-hidden">
      {/* Thumbnail */}
      <div className="relative aspect-video bg-gray-900 flex items-center justify-center cursor-pointer group overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 to-gray-900 opacity-90" />
        <div className="absolute inset-0 flex items-center justify-center">
          {/* fake code lines bg */}
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute h-[2px] bg-white/10 rounded"
              style={{ top: `${10 + i * 11}%`, left: "10%", width: `${40 + Math.sin(i) * 30}%` }}
            />
          ))}
        </div>
        <div className="relative z-10 flex flex-col items-center gap-2">
          <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-200">
            <Play size={22} className="text-gray-900 ml-1" fill="currentColor" />
          </div>
          <span className="text-white text-[13px] font-semibold">Preview this course</span>
        </div>
      </div>

      <div className="p-5">
        {/* Price row */}
        <div className="flex items-baseline gap-2 mb-1">
          <span className="text-[30px] font-bold text-gray-900 leading-none">$14.99</span>
          <span className="text-[16px] text-gray-400 line-through">$99.99</span>
          <span className="text-[14px] font-bold text-red-600">85% off</span>
        </div>

        {/* Countdown */}
        <div className="flex items-center gap-1.5 text-red-600 text-[12px] font-semibold mb-4">
          <AlarmClock size={13} />
          <span>2 days left at this price!</span>
        </div>

        {/* Buy button */}
        <button className="w-full bg-[#a435f0] hover:bg-[#8710d8] active:bg-[#6d0fb8] text-white font-bold py-3.5 text-[15px] mb-3 transition-colors">
          Buy Now
        </button>

        {/* Cart button */}
        <button className="w-full border-2 border-gray-800 text-gray-800 hover:bg-gray-50 font-bold py-3 text-[14px] mb-3 transition-colors flex items-center justify-center gap-2">
          <ShoppingCart size={16} />
          Add to Cart
        </button>

        <p className="text-center text-[12px] text-gray-500 mb-3">30-Day Money-Back Guarantee</p>

        {/* Coupon */}
        <button
          onClick={() => setCouponOpen((v) => !v)}
          className="w-full text-[13px] text-gray-700 underline underline-offset-2 mb-2 text-center block"
        >
          Apply Coupon
        </button>
        {couponOpen && (
          <div className="flex gap-2 mb-3">
            <input
              autoFocus
              className="flex-1 border border-gray-300 px-3 py-2 text-[13px] focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Enter coupon code"
            />
            <button className="bg-[#a435f0] text-white px-3 py-2 text-[13px] font-bold hover:bg-[#8710d8]">
              Apply
            </button>
          </div>
        )}

        {/* Share/Wish */}
        <div className="flex items-center justify-center gap-5 mb-5">
          {[
            { icon: Share2, label: "Share" },
            { icon: Heart, label: wishlisted ? "Wishlisted" : "Wishlist", onClick: () => setWishlisted((v) => !v), active: wishlisted },
            { icon: Trophy, label: "Gift" },
          ].map(({ icon: Icon, label, onClick, active }) => (
            <button
              key={label}
              onClick={onClick}
              className={`flex items-center gap-1.5 text-[12px] underline underline-offset-2 ${active ? "text-red-500" : "text-gray-600 hover:text-gray-900"}`}
            >
              <Icon size={13} className={active ? "fill-red-500" : ""} />
              {label}
            </button>
          ))}
        </div>

        {/* Includes */}
        <div className="border-t border-gray-100 pt-4">
          <p className="font-bold text-[13px] text-gray-900 mb-3">This course includes:</p>
          <ul className="space-y-2.5">
            {[
              [MonitorPlay, "64 hours on-demand video"],
              [FileQuestion, "35 coding exercises"],
              [Download, "Downloadable resources"],
              [Smartphone, "Access on mobile and TV"],
              [Trophy, "Certificate of completion"],
            ].map(([Icon, label]: any) => (
              <li key={label} className="flex items-center gap-2.5 text-[13px] text-gray-700">
                <Icon size={14} className="text-gray-500 flex-shrink-0" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

// ─── PAGE ─────────────────────────────────────────────────────────────────────

export default function CourseInfoPage() {
  const [showAllSections, setShowAllSections] = useState(false);
  const [showFullDesc, setShowFullDesc] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [mobileWishlisted, setMobileWishlisted] = useState(false);

  const visibleSections = showAllSections ? SECTIONS : SECTIONS.slice(0, 4);
  const totalLessons = SECTIONS.reduce((a, s) => a + s.lessons.length, 0);

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif" }}>

      {/* ── NAVBAR ── */}
      <header className="fixed top-0 inset-x-0 z-50 h-[56px] bg-[#1c1d1f] flex items-center px-4 gap-4">
        <span className="text-[22px] font-black text-white tracking-tight flex-shrink-0" style={{ fontFamily: "Georgia, serif" }}>
          udemy
        </span>
        <div className="flex-1 max-w-[520px] hidden md:flex items-center bg-white rounded-full h-[38px] px-4 gap-2 border-2 border-transparent focus-within:border-gray-800">
          <svg width="14" height="14" fill="none" stroke="#9ca3af" strokeWidth="2.5" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
          </svg>
          <input className="flex-1 text-[14px] text-gray-800 bg-transparent outline-none placeholder-gray-400" placeholder="Search for anything" />
        </div>
        <div className="ml-auto flex items-center gap-3">
          <span className="hidden lg:block text-[13px] text-gray-300 hover:text-white cursor-pointer">Udemy Business</span>
          <span className="hidden lg:block text-[13px] text-gray-300 hover:text-white cursor-pointer">Teach on Udemy</span>
          <ShoppingCart size={20} className="text-gray-300 hover:text-white cursor-pointer" />
          <button className="border border-white text-white text-[13px] font-medium px-3.5 py-1.5 hover:bg-white hover:text-gray-900 transition-colors">Log in</button>
          <button className="bg-white text-gray-900 text-[13px] font-bold px-3.5 py-1.5 hover:bg-gray-100 transition-colors">Sign up</button>
        </div>
      </header>

      {/* ── HERO ── */}
      <div className="bg-[#1c1d1f] pt-[56px]">
        <div className="max-w-[1200px] mx-auto px-6 py-8">
          {/* Two-column: text | card */}
          <div className="flex gap-8 items-start">

            {/* Left: course details */}
            <div className="flex-1 min-w-0">
              {/* Breadcrumb */}
              <nav className="flex items-center gap-1 text-[12px] text-[#cec0fc] mb-3 flex-wrap">
                {["Development", "Web Development", "JavaScript"].map((c, i, a) => (
                  <span key={c} className="flex items-center gap-1">
                    <span className="hover:underline cursor-pointer">{c}</span>
                    {i < a.length - 1 && <ChevronRight size={11} className="text-gray-500" />}
                  </span>
                ))}
              </nav>

              <h1 className="text-[26px] md:text-[28px] font-bold text-white leading-tight mb-3">
                The Complete Web Development Masterclass 2024
              </h1>
              <p className="text-[15px] text-gray-300 leading-snug mb-4">
                Become a Full-Stack Web Developer. Learn HTML, CSS, JavaScript, React, Node.js, MongoDB, and more — from zero to job-ready.
              </p>

              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#eceb98] text-[#3d3c0a] text-[11px] font-bold px-2 py-0.5">Bestseller</span>
                {["Web Dev", "JavaScript", "React", "Node.js"].map((t) => (
                  <span key={t} className="border border-gray-600 text-gray-400 text-[11px] px-2 py-0.5 rounded-sm">{t}</span>
                ))}
              </div>

              {/* Rating */}
              <div className="flex flex-wrap items-center gap-2 text-[13px] mb-3">
                <span className="text-[#f59e0b] font-bold">4.7</span>
                <Stars rating={4.7} size={14} />
                <span className="text-[#cec0fc] hover:underline cursor-pointer">(28,342 ratings)</span>
                <span className="text-gray-400">142,890 students</span>
              </div>

              <div className="text-[13px] text-gray-400 mb-4">
                Created by{" "}
                <span className="text-[#cec0fc] hover:underline cursor-pointer font-medium">Alex Johnson</span>
              </div>

              <div className="flex flex-wrap gap-4 text-[12px] text-gray-400">
                <span className="flex items-center gap-1.5"><AlarmClock size={13} /> Last updated 12/2024</span>
                <span className="flex items-center gap-1.5"><Globe size={13} /> English</span>
                <span className="flex items-center gap-1.5"><BarChart2 size={13} /> All Levels</span>
                <span className="flex items-center gap-1.5"><BookOpen size={13} /> 412 lectures · 64h total</span>
              </div>
            </div>

            {/* Right: Card — only visible on xl+ in hero */}
            <div className="hidden xl:block w-[340px] flex-shrink-0 -mb-[200px]">
              <PurchaseCard />
            </div>
          </div>
        </div>
      </div>

      {/* ── STICKY TABS ── */}
      <div className="sticky top-[56px] z-40 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-[1200px] mx-auto px-6 xl:pr-[380px] flex">
          {["Overview", "Curriculum", "Instructor", "Reviews"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab.toLowerCase())}
              className={`px-4 py-4 text-[13px] font-semibold border-b-[3px] transition-colors whitespace-nowrap ${
                activeTab === tab.toLowerCase()
                  ? "border-[#1c1d1f] text-[#1c1d1f]"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* ── BODY ── */}
      <div className="max-w-[1200px] mx-auto px-6 py-8 flex gap-10 items-start">

        {/* Left: main content */}
        <div className="flex-1 min-w-0">

          {/* WHAT YOU'LL LEARN */}
          <section className="border border-gray-200 p-6 mb-8">
            <h2 className="text-[20px] font-bold text-gray-900 mb-4">What you'll learn</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
              {LEARN_ITEMS.map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-[14px] text-gray-700 leading-snug">
                  <CheckCircle2 size={15} className="text-gray-800 flex-shrink-0 mt-0.5" />
                  {item}
                </div>
              ))}
            </div>
          </section>

          {/* REQUIREMENTS */}
          <section className="mb-8">
            <h2 className="text-[20px] font-bold text-gray-900 mb-3">Requirements</h2>
            <ul className="space-y-2">
              {[
                "No prior coding experience needed — we start from scratch",
                "A computer with internet access (Mac, Windows, or Linux)",
                "Willingness to learn and practice regularly",
              ].map((r) => (
                <li key={r} className="flex items-start gap-2.5 text-[14px] text-gray-700">
                  <span className="w-[5px] h-[5px] rounded-full bg-gray-800 flex-shrink-0 mt-[7px]" />
                  {r}
                </li>
              ))}
            </ul>
          </section>

          {/* CURRICULUM */}
          <section className="mb-8" id="curriculum">
            <h2 className="text-[20px] font-bold text-gray-900 mb-1">Course content</h2>
            <div className="flex flex-wrap items-center gap-2 text-[13px] text-gray-600 mb-4">
              <span>{SECTIONS.length} sections</span>
              <span className="text-gray-300">•</span>
              <span>{totalLessons} lectures</span>
              <span className="text-gray-300">•</span>
              <span>64h total length</span>
            </div>

            <div className="flex justify-end mb-2">
              <button className="text-[13px] text-[#5022c3] hover:text-[#3b0e91] font-medium underline underline-offset-2">
                Expand all sections
              </button>
            </div>

            <div className="border border-gray-200 overflow-hidden">
              {visibleSections.map((s, i) => (
                <SectionAccordion key={s.id} section={s} defaultOpen={i === 0} />
              ))}
            </div>

            {!showAllSections && SECTIONS.length > 4 && (
              <button
                onClick={() => setShowAllSections(true)}
                className="mt-3 w-full border-2 border-gray-800 py-3 text-[14px] font-bold text-gray-800 hover:bg-gray-50 transition-colors flex items-center justify-center gap-1.5"
              >
                <ChevronDown size={15} />
                {SECTIONS.length - 4} more sections
              </button>
            )}
          </section>

          {/* DESCRIPTION */}
          <section className="mb-8">
            <h2 className="text-[20px] font-bold text-gray-900 mb-3">Description</h2>
            <div className={`relative text-[14px] text-gray-700 leading-relaxed ${!showFullDesc ? "max-h-36 overflow-hidden" : ""}`}>
              <p className="mb-3">
                Welcome to the most comprehensive web development course on the internet! This course covers everything you need to go from absolute beginner to professional full-stack developer. You'll build real projects, learn modern best practices, and gain confidence to tackle any web project.
              </p>
              <p className="mb-3">
                Throughout this course, you'll work on <strong>25+ real-world projects</strong> that you can add to your portfolio. Each one is carefully designed to teach specific concepts while building something genuinely useful.
              </p>
              <p>
                We cover the <strong>complete modern web stack</strong> — from your first HTML tag to deploying full-stack applications to production servers. You'll learn industry best practices, professional workflows, and the tools used at top tech companies worldwide.
              </p>
              {!showFullDesc && (
                <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-white to-transparent pointer-events-none" />
              )}
            </div>
            <button
              onClick={() => setShowFullDesc((v) => !v)}
              className="mt-2 flex items-center gap-1 text-[14px] text-[#5022c3] font-bold hover:text-[#3b0e91]"
            >
              {showFullDesc ? <><ChevronUp size={15} /> Show less</> : <><ChevronDown size={15} /> Show more</>}
            </button>
          </section>

          {/* INSTRUCTOR */}
          <section className="mb-8" id="instructor">
            <h2 className="text-[20px] font-bold text-gray-900 mb-4">Instructor</h2>
            <div className="flex items-start gap-4">
              <div className="w-[80px] h-[80px] rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white font-bold text-2xl flex-shrink-0 shadow-lg">
                AJ
              </div>
              <div>
                <p className="font-bold text-[16px] text-[#5022c3] hover:underline cursor-pointer">Alex Johnson</p>
                <p className="text-[13px] text-gray-500 mb-3">Senior Full-Stack Developer & Educator</p>
                <div className="flex flex-wrap gap-4 text-[13px] text-gray-700 mb-3">
                  <span className="flex items-center gap-1.5"><Star size={13} className="text-[#f59e0b] fill-[#f59e0b]" /> 4.8 Instructor Rating</span>
                  <span className="flex items-center gap-1.5"><Award size={13} className="text-gray-500" /> 28,342 Reviews</span>
                  <span className="flex items-center gap-1.5"><Users size={13} className="text-gray-500" /> 142k Students</span>
                  <span className="flex items-center gap-1.5"><Play size={13} className="text-gray-500" /> 8 Courses</span>
                </div>
                <p className="text-[14px] text-gray-700 leading-relaxed">
                  Alex is a senior full-stack developer with 10+ years of experience building web applications at companies including two YC-backed startups. He's passionate about making complex topics approachable and has helped over 140,000 students launch their careers in tech.
                </p>
              </div>
            </div>
          </section>

          {/* REVIEWS */}
          <section id="reviews" className="pb-24 xl:pb-8">
            <h2 className="text-[20px] font-bold text-gray-900 mb-5">Student Reviews</h2>
            <div className="flex gap-8 items-center mb-7">
              <div className="flex flex-col items-center flex-shrink-0">
                <span className="text-[58px] font-bold text-[#f59e0b] leading-none">4.7</span>
                <Stars rating={4.7} size={20} />
                <span className="text-[11px] text-gray-500 mt-1 font-semibold">Course Rating</span>
              </div>
              <div className="flex-1 flex flex-col gap-2.5">
                {[{ s: 5, p: 68 }, { s: 4, p: 22 }, { s: 3, p: 7 }, { s: 2, p: 2 }, { s: 1, p: 1 }].map(({ s, p }) => (
                  <div key={s} className="flex items-center gap-2.5">
                    <div className="flex-1 h-[10px] bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-[#f59e0b] rounded-full" style={{ width: `${p}%` }} />
                    </div>
                    <Stars rating={s} size={11} />
                    <span className="text-[12px] text-[#5022c3] font-medium w-7 text-right">{p}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sample reviews */}
            {[
              { name: "Priya S.", init: "P", rating: 5, date: "2 weeks ago", text: "Absolutely brilliant course. I went from zero to building full-stack apps. Alex explains everything so clearly and the projects are genuinely fun." },
              { name: "Marcus T.", init: "M", rating: 5, date: "1 month ago", text: "Best investment I've made this year. The projects are practical and the explanations are thorough. The Node.js section alone is worth it." },
              { name: "Chen L.", init: "C", rating: 4, date: "3 weeks ago", text: "Really solid course, covers a huge amount of material. I'd have liked a bit more on TypeScript but overall it's fantastic value." },
            ].map((rev) => (
              <div key={rev.name} className="py-5 border-b border-gray-100 last:border-b-0">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-full bg-purple-100 text-purple-700 font-bold text-[14px] flex items-center justify-center flex-shrink-0">
                    {rev.init}
                  </div>
                  <div>
                    <p className="font-semibold text-[14px] text-gray-900">{rev.name}</p>
                    <div className="flex items-center gap-1.5">
                      <Stars rating={rev.rating} size={11} />
                      <span className="text-[11px] text-gray-400">{rev.date}</span>
                    </div>
                  </div>
                </div>
                <p className="text-[14px] text-gray-700 leading-relaxed">{rev.text}</p>
              </div>
            ))}
          </section>
        </div>

        {/* Right: sticky card */}
        <div className="hidden xl:block w-[340px] flex-shrink-0">
          <div className="sticky top-[112px]">
            <PurchaseCard />
          </div>
        </div>
      </div>

      {/* ── MOBILE BOTTOM BAR ── */}
      <div className="xl:hidden fixed bottom-0 inset-x-0 bg-white border-t border-gray-200 shadow-2xl flex items-center gap-3 px-4 py-3 z-50">
        <div>
          <div className="text-[20px] font-bold text-gray-900 leading-none">$14.99</div>
          <div className="text-[12px] text-gray-400 line-through">$99.99</div>
        </div>
        <button className="flex-1 bg-[#a435f0] hover:bg-[#8710d8] text-white font-bold py-3.5 text-[14px] transition-colors">
          Buy Now
        </button>
        <button
          onClick={() => setMobileWishlisted((v) => !v)}
          className="w-12 h-12 border-2 border-gray-200 flex items-center justify-center flex-shrink-0"
        >
          <Heart size={18} className={mobileWishlisted ? "fill-red-500 text-red-500" : "text-gray-600"} />
        </button>
      </div>
    </div>
  );
}