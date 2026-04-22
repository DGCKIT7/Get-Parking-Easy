import { OWNER_CHANGE_PASSWORD_ACTION } from "./types";

export const ownerChangePasswordAction = (data) => ({
  type: OWNER_CHANGE_PASSWORD_ACTION,
  payload: data,
});
