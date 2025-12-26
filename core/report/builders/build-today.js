import fetchToday from "../data/fetch-today.js";
import { clampIntervalToRange } from "../../../utils/interval-clamp.js";

export async function buildTodaySingle(options, range) {
  const projects = await fetchToday(options, range);
  if (!projects || projects.length === 0) return null;

  const p = projects[0];
  const clamped = p.intervals
    .map((i) => clampIntervalToRange(i, range.from, range.to))
    .filter(Boolean);

  const intervals = clamped.map((c) => ({
    start: c.start,
    end: c.end,
    seconds: c.seconds,
  }));

  const totalSeconds = intervals.reduce((acc, i) => acc + i.seconds, 0);

  return {
    name: p.name,
    intervals,
    totalSeconds,
  };
}

export async function buildTodayMulti(options, range) {
  const projects = await fetchToday(options, range);
  if (!projects || projects.length === 0) return [];

  return projects.map((p) => {
    const clamped = p.intervals
      .map((i) => clampIntervalToRange(i, range.from, range.to))
      .filter(Boolean);

    const totalSeconds = clamped.reduce((acc, c) => acc + c.seconds, 0);

    return {
      name: p.name,
      totalSeconds,
    };
  });
}
