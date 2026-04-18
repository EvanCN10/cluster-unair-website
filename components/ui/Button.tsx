import * as React from "react";

import { cn } from "@/lib/utils";

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, type = "button", ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          "px-5 py-2 bg-red-900 rounded-[10px] shadow-[0px_1px_4px_0px_rgba(156,55,73,1.00)] flex justify-center items-center gap-2.5 text-white text-2xl font-bold font-body cursor-pointer transition-colors duration-200 ease-out hover:bg-red-800",
          className,
        )}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";

export type ButtonLinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement>;

const ButtonLink = React.forwardRef<HTMLAnchorElement, ButtonLinkProps>(
  ({ className, ...props }, ref) => {
    return (
      <a
        ref={ref}
        className={cn(
          "px-5 py-2 bg-red-900 rounded-[10px] shadow-[0px_1px_4px_0px_rgba(156,55,73,1.00)] flex justify-center items-center gap-2.5 text-white text-2xl font-bold cursor-pointer transition-colors [font-family:var(--font-body)] duration-200 ease-out hover:bg-red-800",
          className,
        )}
        {...props}
      />
    );
  },
);

ButtonLink.displayName = "ButtonLink";

export { Button, ButtonLink };
