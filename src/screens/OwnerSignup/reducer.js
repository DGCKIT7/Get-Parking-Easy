import createReducer from "../../reducers/createReducer";
import {
  OWNER_SIGNUP_LOADING,
  OWNER_SIGNUP_SUCCESS,
  OWNER_SIGNUP_ERROR,
  CLEAR_ERROR,
} from "./types";

let initialState = {
  success: "",
  error: "",
  loading: false,
};

export const ownerSignUpReducer = createReducer(initialState, {
  [OWNER_SIGNUP_LOADING](state, action) {
    return Object.assign({}, state, {
      loading: action.payload,
    });
  },
  [OWNER_SIGNUP_SUCCESS](state, action) {
    return Object.assign({}, state, {
      success: action.payload.result,
      loading: false,
      error: "",
    });
  },
  [OWNER_SIGNUP_ERROR](state, action) {
    return Object.assign({}, state, {
      error: action.payload,
      loading: false,
    });
  },
  [CLEAR_ERROR](state) {
    return Object.assign({}, state, {
      error: "",
      success: "",
    });
  },
});
