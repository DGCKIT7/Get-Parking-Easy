import coreApi from "../../lib/coreApi";

export default {
  getParkingsApi: (data) => {
    let url = `parking/getAllParkings`;
    let result = coreApi.POST(url, data);
    return result;
  },
  getReferralTransactionsApi: (data) => {
    let url = `referral/get`;
    let result = coreApi.POST(url, data);
    return result;
  },
};
