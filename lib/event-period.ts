import { bucharestDayKey } from "@/lib/catalog-search";

// Date-only camp rows use local midnight on the first day and the midnight
// after the final day. Never present those technical boundaries as arrival times.
export function campPeriod(event: { category: string; starts_at: string; ends_at: string | null }) {
  if (event.category !== "Tabere" || !event.ends_at) return null;
  const start = new Date(event.starts_at);
  const end = new Date(event.ends_at);
  if (!Number.isFinite(start.getTime()) || !Number.isFinite(end.getTime()) || end <= start) return null;
  const time = new Intl.DateTimeFormat("ro-RO", {timeZone:"Europe/Bucharest",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
  if (time.format(start) !== "00:00" || time.format(end) !== "00:00") return null;
  const day = new Intl.DateTimeFormat("ro-RO",{timeZone:"Europe/Bucharest",day:"numeric",month:"long",year:"numeric"});
  return { start:bucharestDayKey(start), endExclusive:bucharestDayKey(end),
    label:day.format(start)+" – "+day.format(new Date(end.getTime()-1)) };
}
