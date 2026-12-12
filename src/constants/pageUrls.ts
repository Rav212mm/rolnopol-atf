/**
 * Centralized page routes for the application.
 */
export const PAGE_URLS = {
  HOME: "/",
  LOGIN: "/login.html",
  REGISTER: "/register.html",
  DOCS: "/docs.html",
  API_DOCS: "/swagger.html",
  ALERTS: "/alerts.html",
} as const;

export type PageUrl = (typeof PAGE_URLS)[keyof typeof PAGE_URLS];