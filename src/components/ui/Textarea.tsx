import { forwardRef, type TextareaHTMLAttributes, useId } from "react";
import { cn } from "@/lib/utils";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  helpText?: string;
  error?: string;
};

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea({ label, helpText, error, id, className, ...props }, ref) {
    const generatedId = useId();
    const textareaId = id ?? generatedId;
    const helpId = helpText ? `${textareaId}-help` : undefined;
    const errorId = error ? `${textareaId}-error` : undefined;

    return (
      <div className="grid gap-2">
        <label
          className="text-sm font-semibold text-primary"
          htmlFor={textareaId}
        >
          {label}
          {props.required ? <span aria-hidden="true"> *</span> : null}
        </label>
        <textarea
          ref={ref}
          id={textareaId}
          aria-invalid={error ? true : undefined}
          aria-describedby={
            [helpId, errorId].filter(Boolean).join(" ") || undefined
          }
          className={cn(
            "min-h-32 w-full resize-y rounded-sm border bg-surface px-4 py-3 text-base text-primary placeholder:text-secondary",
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
  },
);
