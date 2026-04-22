import createReducer from "../../reducers/createReducer";
import {
  GET_PARKINGS_ERROR,
  GET_PARKINGS_LOADING,
  GET_PARKINGS_SUCCESS,
  GET_REFERRAL_TRANSACTIONS_LOADING,
  GET_REFERRAL_TRANSACTIONS_ERROR,
  GET_REFERRAL_TRANSACTIONS_SUCCESS,
} from "./types";

let initialState = {
  error: "",
  loading: false,
  parkingList: [],
  referralList: [],
};

export const dashboardReducer = createReducer(initialState, {
  [GET_PARKINGS_LOADING](state, action) {
    return Object.assign({}, state, {
      loading: action.payload,
    });
  },
  [GET_PARKINGS_SUCCESS](state, action) {
    return Object.assign({}, state, {
      parkingList: action.payload,
      loading: false,
      error: "",
    });
  },
  [GET_PARKINGS_ERROR](state, action) {
    return Object.assign({}, state, {
      error: action.payload,
      loading: false,
      parkingList: [],
    });
  },
  [GET_REFERRAL_TRANSACTIONS_LOADING](state, action) {
    return Object.assign({}, state, {
      loading: action.payload,
    });
  },
  [GET_REFERRAL_TRANSACTIONS_SUCCESS](state, action) {
    return Object.assign({}, state, {
      error: "",
      referralList: action.payload,
      loading: false,
    });
  },
  [GET_REFERRAL_TRANSACTIONS_ERROR](state, action) {
    return Object.assign({}, state, {
      // error: action.payload,
      loading: false,
      referralList: [],
    });
  },
});
