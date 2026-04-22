import createReducer from "../../reducers/createReducer";
import {
  FORGOT_PASSWORD_LOADING,
  FORGOT_PASSWORD_SUCCESS,
  FORGOT_PASSWORD_ERROR,
  VERIFY_OTP_LOADING,
  VERIFY_OTP_SUCCESS,
  VERIFY_OTP_ERROR,
  CHANGE_PASSWORD_LOADING,
  CHANGE_PASSWORD_SUCCESS,
  CHANGE_PASSWORD_ERROR
} from "./types";

let initialState = {
  loading: false,
  forgotPasswordSuccess: null,
  forgotPasswordError: null,
  verifyOTPSuccess: null,
  verifyOTPError: null,
  changePasswordSuccess: null,
  changePasswordError: null
};

export const forgotPasswordReducer = createReducer(initialState, {
  [FORGOT_PASSWORD_LOADING](state, action) {
    return Object.assign({}, state, {
      loading: true,
      forgotPasswordSuccess: null,
      forgotPasswordError: null
    });
  },
  [FORGOT_PASSWORD_SUCCESS](state, action) {
    return Object.assign({}, state, {
      loading: false,
      forgotPasswordSuccess: action.payload,
      forgotPasswordError: null
    });
  },
  [FORGOT_PASSWORD_ERROR](state, action) {
    return Object.assign({}, state, {
      loading: false,
      forgotPasswordSuccess: null,
      forgotPasswordError: action.payload
    });
  },
  [VERIFY_OTP_LOADING](state, action) {
    return Object.assign({}, state, {
      loading: true,
      verifyOTPSuccess: null,
      verifyOTPError: null
    });
  },
  [VERIFY_OTP_SUCCESS](state, action) {
    return Object.assign({}, state, {
      loading: false,
      verifyOTPSuccess: action.payload,
      verifyOTPError: null
    });
  },
  [VERIFY_OTP_ERROR](state, action) {
    return Object.assign({}, state, {
      loading: false,
      verifyOTPSuccess: null,
      verifyOTPError: action.payload
    });
  },
  [CHANGE_PASSWORD_LOADING](state, action) {
    return Object.assign({}, state, {
      loading: true,
      changePasswordSuccess: null,
      changePasswordError: null
    });
  },
  [CHANGE_PASSWORD_SUCCESS](state, action) {
    return Object.assign({}, state, {
      loading: false,
      changePasswordSuccess: action.payload,
      changePasswordError: null
    });
  },
  [CHANGE_PASSWORD_ERROR](state, action) {
    return Object.assign({}, state, {
      loading: false,
      changePasswordSuccess: null,
      changePasswordError: action.payload
    });
  }
});
