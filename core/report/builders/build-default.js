import fetchDefault from "../data/fetch-default.js";

export async function buildDefaultSingle(options, range) {
  const projects  = await fetchDefault(options, range);
  if (!projects || projects.length === 0) return null;

  const p = projects[0]

  return {
    name: p.name,
    totalDuration: p.intervals.reduce((acc, i) => acc + i.duration, 0),
  };
}

export async function buildDefaultMulti(options, range) {
  const projects = await fetchDefault(options, range);
  if (!projects || projects.length === 0) return null;

  return projects.map((p) => ({
    name: p.name,
    totalDuration: p.intervals.reduce((acc, i) => acc + i.duration, 0),
  }));
}
