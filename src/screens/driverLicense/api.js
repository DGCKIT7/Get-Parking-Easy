import coreApi from "../../lib/coreApi";

export default {
  licenseUploadApi: data => {
    let url = `user/upload`;
    let result = coreApi.POST1(url, data);
    return result;
  }
};
