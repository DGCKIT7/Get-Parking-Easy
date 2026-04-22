import createReducer from "../../reducers/createReducer";
import {
  REVIEW_OWNER_LOADING,
  REVIEW_OWNER_SUCCESS,
  REVIEW_OWNER_ERROR,
  CLEAR_ERROR
} from "./types";

let initialState = {
  error: "",
  loading: false
};

export const ownerReviewReducer = createReducer(initialState, {
  [REVIEW_OWNER_LOADING](state, action) {
    return Object.assign({}, state, {
      loading: action.payload
    });
  },
  [REVIEW_OWNER_SUCCESS](state, action) {
    return Object.assign({}, state, {
      loading: false,
      error: ""
    });
  },
  [REVIEW_OWNER_ERROR](state, action) {
    return Object.assign({}, state, {
      error: action.payload,
      loading: false
    });
  },
  [CLEAR_ERROR](state) {
    return Object.assign({}, state, {
      error: ""
    });
  }
});
