export function validOrigin(value: unknown): value is string {
  return (
    typeof value === "string" &&
    /^https:\/\/[a-z0-9][a-z0-9-]{0,62}\.cartosketch\.com$/.test(value) &&
    value !== "https://www.cartosketch.com"
  );
}
