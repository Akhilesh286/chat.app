import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, ...props }, ref) => {
  return (
    <input
      ref={ref}
      className={cn(
        "flex h-9 w-full rounded-lg border border-border bg-sidebar px-3 text-sm text-foreground shadow-card outline-none transition placeholder:text-secondary/80 focus:border-primary/40 focus:ring-2 focus:ring-ring",
        className
      )}
      {...props}
    />
  );
});

Input.displayName = "Input";
