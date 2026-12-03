/**
 * Which design decision the reader is looking at.
 * A pinned decision stays selected until cleared. A preview shows while the reader hovers or focuses one, and takes precedence.
 */
export type Selection = { pinnedId: string | null; previewId: string | null };

export type SelectionAction =
  | { type: "preview"; id: string | null }
  | { type: "togglePin"; id: string }
  | { type: "clear" };

export const NO_SELECTION = {
  pinnedId: null,
  previewId: null,
} satisfies Selection;

export function selectionReducer(
  selection: Selection,
  action: SelectionAction,
): Selection {
  switch (action.type) {
    case "preview":
      return { ...selection, previewId: action.id };
    case "togglePin":
      return {
        ...selection,
        pinnedId: selection.pinnedId === action.id ? null : action.id,
      };
    case "clear":
      return NO_SELECTION;
  }
}

/** Returns the decision to highlight: the previewed one if any, otherwise the pinned one. */
export function activeIdOf(selection: Selection) {
  return selection.previewId ?? selection.pinnedId;
}

/** The callbacks a view uses to change the selection. */
export type SelectionHandlers = {
  onPreview: (id: string | null) => void;
  onTogglePin: (id: string) => void;
};
