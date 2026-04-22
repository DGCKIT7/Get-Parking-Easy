import coreApi from "../../lib/coreApi";
var moment_tz = require("moment-timezone");

export default {
  getOwnersInRange: (data) => {
    data.timezone = moment_tz.tz.guess().replace("/", "-");

    let url = `user/getOwnersInRange`;
    let result = coreApi.POST(url, data);
    return result;
  },
  checkIn: (data) => {
    let url = `parking/checkIn`;
    let result = coreApi.POST(url, data);
    return result;
  },
  checkOut: (parkingId) => {
    let url = `parking/checkOut/${parkingId}`;
    let result = coreApi.GET(url);
    return result;
  },
  getDriversLatestParking: () => {
    let url = `parking/getDriversLatestParking`;
    let result = coreApi.GET(url);
    return result;
  },
  // getClientToken: data => {
  //   let url = `parking/getClientToken/${data.parkingId}/${data.StripeCustomerId}`;
  //   let result = coreApi.GET(url);
  //   return result;
  // },
  pay: (data) => {
    let url = `parking/pay`;
    let result = coreApi.POST(url, data);
    return result;
  },
  getLoggedInUserDetails: () => {
    let url = `user/getLoggedInUser`;
    let result = coreApi.GET(url);
    return result;
  },
  getPaymentMethodList: (data) => {
    let url = `parking/getAllPaymentMethod/${data.customerId}`;
    let result = coreApi.GET(url);
    return result;
  },
  advancedPay: (data) => {
    let url = `parking/advancedPay`;
    let result = coreApi.POST(url, data);
    return result;
  },
  updateParkingStatus: (data) => {
    let url = `parking/updateParkingStatus/${data.parkingId}`;
    let result = coreApi.POST(url);
    return result;
  },
  deleteDriverCard: (data) => {
    let url = "parking/deleteDriverCard";
    let result = coreApi.POST(url, data);
    return result;
  },
  getSettings: () => {
    let url = `settings/`;
    let result = coreApi.GET(url);
    return result;
  },
};
