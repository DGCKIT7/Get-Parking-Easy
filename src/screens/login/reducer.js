import createReducer from "../../reducers/createReducer";
import {
  LOGIN_LOADING,
  LOGIN_SUCCESS,
  LOGIN_ERROR,
  SOCIAL_LOGIN_LOADING,
  SOCIAL_LOGIN_SUCCESS,
  SOCIAL_LOGIN_ERROR,
  SET_DRIVER_NAME,
  CLEAR_ERROR,
} from "./types";

let initialState = {
  success: "",
  error: "",
  loading: false,
  userDetail: {},
  driverName: "",
};

export const userReducer = createReducer(initialState, {
  [LOGIN_LOADING](state, action) {
    return Object.assign({}, state, {
      loading: action.payload,
    });
  },
  [LOGIN_SUCCESS](state, action) {
    return Object.assign({}, state, {
      userDetail: action.payload.result,
      loading: false,
      error: "",
    });
  },
  [LOGIN_ERROR](state, action) {
    return Object.assign({}, state, {
      error: action.payload,
      loading: false,
    });
  },
  [SOCIAL_LOGIN_LOADING](state, action) {
    return Object.assign({}, state, {
      loading: action.payload,
    });
  },
  [SOCIAL_LOGIN_SUCCESS](state, action) {
    return Object.assign({}, state, {
      userDetail: action.payload.result,
      loading: false,
      error: "",
    });
  },
  [SOCIAL_LOGIN_ERROR](state, action) {
    return Object.assign({}, state, {
      error: action.payload,
      loading: false,
    });
  },
  [SET_DRIVER_NAME](state, action) {
    return Object.assign({}, state, {
      driverName: action.payload,
      loading: false,
    });
  },
  [CLEAR_ERROR](state) {
    return Object.assign({}, state, {
      error: "",
    });
  },
});
