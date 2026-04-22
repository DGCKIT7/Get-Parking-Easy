import coreApi from "../../lib/coreApi";

export default {
  getWithdrawFundsApi: (data) => {
    let url = `withdraw/get`;
    let result = coreApi.POST(url, data);
    return result;
  },
  getParkingsApi: () => {
    let url = `parking/getAllParkings`;
    let result = coreApi.POST(url, { from: "home" });
    return result;
  },

  getSettingsApi: () => {
    let url = "settings/";
    let result = coreApi.GET(url);
    return result;
  },

  withdrowAmountApi: (data) => {
    let url = "withdraw/save";
    let result = coreApi.POST(url, data);
    return result;
  },

  getOwnerReferralAmountApi: () => {
    let url = "referral/getOwnerReferralAmount";
    let result = coreApi.GET(url);
    return result;
  },
};
