import fetchYear from "../data/fetch-year.js";

export async function buildYearSingle(options, range) {
  const projects = await fetchYear(options, range);
  if (!projects || projects.length === 0) return null;

  const project = projects[0];

  const months = Array.from({ length: 12 }, (_, i) => ({
    index: i,
    totalDuration: 0,
  }));

  project.intervals.forEach((i) => {
    const start = new Date(i.startedAt);
    const monthIndex = start.getMonth();
    months[monthIndex].totalDuration += i.duration;
  });

  const total = months.reduce((acc, m) => acc + m.totalDuration, 0);

  return {
    name: project.name,
    year: range.from.getFullYear(),
    months,
    totalDuration: total,
    avgMonthly: Math.floor(total / 12),
  };
}

export async function buildYearMulti(options, range) {
  const projects = await fetchYear(options, range);
  if (!projects || projects.length === 0) return null;

  const report = projects.map((p) => {
    const total = p.intervals.reduce((acc, i) => acc + i.duration, 0);

    return {
      name: p.name,
      totalDuration: total,
    };
  });

  const totalAll = report.reduce((acc, p) => acc + p.totalDuration, 0);

  const activeProjects = report.filter((p) => p.totalDuration > 0).length;

  return {
    year: range.from.getFullYear(),
    projects: report,
    totalDuration: totalAll,
    avgMonthly: Math.floor(totalAll / 12),
    activeProjects,
  };
}
