import prisma from "../../../prisma/prisma-client.js";

export default function fetchToday(options = {}, range) {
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
          startedAt: { lt: range.to },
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
