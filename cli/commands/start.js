import TimeManager from "../../core/time-manager.js";
import prisma from "../../prisma/prisma-client.js";
import chalk from "chalk";

export default function startCommand(program) {
  program
    .command("start")
    .argument("<projectName>", "Nome do projeto")
    .description("Iniciando timer")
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
      const result = await tm.start(project.id);

      if (result.status === "started") {
        console.log(chalk.green("✔ Timer iniciado"));
      } else {
        console.log(chalk.green("⏱ Timer já estava em execução"));
      }
    });
}
