import { forwardRef, type SelectHTMLAttributes, useId } from "react";
import { cn } from "@/lib/utils";

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  helpText?: string;
  error?: string;
};

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  function Select(
    { label, helpText, error, id, className, children, ...props },
    ref,
  ) {
    const generatedId = useId();
    const selectId = id ?? generatedId;
    const helpId = helpText ? `${selectId}-help` : undefined;
    const errorId = error ? `${selectId}-error` : undefined;

    return (
      <div className="grid gap-2">
        <label
          className="text-sm font-semibold text-primary"
          htmlFor={selectId}
        >
          {label}
          {props.required ? <span aria-hidden="true"> *</span> : null}
        </label>
        <select
          ref={ref}
          id={selectId}
          aria-invalid={error ? true : undefined}
          aria-describedby={
            [helpId, errorId].filter(Boolean).join(" ") || undefined
          }
          className={cn(
            "min-h-12 w-full rounded-sm border bg-surface px-4 py-3 text-base text-primary",
            error
              ? "border-error"
              : "border-border-accent hover:border-border-interactive",
            "disabled:cursor-not-allowed disabled:opacity-60",
            className,
          )}
          {...props}
        >
          {children}
        </select>
        {helpText ? (
          <p id={helpId} className="text-caption text-secondary">
            {helpText}
          </p>
        ) : null}
        {error ? (
          <p id={errorId} className="text-caption text-error" role="alert">
            {error}
          </p>
        ) : null}
      </div>
    );
  },
);
