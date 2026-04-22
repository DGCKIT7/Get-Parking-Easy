import coreApi from "../../lib/coreApi";

export default {
    getDriverParkingHistory: data => {
    let url = `parking/getDriverParkings/${data.driverId}/${data.pageNo}`;
    let result = coreApi.GET(url);
    return result;
  }
};
