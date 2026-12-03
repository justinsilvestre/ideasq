export function SiteHeader() {
  return (
    <header className="pointer-events-none absolute top-4 left-4 rounded-lg bg-white/70 px-5 py-4 text-stone-800 shadow-sm backdrop-blur-sm">
      <h1 className="text-2xl font-semibold">Settlement layout</h1>
      <p className="mt-1 max-w-sm text-sm text-stone-600">
        One compact town of 10,000 people in ten neighbourhoods, between a lake
        and terraced mountains. Drag to orbit, scroll to zoom.
      </p>
    </header>
  );
}
