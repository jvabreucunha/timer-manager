export default function resolveDateRange(options) {
  const now = new Date();

  if (options.today) {
    const start = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate()
    );
    const end = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + 1
    );

    return { from: start, to: end, flag: "today" };
  }

  if (options.week) {
    const start = new Date(now);
    start.setHours(0, 0, 0, 0);

    start.setDate(start.getDate() - start.getDay());

    const end = new Date(start);
    end.setDate(start.getDate() + 7);

    return { from: start, to: end, flag: "week" };
  }

  if (options.month) {
    const start = new Date(now.getFullYear(), now.getMonth(), 1);
    const end = new Date(now.getFullYear(), now.getMonth() + 1, 1);
    return { from: start, to: end, flag: "month" };
  }

  if (options.year) {
    const start = new Date(now.getFullYear(), 0, 1);
    const end = new Date(now.getFullYear() + 1, 0, 1);

    return { from: start, to: end, flag: "year" };
  }

  if (options.from || options.to) {
    if (!options.from || !options.to) {
      throw new Error("Use --from e --to juntos");
    }

    return {
      from: new Date(options.from),
      to: new Date(options.to),
      flag: "date-interval",
    };
  }

  return {
    from: new Date(0),
    to: now,
    flag: "default",
  };
}
