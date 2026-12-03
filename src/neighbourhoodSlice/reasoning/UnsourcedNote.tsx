/** Shows the part of a decision that rests on our own estimate, set apart from sourced text. */
export function UnsourcedNote({ text }: { text: string }) {
  return (
    <p className="mt-2 flex gap-2 rounded-md border border-dashed border-stone-400 px-2 py-1.5 text-xs leading-snug text-stone-700">
      <svg
        aria-hidden
        viewBox="0 0 16 16"
        className="mt-px size-3.5 shrink-0 text-stone-500"
      >
        <circle
          cx="8"
          cy="8"
          r="6.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M8 7v4.5M8 4.5v.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <span>
        <span className="font-semibold">Not from a source: </span>
        {text}
      </span>
    </p>
  );
}
