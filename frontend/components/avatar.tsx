import { User2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function Avatar({
  src,
  name,
  className
}: {
  src?: string;
  name: string;
  className?: string;
}) {
  if (src) {
    return <img alt={name} src={src} className={cn("h-11 w-11 rounded-lg object-cover", className)} />;
  }

  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      className={cn(
        "flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-sky-400 text-sm font-bold text-white shadow-card",
        className
      )}
    >
      {initials || <User2 className="h-4 w-4" />}
    </div>
  );
}
