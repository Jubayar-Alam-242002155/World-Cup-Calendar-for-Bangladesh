import { addMinutes } from 'date-fns';
import { format, utcToZonedTime } from 'date-fns-tz';

export const BD_TIMEZONE = 'Asia/Dhaka';

export function toBangladeshDate(utcDate: string) {
  return utcToZonedTime(new Date(utcDate), BD_TIMEZONE);
}

export function formatBangladeshTime(utcDate: string, pattern = "PPP 'at' p") {
  return format(toBangladeshDate(utcDate), pattern, { timeZone: BD_TIMEZONE });
}

export function formatBangladeshTimeShort(utcDate: string) {
  return format(toBangladeshDate(utcDate), "dd MMM, p", { timeZone: BD_TIMEZONE });
}

export function buildIcsDate(utcDate: string) {
  return format(new Date(utcDate), "yyyyMMdd'T'HHmmss'Z'");
}

export function buildIcsEndDate(utcDate: string) {
  return format(addMinutes(new Date(utcDate), 120), "yyyyMMdd'T'HHmmss'Z'");
}
