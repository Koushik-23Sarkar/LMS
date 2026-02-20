import { Star } from "lucide-react";

export const StarRating = ({ rating, size = "sm" }:any) => (
  <span className={`flex items-center gap-1 ${size === "sm" ? "text-xs" : "text-sm"}`}>
    <Star className={`${size === "sm" ? "h-3 w-3" : "h-4 w-4"} fill-amber-400 text-amber-400`} />
    <span className="text-amber-400 font-semibold">{rating}</span>
  </span>
);