import createReducer from "../../reducers/createReducer";
import {
  SUBMIT_REPORT_LOADING,
  SUBMIT_REPORT_SUCCESS,
  SUBMIT_REPORT_ERROR,
} from "./types";

let initialState = {
  success: "",
  error: "",
  loading: false,
};

export const submitReportReducer = createReducer(initialState, {
  [SUBMIT_REPORT_LOADING](state, action) {
    return Object.assign({}, state, {
      loading: action.payload,
    });
  },
  [SUBMIT_REPORT_SUCCESS](state, action) {
    return Object.assign({}, state, {
      loading: false,
      success: action.payload,
      error: "",
    });
  },
  [SUBMIT_REPORT_ERROR](state, action) {
    return Object.assign({}, state, {
      error: action.payload,
      loading: false,
    });
  },
});
