import ReportManager from "../../core/report/report-manager.js";

export default function reportCommand(program) {
  program
    .command("report")
    .description("Gera relatórios de tempo")
    .option("-p, --project <name>", "Filtrar por projeto")
    .option("--today", "Relatório da hoje")
    .option("--week", "Relatório da semana atual")
    .option("--month", "Relatório do mês atual")
    .option("--year", "Relatório do ano atual")
    .option("--from <date>", "Data inicial (YYYY-MM-DD)")
    .option("--to <date>", "Data final (YYYY-MM-DD)")
    .action(async (options) => {
      const report = new ReportManager();

      await report.generate(options);
    });
}
