// The demo card at /demo. It needs no database.

export function isDemoUsername(username: string): boolean {
  return username === "demo";
}

export function getDemoKard() {
  return {
    username: "demo",
    firstName: "Mayank",
    lastName: "Umrey",
    headline: "EEE undergrad, embedded AI",
    company: "Kard",
    avatarUrl: "/samples/demo.svg",
    email: null,
    phone: null,
    links: [
      { type: "GITHUB", label: "GitHub", url: "https://github.com/Mandy98438" },
      { type: "LINKEDIN", label: "LinkedIn", url: "https://www.linkedin.com/in/mayank-umrey-099493346/" },
      { type: "CUSTOM", label: "Portfolio", url: "https://mayankumrey.pages.dev" },
    ],
  };
}
