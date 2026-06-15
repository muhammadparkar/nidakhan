import * as React from "react";

function cn(...classes: Array<string | false | undefined | null>) {
  return classes.filter(Boolean).join(" ");
}

const cardVariants = {
  default: "rounded-2xl border border-navy-deep/10 bg-white shadow-sm",
  lifted:
    "rounded-2xl border border-navy-deep/15 bg-white shadow-[0px_5px_0px_0px_var(--sand-strong)] transition-[transform,box-shadow] duration-300 hover:translate-y-[5px] hover:shadow-none",
  inner: "rounded-2xl border-[0.5px] border-navy-deep/15 p-2",
} as const;

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: keyof typeof cardVariants;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = "default", children, ...props }, ref) => {
    if (variant === "inner") {
      return (
        <div
          ref={ref}
          className={cn("relative w-full", cardVariants.inner, className)}
          {...props}
        >
          <div className="rounded-xl border border-navy-deep/10 bg-gradient-to-br from-white to-light shadow-[2px_2px_10px_rgba(13,34,47,0.08)] transition-colors duration-300 group-hover:border-aqua/30">
            {children}
          </div>
        </div>
      );
    }

    return (
      <div
        ref={ref}
        className={cn("relative w-full", cardVariants[variant], className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);
Card.displayName = "Card";

export const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6", className)} {...props} />
));
CardContent.displayName = "CardContent";
