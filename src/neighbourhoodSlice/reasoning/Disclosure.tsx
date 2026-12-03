import type { ReactNode } from "react";

/** Shows a small toggle that expands its content in place. */
export function Disclosure({
  summary,
  children,
}: {
  summary: string;
  children: ReactNode;
}) {
  return (
    <details className="group text-xs text-stone-700">
      <summary className="inline-flex cursor-pointer list-none items-center gap-1 rounded font-medium text-stone-600 hover:text-stone-900 focus-visible:outline-2 focus-visible:outline-stone-500 [&::-webkit-details-marker]:hidden">
        {summary}
        <span aria-hidden className="transition-transform group-open:rotate-90">
          ▸
        </span>
      </summary>
      <div className="mt-1">{children}</div>
    </details>
  );
}
