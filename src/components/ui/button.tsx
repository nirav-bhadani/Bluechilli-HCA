import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "btn-premium btn-premium-solid bg-brand text-white shadow-brand hover:shadow-[0_16px_36px_-10px_rgba(0,85,140,0.55)] active:scale-[0.98]",
        secondary:
          "btn-premium btn-premium-soft bg-white text-ink border border-line shadow-soft hover:border-brand-200 hover:text-ink focus-visible:text-ink hover:shadow-card active:scale-[0.98]",
        outline:
          "btn-premium btn-premium-soft border border-brand-200 text-brand hover:bg-brand-50 hover:text-ink focus-visible:text-ink active:scale-[0.98]",
        ghost: "text-slate hover:bg-surface hover:text-ink",
        navy:
          "btn-premium btn-premium-solid bg-navy text-white active:scale-[0.98]",
        white:
          "btn-premium btn-premium-soft bg-white text-brand hover:text-ink focus-visible:text-ink active:scale-[0.98]",
        link: "text-brand underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 px-4 text-xs",
        default: "h-11 px-6",
        lg: "h-13 px-8 py-3.5 text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
