import { Command } from "commander";
import initCommand from './commands/init.js'
import startCommand from './commands/start.js'
import stopCommand from './commands/stop.js'
import reportCommand from "./commands/report.js";

const program = new Command();

program
  .name("time")
  .description("CLI para trackear tempo de projetos freelancer")
  .version("1.0.0");

initCommand(program)
startCommand(program)
stopCommand(program)
reportCommand(program)

program.parse(process.argv)
