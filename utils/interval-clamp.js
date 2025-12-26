export function clampIntervalToRange(interval, from, to) {
  const startedAt = new Date(interval.startedAt);
  const endedAt = interval.endedAt ? new Date(interval.endedAt) : new Date();

  const startMs = Math.max(startedAt.getTime(), from.getTime());
  const endMs = Math.min(endedAt.getTime(), to.getTime());

  const seconds = Math.floor((endMs - startMs) / 1000);
  if (seconds <= 0) return null;

  return {
    start: new Date(startMs),
    end: new Date(endMs),
    seconds,
  };
}
