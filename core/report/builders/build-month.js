import fetchMonth from "../data/fetch-month.js";
import getDaysBetween from "../../../utils/get-days-between.js";
import dateKey from "../../../utils/date-key.js";
import monthLabel from "../../../utils/month-label.js";

export async function buildMonthMulti(options, range) {
  const projects = await fetchMonth(options, range);
  if (!projects || projects.length === 0) return null;

  return {
    label: monthLabel(range.from), 
    report: projects.map((p) => ({
      name: p.name,
      totalDuration: p.intervals.reduce((acc, i) => acc + i.duration, 0),
    })),
  };
}

export async function buildMonthSingle(options, range) {
  const projects = await fetchMonth(options, range);
  if (!projects || projects.length === 0) return null;

  const project = projects[0];
  const days = getDaysBetween(range.from, range.to);

  const daysReport = days.map((day) => {
    const key = dateKey(day);

    const total = project.intervals
      .filter((i) => dateKey(i.startedAt) === key)
      .reduce((acc, i) => acc + i.duration, 0);

    return {
      date: day,
      totalDuration: total,
    };
  });

  return {
    name: project.name,
    label: monthLabel(range.from),
    days: daysReport,
    totalDuration: daysReport.reduce((acc, d) => acc + d.totalDuration, 0),
  };
}
