/** Currency of the underlying customer ledger. One account, one ledger currency. */
export type AccountCurrency = "EUR" | "USD";
export const ACCOUNT_CURRENCIES: AccountCurrency[] = ["EUR", "USD"];

export function accountCurrency(value: unknown): AccountCurrency {
  return value === "USD" ? "USD" : "EUR";
}

export function isAccountCurrency(value: unknown): value is AccountCurrency {
  return value === "USD" || value === "EUR";
}

export function currencySymbol(value: unknown): string {
  return accountCurrency(value) === "USD" ? "$" : "€";
}

export function bankIdentifierLabel(value: unknown): string {
  return accountCurrency(value) === "USD" ? "U.S. account number" : "IBAN";
}

export function accountIdentifier(user: { currency?: unknown; iban?: string | null; account_number?: string | null }): string {
  if (accountCurrency(user.currency) === "USD") return user.account_number || "Awaiting bank provisioning";
  return user.iban || "Pending approval";
}
