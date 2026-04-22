import coreApi from "../../lib/coreApi";

export default {
  submitReportApi: (data) => {
    let url = `user/reportDriver`;
    let result = coreApi.POST(url, data);
    return result;
  },
};
