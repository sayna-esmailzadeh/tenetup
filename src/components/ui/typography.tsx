import React, { ElementType, ReactNode } from "react";
import clsx from "clsx";

type Variant =
  | "heading1"
  | "heading2"
  | "heading3"
  | "heading4"
  | "heading5"
  | "heading6"
  | "subtitle-primary"
  | "subtitle-secondary"
  | "body-primary"
  | "body-secondary"
  | "button"
  | "caption"
  | "overline"
  | "bold-heading5"
  | "bold-subtitle";

export type TypographyColor = "black" | "white";

type TypographyProps = {
  as?: ElementType;
  variant?: Variant;
  color?: TypographyColor;
  className?: string;
  children: ReactNode;
  required?: boolean;
};

const variantMap: Record<
  Variant,
  { className: string; defaultAs: ElementType }
> = {
  heading1: { className: "text-6xl font-light leading-tight", defaultAs: "h1" },
  heading2: { className: "text-5xl font-light leading-snug", defaultAs: "h2" },
  heading3: {
    className: "text-4xl font-normal leading-tight",
    defaultAs: "h3",
  },
  heading4: { className: "text-4xl font-normal leading-snug", defaultAs: "h4" },
  heading5: { className: "text-2xl font-normal leading-snug", defaultAs: "h5" },
  heading6: {
    className: "text-xl font-medium leading-relaxed",
    defaultAs: "h6",
  },
  "subtitle-primary": {
    className: "text-base font-normal leading-relaxed",
    defaultAs: "p",
  },
  "subtitle-secondary": {
    className: "text-sm font-medium leading-snug",
    defaultAs: "p",
  },
  "body-primary": {
    className: "text-base font-normal leading-normal",
    defaultAs: "p",
  },
  "body-secondary": {
    className: "text-sm font-normal leading-snug",
    defaultAs: "p",
  },
  button: {
    className: "text-sm font-medium leading-relaxed uppercase",
    defaultAs: "span",
  },
  caption: { className: "text-xs font-normal leading-snug", defaultAs: "span" },
  overline: {
    className: "text-xs font-normal leading-loose uppercase",
    defaultAs: "span",
  },
  "bold-heading5": {
    className: "text-2xl font-bold leading-snug",
    defaultAs: "h5",
  },
  "bold-subtitle": {
    className: "text-base font-semibold leading-relaxed",
    defaultAs: "p",
  },
};

const colorMap: Record<TypographyColor, string> = {
  black: "text-black dark:text-white",
  white: "text-white",
};

export const Typography = React.memo(
  ({
    as,
    variant = "body-primary",
    color = "black",
    className,
    children,
    required = false,
  }: TypographyProps) => {
    const Component = as || variantMap[variant].defaultAs;
    const classes = clsx(
      variantMap[variant].className,
      colorMap[color],
      className
    );

    return (
      <Component className={classes}>
        {children}
        {required && <span className="text-red-500 mx-1 text-xl">*</span>}
      </Component>
    );
  }
);

Typography.displayName = "Typography";
