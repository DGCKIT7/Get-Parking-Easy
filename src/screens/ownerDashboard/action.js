import { GET_PARKINGS_ACTION, GET_REFERRAL_TRANSACTIONS_ACTION } from "./types";

export const getParkingsAction = (data) => ({
  type: GET_PARKINGS_ACTION,
  payload: data,
});

export const getReferralTransactionsAction = (data) => ({
  type: GET_REFERRAL_TRANSACTIONS_ACTION,
  payload: data,
});
