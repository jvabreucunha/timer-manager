import resolveDateRange from "../../utils/data-range.js";
import { REPORT_BUILDERS } from "./report-types.js";

export default class ReportManager {
  async generate(options) {
    const range = resolveDateRange(options);

    const typeReport = options.project ? "single" : "multi"
    const builder = REPORT_BUILDERS[`${range.flag}-${typeReport}`];

    if (!builder) {
      throw new Error("Relatório não suportado");
    }

    const reportData = await builder.build(options, range);

    if(!reportData) {
      builder.render404()
      return
    }
    
    builder.render(reportData);
  }
}
