import coreApi from "../../lib/coreApi";

export default {
  getPrivacyPolicyApi: (data) => {
    let url = `content/get/${data.contentType}`;
    let result = coreApi.GET(url);
    return result;
  }
};
