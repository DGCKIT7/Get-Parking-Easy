import coreApi from "../../lib/coreApi";

export default {
  reviewOwnerApi: data => {
    let url = `parking/addRating`;
    let result = coreApi.POST(url, data);
    return result;
  }
};
