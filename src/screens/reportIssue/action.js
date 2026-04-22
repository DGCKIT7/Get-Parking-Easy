import { SUBMIT_REPORT_ACTION } from "./types";

export const submitReportAction = (data) => ({
  type: SUBMIT_REPORT_ACTION,
  payload: data,
});
