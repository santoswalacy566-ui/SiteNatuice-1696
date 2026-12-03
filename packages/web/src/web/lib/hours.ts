/** Whether the store is open right now in São Paulo time, based on the store's hour range. */
export function isOpenNow(openFrom: number, openTo: number, now = new Date()) {
  const hour = Number(
    new Intl.DateTimeFormat("pt-BR", { hour: "numeric", hour12: false, timeZone: "America/Sao_Paulo" }).format(now),
  );
  return hour >= openFrom && hour < openTo;
}
