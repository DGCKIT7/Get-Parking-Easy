import {
  FORGOT_PASSWORD_ACTION,
  VERIFY_OTP_ACTION,
  CHANGE_PASSWORD_ACTION
} from "./types";

export const forgotPasswordAction = data => ({
  type: FORGOT_PASSWORD_ACTION,
  payload: data
});

export const verifyOTPAction = data => ({
  type: VERIFY_OTP_ACTION,
  payload: data
});

export const changePasswordAction = data => ({
  type: CHANGE_PASSWORD_ACTION,
  payload: data
});
