import { Star } from "lucide-react";

export function StarRating({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className="size-4"
          fill={i < count ? "var(--primary)" : "none"}
          stroke="var(--primary)"
          strokeWidth={1.5}
        />
      ))}
    </div>
  );
}
