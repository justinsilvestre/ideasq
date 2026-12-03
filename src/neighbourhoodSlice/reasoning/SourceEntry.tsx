import { SOURCES } from "./sources";

/** Shows one source's number and description, linking to it when it is online. */
export function SourceEntry({ id }: { id: number }) {
  const source = SOURCES.get(id);
  return (
    <>
      <span className="font-semibold text-stone-800">[{id}]</span>{" "}
      {source?.url ? (
        <a
          href={source.url}
          target="_blank"
          rel="noreferrer"
          className="underline decoration-stone-400 hover:text-stone-900"
        >
          {source.text}
        </a>
      ) : (
        (source?.text ?? "Source missing from the research findings.")
      )}
    </>
  );
}
