import { Match } from '../data/matches';
import { buildIcsDate, buildIcsEndDate } from './time';

function sanitize(value: string) {
  return value.replace(/\r\n|\r|\n/g, '\\n').replace(/,/g, '\\,');
}

function buildCalendarHeader() {
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//World Cup 2026 Bangladesh Calendar//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:World Cup 2026 Bangladesh Calendar',
    'X-WR-TIMEZONE:Asia/Dhaka',
    'BEGIN:VTIMEZONE',
    'TZID:Asia/Dhaka',
    'BEGIN:STANDARD',
    'DTSTART:19700101T000000',
    'TZOFFSETFROM:+0600',
    'TZOFFSETTO:+0600',
    'TZNAME:+06',
    'END:STANDARD',
    'END:VTIMEZONE'
  ].join('\r\n');
}

export function buildIcsForMatches(matches: Match[]) {
  const events = matches
    .map((match) => {
      const start = buildIcsDate(match.utcKickoff);
      const end = buildIcsEndDate(match.utcKickoff);
      const title = `${match.homeTeam.toUpperCase()} vs ${match.awayTeam.toUpperCase()} - ${match.stage}`;
      const description = sanitize(`Match: ${match.homeTeam} vs ${match.awayTeam}\nStadium: ${match.stadium}, ${match.city}\nKickoff: ${match.utcKickoff} UTC`);
      return [
        'BEGIN:VEVENT',
        `UID:${match.id}@worldcup2026bangladesh.com`,
        `DTSTAMP:${buildIcsDate(new Date().toISOString())}`,
        `DTSTART:${start}`,
        `DTEND:${end}`,
        `SUMMARY:${sanitize(title)}`,
        `DESCRIPTION:${description}`,
        `LOCATION:${sanitize(`${match.stadium}, ${match.city}`)}`,
        'END:VEVENT'
      ].join('\r\n');
    })
    .join('\r\n');

  return [buildCalendarHeader(), events, 'END:VCALENDAR'].join('\r\n');
}

export function buildGoogleCalendarImportLink(origin: string, matchIds: number[]) {
  if (!matchIds.length) {
    return '#';
  }

  const url = `${origin}/api/calendar?matchIds=${matchIds.join(',')}`;
  return `https://calendar.google.com/calendar/u/0/r?cid=${encodeURIComponent(url)}`;
}

export function buildIcsUrlForMatches(matchIds: number[]) {
  if (!matchIds.length) return '/api/calendar';
  return `/api/calendar?matchIds=${matchIds.join(',')}`;
}
