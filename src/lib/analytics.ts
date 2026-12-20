export type PortfolioMetric =
  | "Reel Play"
  | "Availability Click"
  | "Contact Click"
  | "Form Conversion";

declare global {
  interface Window {
    plausible?: (eventName: PortfolioMetric) => void;
  }
}

/**
 * Sends event names only. Do not attach email, name, message, or project data.
 * Tracking is a no-op until NEXT_PUBLIC_PLAUSIBLE_DOMAIN is configured.
 */
export function trackMetric(eventName: PortfolioMetric) {
  if (typeof window === "undefined") return;
  window.plausible?.(eventName);
}
