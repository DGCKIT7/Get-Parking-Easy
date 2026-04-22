import coreApi from "../../lib/coreApi";

export default {
  ownerChangePasswordApi: (data) => {
    let url = "user/owner/changePassword";
    let result = coreApi.POST(url, data);
    return result;
  },
};
