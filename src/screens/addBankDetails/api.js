import coreApi from "../../lib/coreApi";

export default {
  createOnBoardingLinkApi: () => {
    let url = `user/getStripelink`;
    let result = coreApi.GET(url);
    return result;
  },

  addBankDetailsApi: (data) => {
    let url = "user/addOwnerBankDetails";
    let result = coreApi.POST(url, data);
    return result;
  },

  addCardDetailsApi: (data) => {
    let url = "user/addOwnerCardDetails";
    let result = coreApi.POST(url, data);
    return result;
  },

  getCardDetailsApi: (data) => {
    let url = "user/getOwnerCardDetails";
    let result = coreApi.POST(url, data);
    return result;
  },
};
