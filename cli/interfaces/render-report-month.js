import chalk from "chalk";
import formatSeconds from "../../utils/format-seconds.js";
import header from "./header.js";
import formatDayLabel from "../../utils/format-day-label.js";
import line from "./line.js";

export function renderMonthSingle(report) {
  console.log(`Período: 📅 ${report.label}`);
  header(`Processo: ${report.name}`);
  line()

  report.days.forEach((d) => {
    const label = formatDayLabel(d.date);
    const time =
      d.totalDuration > 0
        ? formatSeconds(d.totalDuration)
        : "—";

    console.log(
      label.padEnd(10),
      `(${time})`
    );
  });

  line()
  console.log(
    chalk.bold("Total:".padEnd(10)),
    formatSeconds(report.totalDuration)
  );
}

export function renderMonthMulti(data) {
  const { label, report } = data

  header("📊 Relatório Mensal por Projeto");
  console.log(`Período: ${label}`);
  line()

  const maxName = Math.max(...report.map((p) => p.name.length)) + 3;

  const total = report.reduce((acc, p) => acc + p.totalDuration, 0);

  report.forEach((p) => {
    console.log(p.name.padEnd(maxName), formatSeconds(p.totalDuration));
  });

  line()
  console.log(chalk.bold("Total:".padEnd(maxName)), formatSeconds(total));
}
