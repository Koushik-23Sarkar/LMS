export const MOCK_ENROLLED_COURSES = [
  {
    id: "1", title: "Full-Stack React & Node.js", thumbnail: null,
    teacher: "Sarah Chen", progress: 68, totalVideos: 42,
    duration: "24h 30m", rating: 4.8, category: "Development",
  },
  {
    id: "2", title: "Advanced TypeScript Patterns", thumbnail: null,
    teacher: "James Liu", progress: 34, totalVideos: 28,
    duration: "16h 10m", rating: 4.9, category: "Development",
  },
  {
    id: "3", title: "UI/UX Design Fundamentals", thumbnail: null,
    teacher: "Maya Patel", progress: 91, totalVideos: 35,
    duration: "19h 45m", rating: 4.7, category: "Design",
  },
];

export const MOCK_CATALOG = [
  { id: "4", title: "Machine Learning with Python", teacher: "Dr. Alex Kim", amount: 89.99, rating: 4.9, students: 12840, category: "AI/ML" },
  { id: "5", title: "AWS Cloud Architect", teacher: "Tom Richards", amount: 119.99, rating: 4.8, students: 8320, category: "Cloud" },
  { id: "6", title: "PostgreSQL Mastery", teacher: "Lisa Wang", amount: 59.99, rating: 4.7, students: 5610, category: "Database" },
  { id: "7", title: "Docker & Kubernetes", teacher: "Carlos Mendez", amount: 79.99, rating: 4.8, students: 9240, category: "DevOps" },
  { id: "8", title: "System Design Interview", teacher: "Priya Sharma", amount: 99.99, rating: 4.9, students: 15200, category: "Career" },
  { id: "9", title: "GraphQL APIs in Depth", teacher: "Ryan Park", amount: 69.99, rating: 4.6, students: 4380, category: "Backend" },
];

export const MOCK_NOTES = [
  { id: "1", content: "React's useCallback memoizes the function reference itself — use when passing callbacks to optimized child components.", course: "Full-Stack React & Node.js", video: "useCallback Deep Dive", time: "12:34", createdAt: "Feb 14" },
  { id: "2", content: "TypeScript discriminated unions are incredibly powerful for exhaustive pattern matching. Remember to use `never` for the default case.", course: "Advanced TypeScript Patterns", video: "Union Types", time: "8:20", createdAt: "Feb 12" },
  { id: "3", content: "Gestalt principles: proximity, similarity, continuity, closure. These are the foundation of visual grouping.", course: "UI/UX Design Fundamentals", video: "Visual Hierarchy", time: "5:45", createdAt: "Feb 10" },
];

export const MOCK_TEACHER_COURSES:any = [
  { id: "1", title: "Full-Stack React & Node.js", students: 1284, revenue: 115560, avgRating: 4.8, totalVideos: 42, status: "Published" },
  { id: "2", title: "Next.js 15 Masterclass", students: 876, revenue: 78840, avgRating: 4.9, totalVideos: 38, status: "Published" },
  { id: "3", title: "Node.js Microservices", students: 423, revenue: 38070, avgRating: 4.7, totalVideos: 29, status: "Draft" },
];

export const MOCK_ADMIN_USERS = [
  { id: "1", name: "Sarah Chen", email: "sarah@example.com", role: "TEACHER", courses: 3, enrolled: 0, joined: "Jan 2024" },
  { id: "2", name: "James Liu", email: "james@example.com", role: "STUDENT", courses: 0, enrolled: 5, joined: "Feb 2024" },
  { id: "3", name: "Maya Patel", email: "maya@example.com", role: "TEACHER", courses: 2, enrolled: 0, joined: "Dec 2023" },
  { id: "4", name: "Alex Kim", email: "alex@example.com", role: "STUDENT", courses: 0, enrolled: 8, joined: "Mar 2024" },
  { id: "5", name: "Tom Richards", email: "tom@example.com", role: "ADMIN", courses: 0, enrolled: 0, joined: "Nov 2023" },
];

export const MOCK_ADMIN_PAYMENTS = [
  { id: "1", user: "James Liu", course: "Full-Stack React & Node.js", amount: 89.99, status: "SUCCESS", date: "Feb 16, 2026" },
  { id: "2", user: "Alex Kim", course: "Advanced TypeScript Patterns", amount: 69.99, status: "SUCCESS", date: "Feb 15, 2026" },
  { id: "3", user: "Emma Davis", course: "UI/UX Design Fundamentals", amount: 59.99, status: "REFUNDED", date: "Feb 14, 2026" },
  { id: "4", user: "Chris Lee", course: "AWS Cloud Architect", amount: 119.99, status: "PENDING", date: "Feb 14, 2026" },
  { id: "5", user: "Nina Patel", course: "Machine Learning with Python", amount: 99.99, status: "SUCCESS", date: "Feb 13, 2026" },
];