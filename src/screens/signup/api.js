import coreApi from "../../lib/coreApi";

export default {
  signUpApi: data => {
    let url = `user/register`;
    let result = coreApi.POST(url, data);
    return result;
  },
  fetchTAndCApi: (data) => {
    let url = `content/get/${data.contentType}`;
    let result = coreApi.GET(url);
    return result;
  }
};
