import { useId, type InputHTMLAttributes, type ReactNode } from "react";
import { CheckIcon, ChevronDownIcon, MinusIcon, PlusIcon } from "./icons";
import { PlainButton } from "./ui";

const box = "w-full text-ellipsis rounded-2xl border bg-white px-4 leading-[1.4] text-ink transition-colors duration-300 placeholder:text-mute placeholder:opacity-100 hover:border-mute focus:border-ink";
const edge = (error?: string) => (error ? "border-rust" : "border-line");

type A11y = { id: string; "aria-invalid": boolean; "aria-describedby": string };
type FieldProps = { label: string; hint?: string; error?: string; className?: string; children: (a11y: A11y) => ReactNode };

/** Label, control and message, tied together for screen readers. */
function Field({ label, hint, error, className = "", children }: FieldProps) {
  const id = useId();
  return (
    <div className={`flex min-w-0 flex-col gap-2 ${className}`}>
      <label htmlFor={id} className="t-small font-medium">
        {label}
      </label>
      {children({ id, "aria-invalid": Boolean(error), "aria-describedby": `${id}-note` })}
      <p id={`${id}-note`} className={`t-small empty:hidden ${error ? "text-rust" : "text-mute"}`}>
        {error ?? hint}
      </p>
    </div>
  );
}

type Common = { label: string; hint?: string; error?: string; value: string; onChange: (value: string) => void; className?: string };

export const TextField = ({ label, hint, error, value, onChange, className, ...rest }: Common & Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "onChange">) => (
  <Field label={label} hint={hint} error={error} className={className}>
    {(a11y) => <input {...rest} {...a11y} value={value} onChange={(e) => onChange(e.target.value)} className={`h-13 ${box} ${edge(error)}`} />}
  </Field>
);

export const TextArea = ({ label, hint, error, value, onChange, placeholder, className, maxLength }: Common & { placeholder?: string; maxLength?: number }) => (
  <Field label={label} hint={hint} error={error} className={className}>
    {(a11y) => <textarea {...a11y} rows={4} maxLength={maxLength} placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} className={`py-3.5 ${box} ${edge(error)}`} />}
  </Field>
);

export type Option = { value: string; label: string };

export const SelectField = ({ label, hint, error, value, onChange, options, placeholder, className }: Common & { options: readonly Option[]; placeholder?: string }) => (
  <Field label={label} hint={hint} error={error} className={className}>
    {(a11y) => (
      <span className="relative block">
        <select {...a11y} value={value} onChange={(e) => onChange(e.target.value)} className={`h-13 appearance-none truncate pr-11 ${box} ${edge(error)}`}>
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDownIcon size={14} strokeWidth={1.9} className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2" />
      </span>
    )}
  </Field>
);

/** Radio group drawn as pills. */
export function Choices({ label, value, onChange, options, error, hint, className = "" }: Common & { options: readonly Option[] }) {
  const id = useId();
  return (
    <fieldset aria-describedby={`${id}-note`} aria-invalid={Boolean(error)} className={className}>
      <legend className="t-small mb-2 font-medium">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o.value}
            className={`relative flex min-h-12 cursor-pointer items-center rounded-full border bg-white px-5 leading-tight font-medium transition-colors duration-300 hover:border-mute has-checked:border-ink has-checked:bg-ink has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-heather ${edge(error)}`}
          >
            <input type="radio" name={id} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} className="absolute inset-0 size-full cursor-pointer opacity-0" />
            {o.label}
          </label>
        ))}
      </div>
      <p id={`${id}-note`} className={`t-small mt-2 empty:hidden ${error ? "text-rust" : "text-mute"}`}>
        {error ?? hint}
      </p>
    </fieldset>
  );
}

/** Number with a minus and a plus button. */
export const Stepper = ({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (value: number) => void }) => (
  <div role="group" aria-label={label} className="flex flex-col gap-2">
    <p aria-hidden="true" className="t-small font-medium">
      {label}
    </p>
    <div className="flex h-13 items-center gap-2 self-start rounded-full border border-line bg-white px-1">
      <button type="button" aria-label="One less" disabled={value <= min} onClick={() => onChange(value - 1)} className="grid size-11 place-items-center rounded-full transition-colors duration-300 enabled:hover:bg-paper disabled:cursor-default disabled:opacity-40">
        <MinusIcon size={14} />
      </button>
      <output aria-live="polite" className="w-6 text-center font-semibold tabular-nums">
        {value}
      </output>
      <button type="button" aria-label="One more" disabled={value >= max} onClick={() => onChange(value + 1)} className="grid size-11 place-items-center rounded-full transition-colors duration-300 enabled:hover:bg-paper disabled:cursor-default disabled:opacity-40">
        <PlusIcon size={14} />
      </button>
    </div>
  </div>
);

/** The answer after a form. Every form here is a demo, and this says so. */
export const FormResult = ({ title, children, onReset, resetLabel }: { title: string; children: ReactNode; onReset: () => void; resetLabel: string }) => (
  <div role="status" tabIndex={-1} ref={(el) => el?.focus({ preventScroll: true })} className="flex flex-col items-start gap-5 outline-none">
    <span className="grid size-13 place-items-center rounded-full bg-heather text-white">
      <CheckIcon size={18} strokeWidth={2} />
    </span>
    <h2 className="t-h4">{title}</h2>
    <div className="flex flex-col gap-2 text-mute">{children}</div>
    <p className="t-small font-medium text-heather">Demo form: nothing was sent and nothing was stored.</p>
    <PlainButton onClick={onReset}>{resetLabel}</PlainButton>
  </div>
);
