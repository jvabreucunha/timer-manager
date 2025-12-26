import header from "./header.js";
import formatSeconds from "../../utils/format-seconds.js";
import line from "./line.js";

export function renderWeekSingle(report) {
  header("📊 Relatório Semanal");
  console.log(`Processo: ${report.name}`);
  console.log(
    `Período: ${report.range.from.toLocaleDateString(
      "pt-BR"
    )} → ${report.range.to.toLocaleDateString("pt-BR")}`
  );
  line();

  report.days.forEach((day) => {
    const d = new Date(day.date);
    d.setDate(d.getDate() + 1);

    console.log(
      `${d
        .toLocaleDateString("pt-BR", {
          weekday: "short",
        })
        .replace(".", "")} - ${d.toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
      })} - (${formatSeconds(
        day.intervals.reduce((acc, i) => acc + i.seconds, 0)
      )})`
    );

    if (day.intervals.length === 0) {
      console.log("  — sem atividade —");
      return;
    }

    day.intervals.forEach((i) => {
      console.log(
        `  ${i.start.toLocaleTimeString("pt-BR", {
          hour: "2-digit",
          minute: "2-digit",
        })} → ${i.end.toLocaleTimeString("pt-BR", {
          hour: "2-digit",
          minute: "2-digit",
        })}   ${formatSeconds(i.seconds)}`
      );
    });
    console.log();
  });

  line();
  console.log("Total da semana: ", formatSeconds(report.totalSeconds));
  console.log(
    "Média por dia:   ",
    formatSeconds(Math.floor(report.totalSeconds / report.activeDays))
  );
  console.log(`Dias ativos:       ${report.activeDays} / ${report.totalDays}`);
}

export function renderWeekMulti(report) {
  header("📊 Relatório Semanal");
  console.log(
    `Período: ${report.range.from.toLocaleDateString(
      "pt-BR"
    )} → ${report.range.to.toLocaleDateString("pt-BR")}`
  );
  line();

  Object.entries(report.days).sort(([a], [b]) => new Date(a) - new Date).forEach(([date, entries]) => {
    const d = new Date(date);
    d.setDate(d.getDate() + 1);

    console.log(
      `${d
        .toLocaleDateString("pt-BR", {
          weekday: "short",
        })
        .replace(".", "")} - ${d.toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
      })} - (${formatSeconds(entries.reduce((acc, i) => acc + i.seconds, 0))})`
    );

    if (entries.length === 0) {
      console.log("  — sem atividade —");
      return;
    }

    const maxName = Math.max(...entries.map((e) => e.project.length), 7);

    entries.forEach((e) => {
      console.log(
        "  " + e.project.padEnd(maxName + 2) + formatSeconds(e.seconds)
      );
    });
    console.log();
  });

  line();
  console.log("Total da semana:   ", formatSeconds(report.totalSeconds));
  console.log(
    "Média por dia:     ",
    formatSeconds(Math.floor(report.totalSeconds / report.activeDays))
  );
  console.log(`Dias ativos:        ${report.activeDays} / ${report.totalDays}`);
}
