import { clampIntervalToRange } from "./interval-clamp.js";

export function splitIntervalsByDay(intervals, range) {
  const days = {};

  for (const interval of intervals) {
    let cursor = new Date(range.from);

    while (cursor < range.to) {
      const dayStart = new Date(cursor);
      const dayEnd = new Date(cursor);
      dayEnd.setDate(dayEnd.getDate() + 1);

      const clamped = clampIntervalToRange(interval, dayStart, dayEnd);
      if (clamped) {
        const key = dayStart.toISOString().slice(0, 10);
        if (!days[key]) days[key] = [];
        days[key].push(clamped);
      }

      cursor.setDate(cursor.getDate() + 1);
    }
  }

  return days;
}
