import {
  OWNER_LOGIN_ACTION,
  GET_LOGGED_IN_OWNER_ACTION,
  GET_OWNER_STRIPE_RESPONSE_ACTION,
  UPDATE_OWNER_STRIPE_RESPONSE_ACTION,
  SET_OWNER_DATA_ACTION,
  UPDATE_OWNER_ACTION,
  GET_LICENSE_ACTION,
} from "./types";

export const ownerLoginAction = (data) => ({
  type: OWNER_LOGIN_ACTION,
  payload: data,
});

export const getLoggedInOwnerAction = () => ({
  type: GET_LOGGED_IN_OWNER_ACTION,
});

export const getOwnerStripeResponseAction = () => ({
  type: GET_OWNER_STRIPE_RESPONSE_ACTION,
});

export const updateOwnerStripeResponseAction = (data) => ({
  type: UPDATE_OWNER_STRIPE_RESPONSE_ACTION,
  payload: data,
});

export const setOwnerDataAction = (data) => ({
  type: SET_OWNER_DATA_ACTION,
  payload: data,
});

export const ownerUpdateAction = (data, files) => ({
  type: UPDATE_OWNER_ACTION,
  payload: { data, files },
});
