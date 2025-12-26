import TimeManager from "../../core/time-manager.js";
import prisma from "../../prisma/prisma-client.js";
import { input, confirm } from "@inquirer/prompts";
import chalk from "chalk";
import path from "path";
import fs from "fs";

export default function initCommand(program) {
  program
    .command("init")
    .description("Iniciando um novo Projeto")
    .action(async () => {
      try {
        console.log();
        console.log(chalk.bold.white("TIMER"));
        console.log(chalk.gray("─".repeat(32)));
        console.log(chalk.dim("Configurando novo projeto"));

        const projectName = await input({
          message: "Qual o nome do projeto?",
          default: path.basename(process.cwd()),
          validate: (value) => {
            if (!value.trim()) return chalk.red("❌ Nome é obrigatório");
            if (value.length > 50)
              return chalk.red("❌ Nome muito longo (máx 50 caracteres)");
            return true;
          },
        });

        const existingName = await prisma.project.findUnique({
          where: { name: projectName },
        });

        if (existingName) {
          const shouldOverwrite = await confirm({
            message: chalk.yellow(
              `⚠️  Já existe um projeto com este nome: "${existingName.name}". Deseja sobrescrevê-lo?`
            ),
            default: false,
          });

          if (!shouldOverwrite) {
            console.log(
              chalk.red("\n❌ Criação de novo projeto cancelada pelo usuário")
            );
            return;
          }

          await prisma.project.delete({
            where: { id: existingName.id },
          });
        }

        const rootPath = await input({
          message: "Pasta raiz do projeto:",
          default: process.cwd(),
          validate: async (value) => {
            const normalized = path.resolve(value);

            if (!value.trim())
              return chalk.red("❌ Obrigatório informar a pasta");

            if (!fs.existsSync(normalized)) {
              return chalk.red("❌ Pasta não existe!");
            }

            return true;
          },
        });

        const normalizedPath = path.resolve(rootPath);

        const existingPath = await prisma.project.findUnique({
          where: { rootPath: normalizedPath },
        });

        if (existingPath) {
          const shouldOverwrite = await confirm({
            message: chalk.yellow(
              `⚠️  Já existe projeto "${existingPath.name}" nesta pasta. Sobrescrever?`
            ),
            default: false,
          });

          if (!shouldOverwrite) {
            console.log(
              chalk.red("\n❌ Criação de novo projeto cancelada pelo usuário")
            );
            return;
          }

          await prisma.project.delete({
            where: { id: existingPath.id },
          });
        }

        const project = await prisma.project.create({
          data: {
            name: projectName,
            rootPath: normalizedPath,
          },
        });

        const startNow = await confirm({
          message: "Deseja iniciar o timer agora?",
          default: true,
        });

        console.log(chalk.gray("─".repeat(32)));
        console.log(chalk.bold.green("✔ Projeto criado com sucesso!"));

        if (startNow) {
          const tm = new TimeManager();
          await tm.start(project.id);
        }
        
      } catch (err) {
        if (err.name === "ExitPromptError" || err.message.includes("cancel")) {
          console.log(chalk.red("\n❌ Operação cancelada pelo usuário"));
        } else {
          console.error(chalk.red("❌ Erro ao iniciar o timer:"), err.message);
        }
      }
    });
}
