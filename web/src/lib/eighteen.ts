/**
 * The 18 easter egg has two independent ways in — typing "18" anywhere, or
 * finding the hidden 18 in the cricket section and clicking it three times.
 * Both go through this event so there is exactly one celebration to maintain,
 * and neither trigger needs to know the other exists.
 */
export const EIGHTEEN_EVENT = "cricket:eighteen";

export function celebrateEighteen() {
  window.dispatchEvent(new CustomEvent(EIGHTEEN_EVENT));
}
