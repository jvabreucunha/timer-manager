import formatSeconds from "../../utils/format-seconds.js";
import header from "./header.js";
import line from "./line.js";
import monthNameShort from "../../utils/month-name-short.js";

export function renderYearSingle(report) {
  header("📈 Relatório Anual");
  console.log(`Processo: ${report.name}`);
  console.log(`Período: Ano de ${report.year}`);
  line();

  report.months.forEach((m) => {
    const label = monthNameShort(m.index);
    const time = m.totalDuration > 0 ? formatSeconds(m.totalDuration) : "—";

    console.log(`${label}:   `, time);
  });

  line();
  console.log(
    "TOTAL:".padEnd(7),
    formatSeconds(report.totalDuration)
  );
  console.log(
    "Média mensal:".padEnd(8),
    formatSeconds(report.avgMonthly)
  );
}

export function renderYearMulti(report) {
  header("📊 Relatório Anual por Projeto");
  console.log(`Período: Ano de ${report.year}`);
  line();

  const maxName = Math.max(...report.projects.map((p) => p.name.length)) + 3;

  report.projects.forEach((p) => {
    console.log(p.name.padEnd(maxName), formatSeconds(p.totalDuration));
  });

  line();
  console.log(
    "Total:".padEnd(maxName),
    formatSeconds(report.totalDuration)
  );
  console.log(
    "Média mensal:".padEnd(maxName),
    formatSeconds(report.avgMonthly)
  );
  console.log(
    "Projetos ativos:".padEnd(maxName),
    report.activeProjects
  );
}
