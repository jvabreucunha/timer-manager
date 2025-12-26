import chalk from "chalk";
import line from "./line.js";

export default function header(title) {
  console.log("");
  console.log(chalk.bold(title));
  line()
}
