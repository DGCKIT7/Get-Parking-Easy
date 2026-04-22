import coreApi from "../../lib/coreApi";

export default {
  ownerLoginApi: (data) => {
    let url = `user/login`;
    let result = coreApi.POST(url, data);
    return result;
  },
  getLoggedInOwnerApi: () => {
    let url = `user/getLoggedInUser`;
    let result = coreApi.GET(url);
    return result;
  },
  getOwnerStripeResponseApi: () => {
    let url = `user/getOwnerStripeResponse`;
    let result = coreApi.GET(url);
    return result;
  },
  updateOwnerStripeResponseApi: (data) => {
    let url = `user/updateOwnerStripeResponse`;
    let result = coreApi.PUT(url, data);
    return result;
  },

  ownerUpdateApi: (data) => {
    let url = `user/updateUser`;
    let result = coreApi.PUT(url, data);
    return result;
  },
  ownerLicenseUploadApi: (data) => {
    let url = `user/uploadImage`;
    let result = coreApi.POST1(url, data);
    return result;
  },

  getLicenseApi: (data) => {
    let url = "user/getLicense";
    let result = coreApi.POST(url, data);
    return result;
  },
};
