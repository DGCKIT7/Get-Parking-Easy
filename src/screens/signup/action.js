import { SIGNUP_ACTION, T_AND_C_ACTION } from "./types";
export const signUpAction = data => ({
  type: SIGNUP_ACTION,
  payload: data
});

export const tAndCAction = (data) => ({
  type: T_AND_C_ACTION,
  payload: data

});
