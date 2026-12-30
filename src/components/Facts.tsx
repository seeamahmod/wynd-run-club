import type { ReactNode } from "react";

/** Short facts, name on the left and value on the right. */
export const Facts = ({ items, className = "" }: { items: readonly { name: string; value: ReactNode }[]; className?: string }) => (
  <dl className={`border-b border-line ${className}`}>
    {items.map((f) => (
      <div key={f.name} className="grid grid-cols-[110px_1fr] gap-4 border-t border-line py-4 md:grid-cols-[140px_1fr]">
        <dt className="text-mute">{f.name}</dt>
        <dd className="font-medium">{f.value}</dd>
      </div>
    ))}
  </dl>
);
