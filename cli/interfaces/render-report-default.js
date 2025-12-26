import chalk from "chalk";
import formatSeconds from "../../utils/format-seconds.js";
import header from "./header.js";
import line from "./line.js";

export function renderSingleDefaultReport(project) {
  header(`📌 Projeto: ${project.name}`);

  console.log(
    chalk.bold("Tempo total trabalhado:"),
    formatSeconds(project.totalDuration)
  );
}

export function renderMultiDefaultReport(report) {
  header("📁 Todos os projetos");

  const maxNameLength = Math.max(4, ...report.map((r) => r.name.length)) + 3;

  const formattedTimes = report.map((r) => formatSeconds(r.totalDuration));
  const TotalTime = report.reduce((acc, i) => acc + i.totalDuration, 0);

  const maxTimeLength = Math.max(...formattedTimes.map((t) => t.length));

  report.forEach((r, index) => {
    const time = formattedTimes[index];

    console.log(r.name.padEnd(maxNameLength), time.padStart(maxTimeLength));
  });

  const spacing = Math.max(0, maxNameLength - 7);

  line()
  console.log(
    chalk.bold("Total:", " ".repeat(spacing), formatSeconds(TotalTime))
  );
}
