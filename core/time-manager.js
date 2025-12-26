import prisma from "../prisma/prisma-client.js";

const IDLE_LIMIT_SECONDS = 10 * 60; // 10 minutos

export default class TimeManager {
  async getActiveInterval(projectId) {
    return prisma.interval.findFirst({
      where: {
        projectId,
        endedAt: null,
      },
      orderBy: {
        startedAt: "desc",
      },
    });
  }

  async activity(projectId) {
    await prisma.project.update({
      where: { id: projectId },
      data: { lastActivity: new Date() },
    });
  }

  async start(projectId) {
    const activeInterval = await this.getActiveInterval(projectId);

    if (!activeInterval) {
      await prisma.interval.create({
        data: {
          projectId,
          startedAt: new Date(),
          duration: 0,
        },
      });

      await this.activity(projectId);

      return { status: "started" };
    }

    await this.activity(projectId);
    return { status: "already_running" };
  }

  async stop(projectId) {
    const activeInterval = await this.getActiveInterval(projectId);

    if (!activeInterval) {
      return;
    }

    const project = await prisma.project.findUnique({
      where: { id: projectId },
    });

    const now = new Date();
    let effectiveEnd = now;

    if (project?.lastActivity) {
      const idleSeconds =
        (now.getTime() - project.lastActivity.getTime()) / 1000;

      if (idleSeconds > IDLE_LIMIT_SECONDS) {
        effectiveEnd = new Date(
          project.lastActivity.getTime() + IDLE_LIMIT_SECONDS * 1000
        );
      }
    }

    const durationInSeconds = Math.floor(
      (effectiveEnd.getTime() - activeInterval.startedAt.getTime()) / 1000
    );

    await prisma.interval.update({
      where: { id: activeInterval.id },
      data: {
        endedAt: effectiveEnd,
        duration: Math.max(durationInSeconds, 0),
      },
    });
  }
}
