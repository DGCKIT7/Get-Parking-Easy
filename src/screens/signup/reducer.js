import createReducer from "../../reducers/createReducer";
import {
  SIGNUP_LOADING,
  SIGNUP_SUCCESS,
  SIGNUP_ERROR,
  CLEAR_ERROR,
  SOCIAL_SIGNUP_LOADING,
  SOCIAL_SIGNUP_SUCCESS,
  SOCIAL_SIGNUP_ERROR,
  T_AND_C_ERROR,
  T_AND_C_LOADING,
  T_AND_C_SUCCESS
} from "./types";

let initialState = {
  success: "",
  error: "",
  loading: false,
  userDetail: {},
  tAndCContent: ""
};

export const signUpReducer = createReducer(initialState, {
  [SIGNUP_LOADING](state, action) {
    return Object.assign({}, state, {
      loading: action.payload
    });
  },
  [SIGNUP_SUCCESS](state, action) {
    return Object.assign({}, state, {
      userDetail: action.payload.result,
      loading: false,
      error: ""
    });
  },
  [SIGNUP_ERROR](state, action) {
    return Object.assign({}, state, {
      error: action.payload,
      loading: false
    });
  },
  [SOCIAL_SIGNUP_LOADING](state, action) {
    return Object.assign({}, state, {
      loading: action.payload
    });
  },
  [SOCIAL_SIGNUP_SUCCESS](state, action) {
    return Object.assign({}, state, {
      userDetail: action.payload.result,
      loading: false,
      error: ""
    });
  },
  [SOCIAL_SIGNUP_ERROR](state, action) {
    return Object.assign({}, state, {
      error: action.payload,
      loading: false
    });
  },
  [T_AND_C_LOADING](state, action) {
    return Object.assign({}, state, {
      loading: action.payload
    });
  },
  [T_AND_C_SUCCESS](state, action) {
    return Object.assign({}, state, {
      tAndCContent: action.payload.result.content,
      loading: false,
      error: ""
    });
  },
  [T_AND_C_ERROR](state, action) {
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
