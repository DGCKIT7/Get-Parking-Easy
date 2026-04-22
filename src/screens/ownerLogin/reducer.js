import createReducer from "../../reducers/createReducer";
import {
  OWNER_LOGIN_LOADING,
  OWNER_LOGIN_SUCCESS,
  OWNER_LOGIN_ERROR,
  GET_LOGGED_IN_OWNER_SUCCESS,
  GET_LOGGED_IN_OWNER_LOADING,
  GET_LOGGED_IN_OWNER_ERROR,
  GET_OWNER_STRIPE_RESPONSE_SUCCESS,
  SET_OWNER_DATA_ACTION,
  UPDATE_OWNER_ERROR,
  UPDATE_OWNER_LOADING,
  UPDATE_OWNER_SUCCESS,
  CLEAR_ERROR,
  SET_OWNER_NAME,
} from "./types";

let initialState = {
  success: "",
  error: "",
  loading: false,
  userDetail: {},
  stripeSuccess: "",
  ownerName: "",
  userloadedSuccess: false,
};

export const ownerReducer = createReducer(initialState, {
  [OWNER_LOGIN_LOADING](state, action) {
    return Object.assign({}, state, {
      loading: action.payload,
    });
  },
  [OWNER_LOGIN_SUCCESS](state, action) {
    return Object.assign({}, state, {
      userDetail: action.payload.result,
      loading: false,
      error: "",
    });
  },
  [OWNER_LOGIN_ERROR](state, action) {
    return Object.assign({}, state, {
      error: action.payload,
      loading: false,
    });
  },
  [GET_LOGGED_IN_OWNER_SUCCESS](state, action) {
    return Object.assign({}, state, {
      userDetail: action.payload.result,
      loading: false,
      error: "",
      userloadedSuccess: true,
    });
  },
  [GET_LOGGED_IN_OWNER_LOADING](state, action) {
    return Object.assign({}, state, {
      loading: action.payload,
    });
  },
  [GET_LOGGED_IN_OWNER_ERROR](state, action) {
    return Object.assign({}, state, {
      error: action.payload,
      loading: false,
    });
  },

  [SET_OWNER_DATA_ACTION](state, action) {
    return Object.assign({}, state, {
      userDetail: action.payload,
    });
  },

  [UPDATE_OWNER_LOADING](state, action) {
    return Object.assign({}, state, {
      loading: action.payload,
    });
  },
  [UPDATE_OWNER_SUCCESS](state, action) {
    return Object.assign({}, state, {
      loading: false,
      error: "",
      success: action.payload,
    });
  },
  [UPDATE_OWNER_ERROR](state, action) {
    return Object.assign({}, state, {
      error: action.payload,
      loading: false,
    });
  },
  [GET_OWNER_STRIPE_RESPONSE_SUCCESS](state, action) {
    return Object.assign({}, state, {
      loading: false,
      error: "",
      stripeSuccess: action.payload,
    });
  },

  [SET_OWNER_NAME](state, action) {
    return Object.assign({}, state, {
      ownerName: action.payload,
    });
  },

  [CLEAR_ERROR](state) {
    return Object.assign({}, state, {
      error: "",
      success: "",
      stripeSuccess: "",
      userloadedSuccess: false,
      loading: false,
    });
  },
});
