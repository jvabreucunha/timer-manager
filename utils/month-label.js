const MONTHS = [
  "Janeiro", "Fevereiro", "Março", "Abril",
  "Maio", "Junho", "Julho", "Agosto",
  "Setembro", "Outubro", "Novembro", "Dezembro"
];

export default function monthLabel(date) {
  const d = new Date(date);
  return `${MONTHS[d.getMonth()]} / ${d.getFullYear()}`;
}
