/**
 * Where a `position: fixed` popup actually lands.
 *
 * Both dropdowns on the site portal their panel out of the field and place it
 * with `position: fixed`, so the sticky header, a scrolling sidebar and the
 * enquiry dialog's own `overflow` cannot clip it. That works on the plain
 * assumption that fixed coordinates are viewport coordinates — and inside the
 * enquiry dialog they are not: the dialog carries a `transform` from its
 * entry animation, which makes it, rather than the viewport, the containing
 * block for anything fixed inside it. A panel placed at the field's viewport
 * x then opened a dialog's width away from the field.
 *
 * Rather than guess from computed style which ancestor might be doing it, a
 * throwaway `inset: 0` probe asks the browser directly: the box it comes back
 * with is the one fixed coordinates are measured from.
 */

export type FixedBox = { left: number; top: number; right: number; bottom: number };

function viewportBox(): FixedBox {
  return { left: 0, top: 0, right: window.innerWidth, bottom: window.innerHeight };
}

export function fixedBox(host: HTMLElement | null): FixedBox {
  if (!host || host === document.body || !host.isConnected) return viewportBox();

  const probe = document.createElement("div");
  probe.style.cssText = "position:fixed;inset:0;visibility:hidden;pointer-events:none;";
  host.appendChild(probe);
  const rect = probe.getBoundingClientRect();
  probe.remove();

  // A host that establishes nothing gives the viewport back, which is right.
  return { left: rect.left, top: rect.top, right: rect.right, bottom: rect.bottom };
}

/** The element a portalled panel belongs in: a modal's own top layer, or the body. */
export function portalHost(from: HTMLElement | null): HTMLElement {
  return from?.closest("dialog") ?? document.body;
}
