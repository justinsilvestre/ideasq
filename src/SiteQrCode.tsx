import { useId } from "react";
import qrCodeUrl from "./assets/siteQrCode.svg";

const SITE_ADDRESS = "justinsilvestre.github.io/ideasq";

/**
 * A small button that opens a QR code linking to the published site, large enough for an audience to scan from a projected screen.
 * The code itself is a fixed image, so it must be remade if the site's address changes.
 */
export function SiteQrCode() {
  const panelId = useId();
  return (
    <>
      <button
        type="button"
        aria-label="Show a QR code for this site"
        popoverTarget={panelId}
        className="pointer-events-auto -my-1 grid size-8 place-items-center rounded-full text-stone-500 hover:bg-white/80 hover:text-stone-700"
      >
        <QrIcon />
      </button>
      <div
        id={panelId}
        popover="auto"
        role="dialog"
        aria-label="QR code for this site"
        className="m-auto rounded-2xl bg-white p-6 text-center shadow-xl backdrop:bg-stone-900/40"
      >
        <img
          src={qrCodeUrl}
          alt={`QR code for ${SITE_ADDRESS}`}
          className="size-72 [image-rendering:pixelated] max-sm:size-60"
        />
        <p className="mt-3 text-sm text-stone-600">{SITE_ADDRESS}</p>
      </div>
    </>
  );
}

function QrIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <rect x="1.75" y="1.75" width="4.5" height="4.5" rx="0.5" />
      <rect x="9.75" y="1.75" width="4.5" height="4.5" rx="0.5" />
      <rect x="1.75" y="9.75" width="4.5" height="4.5" rx="0.5" />
      <path d="M10 10h1.5v1.5M14 10v1M10 14h1M12.5 12.5H14V14" />
    </svg>
  );
}
