import coreApi from "../../lib/coreApi";

export default {
  ownerSignupApi: (data) => {
    let url = `user/addOwner`;
    let result = coreApi.POST(url, data);
    return result;
  },
  ownerLicenseUploadApi: (data) => {
    let url = `user/uploadImage`;
    let result = coreApi.POST1(url, data);
    return result;
  },
};
