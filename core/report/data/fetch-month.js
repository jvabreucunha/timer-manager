import prisma from "../../../prisma/prisma-client.js";

export default function fetchMonth(options, range) {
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
          AND: [
            { startedAt: { lt: range.to } },
            {
              OR: [
                { endedAt: { gt: range.from } },
                { endedAt: null },
              ],
            },
          ],
        },
        select: {
          startedAt: true,
          endedAt: true,
          duration: true,
        },
      },
    },
  });
}
