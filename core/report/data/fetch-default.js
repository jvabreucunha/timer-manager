import prisma from "../../../prisma/prisma-client.js";

export default function fetchDefault(options, range) {
  const projectWhere = {};

  if (options.project) {
    projectWhere.name = options.project;
  }

  return prisma.project.findMany({
    where: projectWhere,
    select: {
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
        select: {
          duration: true,
        },
      },
    },
  });
}
