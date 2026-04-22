import {
  LOGIN_ACTION,
  SOCIAL_LOGIN_ACTION,
  GET_LOGGED_IN_DRIVER_ACTION,
} from "./types";
export const loginAction = (data) => ({
  type: LOGIN_ACTION,
  payload: data,
});

export const socialLogin = (data) => ({
  type: SOCIAL_LOGIN_ACTION,
  payload: data,
});

export const getLoggedInDriverAction = () => ({
  type: GET_LOGGED_IN_DRIVER_ACTION,
});
