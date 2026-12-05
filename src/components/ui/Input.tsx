import { forwardRef, type InputHTMLAttributes, useId } from "react";
import { cn } from "@/lib/utils";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  helpText?: string;
  error?: string;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, helpText, error, id, className, ...props },
  ref,
) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const helpId = helpText ? `${inputId}-help` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;

  return (
    <div className="grid gap-2">
      <label className="text-sm font-semibold text-primary" htmlFor={inputId}>
        {label}
        {props.required ? <span aria-hidden="true"> *</span> : null}
      </label>
      <input
        ref={ref}
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={
          [helpId, errorId].filter(Boolean).join(" ") || undefined
        }
        className={cn(
          "min-h-12 w-full rounded-sm border bg-surface px-4 py-3 text-base text-primary placeholder:text-secondary",
          error
            ? "border-error"
            : "border-border-accent hover:border-border-interactive",
          "disabled:cursor-not-allowed disabled:opacity-60",
          className,
        )}
        {...props}
      />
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
});
