import { buildDefaultSingle, buildDefaultMulti } from "./builders/build-default.js";
import { buildTodaySingle, buildTodayMulti } from "./builders/build-today.js";
import { buildWeekSingle, buildWeekMulti } from "./builders/build-week.js";
import { buildMonthSingle, buildMonthMulti } from "./builders/build-month.js";
import { buildYearSingle, buildYearMulti } from "./builders/build-year.js";

import { renderSingleDefaultReport, renderMultiDefaultReport } from "../../cli/interfaces/render-report-default.js";
import { renderTodaySingle, renderTodayMulti } from "../../cli/interfaces/render-report-today.js";
import { renderWeekSingle, renderWeekMulti } from "../../cli/interfaces/render-report-week.js";
import { renderMonthSingle, renderMonthMulti } from "../../cli/interfaces/render-report-month.js";
import { renderYearSingle, renderYearMulti } from "../../cli/interfaces/render-report-year.js";
import render404 from "../../cli/interfaces/render404.js";

export const REPORT_BUILDERS = {
  "default-single": {
    build: buildDefaultSingle,
    render: renderSingleDefaultReport,
    render404,
  },
  "default-multi": {
    build: buildDefaultMulti,
    render: renderMultiDefaultReport,
    render404,
  },
  "today-single": {
    build: buildTodaySingle,
    render: renderTodaySingle,
    render404,
  },
  "today-multi": {
    build: buildTodayMulti,
    render: renderTodayMulti,
    render404,
  },
  "week-single": {
    build: buildWeekSingle,
    render: renderWeekSingle,
    render404,
  },
  "week-multi": {
    build: buildWeekMulti,
    render: renderWeekMulti,
    render404,
  },
  "month-single": {
    build: buildMonthSingle,
    render: renderMonthSingle,
    render404,
  },
  "month-multi": {
    build: buildMonthMulti,
    render: renderMonthMulti,
    render404,
  },
  "year-single": {
    build: buildYearSingle,
    render: renderYearSingle,
    render404,
  },
  "year-multi": {
    build: buildYearMulti,
    render: renderYearMulti,
    render404,
  },
};
