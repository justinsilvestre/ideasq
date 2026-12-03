import type { ReactNode } from "react";

/** A round button for the tour's controls, named for screen readers by `label`. */
export function NavButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
      className="grid size-11 place-items-center rounded-full text-2xl hover:bg-stone-100 disabled:opacity-30"
    >
      {children}
    </button>
  );
}
