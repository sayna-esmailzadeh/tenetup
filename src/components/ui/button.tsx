import React, { ButtonHTMLAttributes, ReactNode } from "react";
import clsx from "clsx";

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "color"> {
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  loading?: boolean;
  innerClassName?: string;
  fullWidth?: boolean;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  variant?: "default" | "default-outlined";
}

const sizeClasses = {
  xs: "px-2 py-1 text-xs",
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-base",
  lg: "px-5 py-2.5 text-lg",
  xl: "px-6 py-3 text-xl",
};

const variantClasses = {
  default: "bg-black text-white hover:bg-neutral-900",
  "default-outlined":
    "bg-white border border-black text-black hover:bg-neutral-900",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      innerClassName,
      children,
      leftIcon,
      rightIcon,
      loading,
      fullWidth,
      size = "md",
      variant = "default",
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        {...props}
        className={clsx(
          "rounded-md cursor-pointer inline-flex items-center justify-center transition-colors",
          "disabled:opacity-50 disabled:cursor-not-allowed",

          variantClasses[variant],

          sizeClasses[size],

          fullWidth && "w-full",

          className
        )}
      >
        {leftIcon && <span className="flex items-center pr-2">{leftIcon}</span>}

        <span className={clsx("flex items-center", innerClassName)}>
          {children}
          {loading && (
            <span className="ml-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-r-transparent" />
          )}
        </span>

        {rightIcon && (
          <span className="flex items-center pl-2">{rightIcon}</span>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";
