import React from 'react'
import { cn } from '@/lib/utils'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'secondary' | 'ghost' | 'liquid-glass'
  size?: 'default' | 'sm' | 'lg' | 'icon'
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', children, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center whitespace-nowrap rounded-full text-xs font-semibold ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none active:scale-95'

    const variants = {
      default: 'bg-primary text-primary-foreground hover:opacity-90 shadow-md',
      outline: 'border border-border bg-background hover:bg-muted hover:text-foreground text-foreground',
      secondary: 'bg-muted text-foreground hover:bg-muted/80',
      ghost: 'hover:bg-muted hover:text-foreground text-muted-foreground',
      'liquid-glass': 'liquid-glass text-foreground hover:text-primary hover:border-primary/40'
    }

    const sizes = {
      default: 'h-10 px-5 py-2',
      sm: 'h-8 px-3.5 text-[11px]',
      lg: 'h-12 px-8 text-sm',
      icon: 'h-9 w-9 p-0'
    }

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'
