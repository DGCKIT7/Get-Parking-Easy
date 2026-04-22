import coreApi from "../../lib/coreApi";

export default {
  loginApi: data => {
    let url = `user/app/login`;
    let result = coreApi.POST(url, data);
    return result;
  },
  socialGoogleApi: data => {
    let url = `user/loginWithGoogle/?access_token=${data.access_token}`;
    let result = coreApi.SOCIALDATAGET(url, data);
    return result;
  },
  socialFacebookApi: data => {
    let url = `user/loginWithFacebook/?access_token=${data.access_token}`;
    let result = coreApi.SOCIALDATAGET(url, data);
    return result;
  },
  getLoggedInUserApi: () => {
    let url = `user/getLoggedInUser`;
    let result = coreApi.GET(url);
    return result;
  }
};
