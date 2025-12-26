import prisma from "../../../prisma/prisma-client.js";

export default function fetchWeek(options = {}, range) {
  const projectWhere = {};

  if (options.project) {
    projectWhere.name = options.project;
  }

  return prisma.project.findMany({
    where: projectWhere,
    select: {
      id: true,
      name: true,
      intervals: {
        where: {
          startedAt: {
            gte: range.from,
            lt: range.to,
          },
          endedAt: {
            not: null,
          },
        },
        orderBy: { startedAt: "asc" },
        select: {
          id: true,
          startedAt: true,
          endedAt: true,
          duration: true,
        },
      },
    },
  });
}
