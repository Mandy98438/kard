// The address visitors use. next.config.js works it out at build time.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
export const SITE_HOST = SITE_URL.replace(/^https?:\/\//, "");

export const CONTACT_URL = "https://mayankumrey.pages.dev/about";
