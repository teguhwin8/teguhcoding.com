/**
 * Splits a service name from the dashboard into a title and its details:
 * "Landing page (1 halaman)" or "Audit: cek website".
 */
export function splitServiceName(name: string): { title: string; detail?: string } {
  const match = name.match(/^(.+?)\s*\((.+)\)$/) ?? name.match(/^([^:]+):\s*(.+)$/);
  if (!match) return { title: name };
  const [, title, detail] = match;
  return { title, detail: detail.charAt(0).toUpperCase() + detail.slice(1) };
}
