import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium tracking-[0.01em] transition-all duration-300 disabled:pointer-events-none disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-gold cursor-pointer select-none",
  {
    variants: {
      variant: {
        primary:
          "bg-gold text-obsidian hover:bg-ivory active:scale-[0.985] shadow-[0_8px_30px_rgba(200,162,88,0.18)]",
        secondary:
          "bg-charcoal text-ivory border border-ivory/15 hover:border-gold/60 hover:text-gold active:scale-[0.985]",
        ghost:
          "text-stone hover:text-ivory hover:bg-ivory/[0.05] active:scale-[0.985]",
        link: "text-gold underline-offset-4 hover:underline rounded-none px-0 h-auto",
      },
      size: {
        default: "h-11 px-6 py-2.5",
        sm: "h-9 px-4 text-xs tracking-[0.04em]",
        lg: "h-12 px-7 text-[0.9375rem]",
        icon: "h-11 w-11 p-0",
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
