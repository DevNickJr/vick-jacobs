import * as React from "react";
import { cn } from "@/app/lib/utils";

const Label = React.forwardRef<
  HTMLLabelElement,
  React.LabelHTMLAttributes<HTMLLabelElement>
>(({ className, ...props }, ref) => (
  <label
    ref={ref}
    className={cn(
      "text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground",
      className
    )}
    {...props}
  />
));
Label.displayName = "Label";

export { Label };
