import {
  ADD_BANK_DETAILS_ACTION,
  CREATE_ONBOARD_LINK_ACTION,
  ADD_CARD_DETAILS_ACTION,
  GET_CARD_DETAILS_ACTION,
} from "./types";

export const addBankDetailsAction = (data) => ({
  type: ADD_BANK_DETAILS_ACTION,
  payload: data,
});

export const addCardDetailsAction = (data) => ({
  type: ADD_CARD_DETAILS_ACTION,
  payload: data,
});

export const getCardDetailsAction = (data) => ({
  type: GET_CARD_DETAILS_ACTION,
  payload: data,
});

export const createOnBoardingAction = () => ({
  type: CREATE_ONBOARD_LINK_ACTION,
});
