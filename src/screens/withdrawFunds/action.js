import { GET_WITHDRAW_FUNDS_ACTION, WITHDROW_AMOUNT_ACTION } from "./types";

export const getWithdrawFundsAction = (data) => ({
  type: GET_WITHDRAW_FUNDS_ACTION,
  payload: data,
});

export const withdrowAmountAction = (data) => ({
  type: WITHDROW_AMOUNT_ACTION,
  payload: data,
});
