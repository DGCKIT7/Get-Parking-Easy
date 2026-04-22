import coreApi from "../../lib/coreApi";

export default {
  getDriversApi: () => {
    let url = `parking/getAllParkings`;
    let result = coreApi.POST(url);
    return result;
  },
};
