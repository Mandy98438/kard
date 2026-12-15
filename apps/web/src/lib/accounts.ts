// Server only. Accounts and personal cards need a real database. A production
// build with none configured shows the demo and says sign-up is closed.
export function accountsOpen(): boolean {
  if (process.env.NODE_ENV !== "production") return true;
  const url = process.env.DATABASE_URL ?? "";
  return url !== "" && !/@?(localhost|127\.0\.0\.1)[:/]/.test(url);
}
