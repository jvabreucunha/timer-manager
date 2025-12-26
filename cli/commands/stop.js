import TimeManager from "../../core/time-manager.js";
import prisma from "../../prisma/prisma-client.js";
import chalk from "chalk";

export default function stopCommand(program) {
  program
    .command("stop")
    .argument("<projectName>", "Nome do projeto")
    .description("Fechando timer")
    .action(async (projectName) => {
      if (!projectName.trim()) {
        console.log(chalk.red("❌ Nome do projeto é obrigatório"));
        return;
      }

      const project = await prisma.project.findFirst({
        where: { name: projectName },
      });

      if (!project) {
        console.log(chalk.red("❌ Projeto não encontrado"));
        return;
      }

      const tm = new TimeManager();
      await tm.stop(project.id);

      console.log(chalk.green("✔ Timer Fechado"));
    });
}
