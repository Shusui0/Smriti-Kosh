import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "liquid" | "ghost" | "outline"
  size?: "default" | "sm" | "lg" | "icon"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "liquid", size = "default", ...props }, ref) => {
    return (
      <button
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
          variant === "liquid" &&
            "liquid-glass text-foreground hover:scale-[1.03] cursor-pointer",
          variant === "default" &&
            "bg-primary text-primary-foreground hover:bg-primary/90",
          variant === "ghost" &&
            "hover:bg-accent hover:text-foreground",
          variant === "outline" &&
            "border border-border bg-transparent hover:bg-white/5",
          size === "default" && "px-6 py-2.5",
          size === "sm" && "px-4 py-2 text-xs",
          size === "lg" && "px-14 py-5 text-base",
          size === "icon" && "h-9 w-9",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
