import fetchWeek from "../data/fetch-week.js";
import { splitIntervalsByDay } from "../../../utils/split-by-date.js";

export async function buildWeekSingle(options, range) {
  const projects = await fetchWeek(options, range);
  if (!projects || projects.length === 0) return null;

  const p = projects[0];

  const days = splitIntervalsByDay(p.intervals, range);

  let totalSeconds = 0;
  let activeDays = 0;

  const reportDays = Object.entries(days).map(([date, intervals]) => {
    const daySeconds = intervals.reduce((a, i) => a + i.seconds, 0);
    if (daySeconds > 0) activeDays++;
    totalSeconds += daySeconds;

    return {
      date,
      intervals,
      totalSeconds: daySeconds,
    };
  });

  return {
    name: p.name,
    range,
    days: reportDays,
    totalSeconds,
    activeDays,
    totalDays: 7,
  };
}

export async function buildWeekMulti(options, range) {
  const projects = await fetchWeek(options, range);
  if (!projects || projects.length === 0) return null;

  const daysMap = {};
  let totalSeconds = 0;
  let activeDays = new Set();

  for (const p of projects) {
    const days = splitIntervalsByDay(p.intervals, range);

    for (const [date, intervals] of Object.entries(days)) {
      const seconds = intervals.reduce((a, i) => a + i.seconds, 0);
      if (seconds === 0) continue;

      activeDays.add(date);
      totalSeconds += seconds;

      if (!daysMap[date]) daysMap[date] = [];
      daysMap[date].push({
        project: p.name,
        seconds,
      });
    }
  }

  return {
    range,
    days: daysMap,
    totalSeconds,
    activeDays: activeDays.size,
    totalDays: 7,
  };
}
