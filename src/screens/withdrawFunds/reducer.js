import createReducer from "../../reducers/createReducer";
import {
  GET_WITHDRAW_FUNDS_ERROR,
  GET_WITHDRAW_FUNDS_LOADING,
  GET_WITHDRAW_FUNDS_SUCCESS,
  WITHDROW_AMOUNT_ERROR,
  WITHDROW_AMOUNT_LOADING,
  WITHDROW_AMOUNT_SUCCESS,
  CLEAR_ERROR,
} from "./types";

let initialState = {
  loading: false,
  parkingList: [],
  withdrawList: [],
  withdrawListError: "",
  totalRevenue: 0,
  withdrawnAmount: 0,
  success: "",
};

export const getWithdrawFundsReducer = createReducer(initialState, {
  [GET_WITHDRAW_FUNDS_LOADING](state, action) {
    return Object.assign({}, state, {
      loading: action.payload,
    });
  },
  [GET_WITHDRAW_FUNDS_SUCCESS](state, action) {
    return Object.assign({}, state, {
      withdrawListError: "",
      withdrawList: action.payload.withdrawList,
      withdrawnAmount: action.payload.withdrawnAmount,
      totalRevenue: action.payload.totalRevenue,
      loading: false,
    });
  },
  [GET_WITHDRAW_FUNDS_ERROR](state, action) {
    return Object.assign({}, state, {
      withdrawListError: action.payload,
      loading: false,
      withdrawList: [],
    });
  },

  [WITHDROW_AMOUNT_LOADING](state, action) {
    return Object.assign({}, state, {
      loading: action.payload,
    });
  },
  [WITHDROW_AMOUNT_SUCCESS](state, action) {
    return Object.assign({}, state, {
      loading: false,
      success: action.payload,
    });
  },
  [WITHDROW_AMOUNT_ERROR](state, action) {
    return Object.assign({}, state, {
      loading: false,
      withdrawListError: action.payload,
    });
  },
  [CLEAR_ERROR](state, action) {
    return Object.assign({}, state, {
      loading: false,
      withdrawListError: "",
      success: "",
    });
  },
});
