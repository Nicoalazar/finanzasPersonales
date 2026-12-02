/**
 * Meses (YYYY-MM, ordenados) ya saldados: los pagos netos cubren las deudas del mes más viejo al más nuevo,
 * y un mes queda saldado si lo pagado alcanza para él y todos los anteriores. Solo meses hasta `asOf`.
 * Funciona en las dos direcciones: si el neto es a mi favor (me debe) o en contra (le debo).
 */
export function settledMonths(months: { month: string; cents: number }[], paidCents: number, asOf: string): Set<string> {
  const out = new Set<string>();
  const total = months.filter((m) => m.month <= asOf).reduce((a, m) => a + m.cents, 0);
  const sign = total < 0 || (total === 0 && paidCents < 0) ? -1 : 1;
  let cum = 0;
  for (const m of months) {
    if (m.month > asOf) break;
    cum += m.cents;
    if (sign * cum > sign * paidCents) break;
    out.add(m.month);
  }
  return out;
}
