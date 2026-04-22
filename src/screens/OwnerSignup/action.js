import { OWNER_SIGNUP_ACTION } from "./types";

export const ownerSignUpAction = (data, files) => ({
  type: OWNER_SIGNUP_ACTION,
  payload: { data, files },
});
