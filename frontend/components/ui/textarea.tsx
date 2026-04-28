import * as React from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(({ className, ...props }, ref) => {
  return (
    <textarea
      ref={ref}
      className={cn(
        "flex min-h-[96px] w-full rounded-lg border border-border bg-sidebar px-3 py-2.5 text-sm text-foreground shadow-card outline-none transition placeholder:text-secondary/80 focus:border-primary/40 focus:ring-2 focus:ring-ring",
        className
      )}
      {...props}
    />
  );
});

Textarea.displayName = "Textarea";
