import { BookOpen } from "lucide-react";

export const CoursePlaceholder = ({ title, category }:any) => {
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