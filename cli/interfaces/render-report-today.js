import chalk from "chalk";
import header from "./header.js";
import formatSeconds from "../../utils/format-seconds.js";
import fmtTime from "../../utils/format-time.js";
import line from "./line.js";

export function renderTodaySingle(report) {
  const date = new Date().toLocaleDateString("pt-BR");

  header(`📅 Relatório diário — ${date}`);
  console.log(chalk.bold("Projeto:"), report.name);
  console.log();
  console.log(chalk.bold("🕒 Intervalos"));

  if (!report.intervals || report.intervals.length === 0) {
    console.log(chalk.gray("Nenhum intervalo neste dia."));
  } else {
    report.intervals.forEach((it) => {
      const start = fmtTime(it.start);
      const end = fmtTime(it.end);
      const dur = formatSeconds(it.seconds);
      console.log(`${start} ── ${end}   ${dur}`);
    });
  }

  console.log();
  line()
  console.log(chalk.bold("Total do dia:"), formatSeconds(report.totalSeconds));
}

export function renderTodayMulti(list) {
  header(`📅 Relatório diário — ${new Date().toLocaleDateString("pt-BR")}`);

  if (!list || list.length === 0) {
    console.log(chalk.gray("Nenhum projeto / intervalo encontrado..."));
    return;
  }

  const maxNameLength = Math.max(6, ...list.map((r) => r.name.length)) + 3;
  const formatted = list.map((r) => formatSeconds(r.totalSeconds));
  const maxTimeLen = Math.max(...formatted.map((t) => t.length));

  list.forEach((p, i) => {
    console.log(
      p.name.padEnd(maxNameLength),
      formatted[i].padStart(maxTimeLen)
    );
  });

  const total = list.reduce((acc, p) => acc + p.totalSeconds, 0);
  line()
  console.log(chalk.bold("Total:", formatSeconds(total)));
}
