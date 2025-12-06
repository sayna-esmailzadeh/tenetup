import clsx from "clsx";
import * as React from "react";

type InputProps = React.ComponentProps<"input"> & {
  error?: string;
  className?: string;
};

const InputBase = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", error, onChange, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1">
        <input
          ref={ref}
          type={type}
          onChange={onChange}
          className={clsx(
            "h-10 w-full rounded-lg border bg-transparent px-2 py-2 text-black outline-none",
            error ? "border-red-500" : "border-gray-300",
            className
          )}
          {...props}
        />
        {error && (
          <p className="flex items-center gap-1 text-sm text-red-600">
            {error}
          </p>
        )}
      </div>
    );
  }
);

InputBase.displayName = "Input";

export const Input = React.memo(InputBase);
