import {
  OWNERS_LIST_ACTION,
  CHECK_IN_ACTION,
  CHECK_OUT_ACTION,
  LATEST_PARKING_ACTION,
  PAYMENT_CLIENT_TOKEN_ACTION,
  PAYMENT_ACTION,
  LOGGED_IN_USER_ACTION,
  PAYMENT_METHOD_ACTION,
  ADVANCED_PAYMENT_ACTION,
  UPDATE_PARKING_STATUS_ACTION,
  GET_SETTING_ACTION,
  DELETE_DRIVER_CARD_ACTION,
} from "./types";

export const getOwnersInRangeAction = (data) => ({
  type: OWNERS_LIST_ACTION,
  payload: data,
});

export const checkInAction = (data) => ({
  type: CHECK_IN_ACTION,
  payload: data,
});

export const checkOutAction = (data) => ({
  type: CHECK_OUT_ACTION,
  payload: data,
});

export const getDriversLatestParkingAction = (data) => ({
  type: LATEST_PARKING_ACTION,
  payload: data,
});

export const getClientTokenAction = (data) => ({
  type: PAYMENT_CLIENT_TOKEN_ACTION,
  payload: data,
});

export const paymentAction = (data) => ({
  type: PAYMENT_ACTION,
  payload: data,
});

export const getLoggedInUserAction = (data) => ({
  type: LOGGED_IN_USER_ACTION,
  payload: data,
});

export const getPaymentMethodAction = (data) => ({
  type: PAYMENT_METHOD_ACTION,
  payload: data,
});

export const advancedPaymentAction = (data) => ({
  type: ADVANCED_PAYMENT_ACTION,
  payload: data,
});

export const deleteDriverCardAction = (data) => ({
  type: DELETE_DRIVER_CARD_ACTION,
  payload: data,
});

export const updateParkingStatusAction = (data) => ({
  type: UPDATE_PARKING_STATUS_ACTION,
  payload: data,
});

export const getSettings = () => ({
  type: GET_SETTING_ACTION,
  payload: {},
});
