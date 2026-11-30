import { injectable } from 'inversify';
import IDateTimeService from './interfaces/IDateTimeService';
import DropdownBasicDto from '@/types/dropdown-basic.dto';

// Built on Intl instead of moment + moment-timezone: the timezone database alone was several
// hundred KB in the shared bundle, loaded on every page for one formatting function.
const DEFAULT_TIMEZONE = 'Asia/Kolkata';

const formatterCache = new Map<string, Intl.DateTimeFormat>();

function getFormatter(timezone: string, displayTime: boolean): Intl.DateTimeFormat {
  const key = `${timezone}|${displayTime}`;
  let formatter = formatterCache.get(key);
  if (!formatter) {
    try {
      formatter = new Intl.DateTimeFormat('en-IN', {
        timeZone: timezone,
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        ...(displayTime ? { hour: 'numeric', minute: '2-digit', hour12: true } : {}),
      });
    } catch {
      // An invalid saved timezone must not crash every date cell.
      formatter = new Intl.DateTimeFormat('en-IN', {
        timeZone: DEFAULT_TIMEZONE,
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        ...(displayTime ? { hour: 'numeric', minute: '2-digit', hour12: true } : {}),
      });
    }
    formatterCache.set(key, formatter);
  }
  return formatter;
}

@injectable()
export default class DateTimeService implements IDateTimeService {
  constructor() {}
  convertToLocalDate(dateTimeOffset: Date | string, displayTime?: boolean, timezone?: string): string {
    if (!timezone && typeof window !== 'undefined') {
      timezone = localStorage.getItem('utz') || '';
    }
    timezone = timezone || DEFAULT_TIMEZONE;

    const dateTime = new Date(dateTimeOffset as unknown as string);
    if (isNaN(dateTime.getTime())) return '';

    const parts = getFormatter(timezone, !!displayTime).formatToParts(dateTime);
    const get = (type: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === type)?.value ?? '';

    // Matches the previous moment formats: "27 Nov, 2026" / "27 Nov, 2026 4:05 pm".
    const datePart = `${get('day')} ${get('month')}, ${get('year')}`;
    if (!displayTime) return datePart;
    return `${datePart} ${get('hour')}:${get('minute')} ${get('dayPeriod').toLowerCase()}`;
  }

  convertTimeToAmPm(time: string | null): string {
    if (!time) return '';

    const [hours, minutes] = time.split(':');
    const date = new Date();
    date.setHours(Number(hours));
    date.setMinutes(Number(minutes));

    const options: Intl.DateTimeFormatOptions = {
      hour: 'numeric',
      minute: 'numeric',
      hour12: true,
    };
    const formattedTime = date.toLocaleTimeString([], options);
    return formattedTime;
  }

  getMonths(): DropdownBasicDto[] {
    const months: DropdownBasicDto[] = [
      {
        value: 1,
        label: 'January',
      },
      {
        value: 2,
        label: 'February',
      },
      {
        value: 3,
        label: 'March',
      },
      {
        value: 4,
        label: 'April',
      },
      {
        value: 5,
        label: 'May',
      },
      {
        value: 6,
        label: 'June',
      },
      {
        value: 7,
        label: 'July',
      },
      {
        value: 8,
        label: 'August',
      },
      {
        value: 9,
        label: 'September',
      },
      {
        value: 10,
        label: 'October',
      },
      {
        value: 11,
        label: 'November',
      },
      {
        value: 12,
        label: 'December',
      },
    ];
    return months;
  }

  calculateDateDiff(fromDate: Date, toDate: Date): { year: number; month: number; days: number } {
    // Calendar diff: whole years, then whole months, then leftover days.
    const from = new Date(fromDate);
    const to = new Date(toDate);
    let year = to.getFullYear() - from.getFullYear();
    let month = to.getMonth() - from.getMonth();
    let days = to.getDate() - from.getDate();

    if (days < 0) {
      month -= 1;
      // Days in the month before `to`.
      days += new Date(to.getFullYear(), to.getMonth(), 0).getDate();
    }
    if (month < 0) {
      year -= 1;
      month += 12;
    }
    return { year, month, days };
  }

  formatDate(date: Date | string): string {
    const now = new Date();
    const inputDate = new Date(date);
    if (isNaN(inputDate.getTime())) return '';

    const diffMs = now.getTime() - inputDate.getTime();
    const minutesDiff = Math.floor(diffMs / 60_000);
    const hoursDiff = Math.floor(diffMs / 3_600_000);

    const sameDay = now.toDateString() === inputDate.toDateString();
    if (sameDay) {
      if (minutesDiff <= 0) return 'just now';
      if (minutesDiff < 60) return `${minutesDiff} minutes ago`;
      return `${hoursDiff} hours ago`;
    }

    const yesterday = new Date(now);
    yesterday.setDate(now.getDate() - 1);
    if (yesterday.toDateString() === inputDate.toDateString()) return 'yesterday';

    if (hoursDiff >= 0 && hoursDiff < 24) return `${hoursDiff} hours ago`;

    return this.convertToLocalDate(inputDate, true);
  }
}
