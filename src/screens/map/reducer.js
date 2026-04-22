import createReducer from "../../reducers/createReducer";
import {
  OWNERS_LIST_LOADING,
  OWNERS_LIST_SUCCESS,
  OWNERS_LIST_ERROR,
  CHECK_IN_LOADING,
  CHECK_IN_SUCCESS,
  CHECK_IN_ERROR,
  CHECK_OUT_LOADING,
  CHECK_OUT_SUCCESS,
  CHECK_OUT_ERROR,
  LATEST_PARKING_LOADING,
  LATEST_PARKING_SUCCESS,
  LATEST_PARKING_ERROR,
  PAYMENT_SUCCESS,
  PAYMENT_ERROR,
  PAYMENT_LOADING,
  PAYMENT_CLIENT_TOKEN_SUCCESS,
  PAYMENT_CLIENT_TOKEN_ERROR,
  PAYMENT_CLIENT_TOKEN_LOADING,
  LOGGED_IN_USER_SUCCESS,
  LOGGED_IN_USER_ERROR,
  LOGGED_IN_USER_LOADING,
  PAYMENT_METHOD_SUCCESS,
  PAYMENT_METHOD_ERROR,
  PAYMENT_METHOD_LOADING,
  ADVANCED_PAYMENT_SUCCESS,
  ADVANCED_PAYMENT_ERROR,
  ADVANCED_PAYMENT_LOADING,
  UPDATE_PARKING_STATUS_SUCCESS,
  UPDATE_PARKING_STATUS_ERROR,
  UPDATE_PARKING_STATUS_LOADING,
  GET_SETTING_SUCCESS,
  GET_SETTING_ERROR,
  GET_SETTING_LOADING,
  DELETE_DRIVER_CARD_SUCCESS,
  DELETE_DRIVER_CARD_ERROR,
  DELETE_DRIVER_CARD_LOADING,
  CLEAR_ERROR,
} from "./types";

let initialState = {
  loading: false,
  error: null,
  ownersListSuccess: null,
  checkInSuccess: null,
  checkOutSuccess: null,
  latestParkingSuccess: null,
  paymentClientTokenSuccess: null,
  paymentSuccess: null,
  loggedInUserDetails: null,
  loggedInUserError: null,
  paymentMethodList: null,
  paymentMethodError: null,
  advancedPaymentSuccess: null,
  advancedPaymentError: null,
  parkingStatusSuccess: null,
  parkingStatusError: null,
  settingInfo: null,
  deleteDriverCardSuccess: null,
  deleteDriverCardError: null,
};

export const mapReducer = createReducer(initialState, {
  [OWNERS_LIST_LOADING](state, action) {
    return Object.assign({}, state, {
      loading: action.payload,
      ownersListSuccess: null,
      error: null,
    });
  },
  [OWNERS_LIST_SUCCESS](state, action) {
    return Object.assign({}, state, {
      ownersListSuccess: action.payload,
      error: null,
      loading: false,
    });
  },
  [OWNERS_LIST_ERROR](state, action) {
    return Object.assign({}, state, {
      ownersListSuccess: null,
      error: action.payload,
      loading: false,
    });
  },
  [CHECK_IN_LOADING](state, action) {
    return Object.assign({}, state, {
      loading: action.payload,
      checkInSuccess: null,
      error: null,
    });
  },
  [CHECK_IN_SUCCESS](state, action) {
    return Object.assign({}, state, {
      checkInSuccess: action.payload,
      error: null,
      loading: false,
    });
  },
  [CHECK_IN_ERROR](state, action) {
    return Object.assign({}, state, {
      checkInSuccess: null,
      error: action.payload,
      loading: false,
    });
  },
  [CHECK_OUT_LOADING](state, action) {
    return Object.assign({}, state, {
      loading: action.payload,
      checkOutSuccess: null,
      error: null,
    });
  },
  [CHECK_OUT_SUCCESS](state, action) {
    return Object.assign({}, state, {
      checkOutSuccess: action.payload,
      error: null,
      loading: false,
    });
  },
  [CHECK_OUT_ERROR](state, action) {
    return Object.assign({}, state, {
      checkOutSuccess: null,
      error: action.payload,
      loading: false,
    });
  },
  [LATEST_PARKING_LOADING](state, action) {
    return Object.assign({}, state, {
      loading: action.payload,
      latestParkingSuccess: null,
      error: null,
    });
  },
  [LATEST_PARKING_SUCCESS](state, action) {
    return Object.assign({}, state, {
      latestParkingSuccess: action.payload,
      error: null,
      loading: false,
    });
  },
  [LATEST_PARKING_ERROR](state, action) {
    return Object.assign({}, state, {
      latestParkingSuccess: null,
      error: action.payload,
      loading: false,
    });
  },
  [PAYMENT_CLIENT_TOKEN_LOADING](state, action) {
    return Object.assign({}, state, {
      loading: action.payload,
      paymentClientTokenSuccess: null,
      error: null,
    });
  },
  [PAYMENT_CLIENT_TOKEN_SUCCESS](state, action) {
    return Object.assign({}, state, {
      loading: false,
      paymentClientTokenSuccess: action.payload,
      error: null,
    });
  },
  [PAYMENT_CLIENT_TOKEN_ERROR](state, action) {
    return Object.assign({}, state, {
      loading: false,
      paymentClientTokenSuccess: null,
      error: action.payload,
    });
  },
  [PAYMENT_LOADING](state, action) {
    return Object.assign({}, state, {
      loading: action.payload,
      paymentSuccess: null,
      error: null,
    });
  },
  [PAYMENT_SUCCESS](state, action) {
    return Object.assign({}, state, {
      loading: false,
      paymentSuccess: action.payload,
      error: null,
    });
  },
  [PAYMENT_ERROR](state, action) {
    return Object.assign({}, state, {
      loading: false,
      paymentSuccess: null,
      error: action.payload,
    });
  },
  [LOGGED_IN_USER_LOADING](state, action) {
    return Object.assign({}, state, {
      loading: action.payload,
      loggedInUserDetails: null,
      loggedInUserError: null,
    });
  },
  [LOGGED_IN_USER_SUCCESS](state, action) {
    return Object.assign({}, state, {
      loading: false,
      loggedInUserDetails: action.payload,
      loggedInUserError: null,
    });
  },
  [LOGGED_IN_USER_ERROR](state, action) {
    return Object.assign({}, state, {
      loading: false,
      loggedInUserDetails: null,
      loggedInUserError: action.payload,
    });
  },
  [PAYMENT_METHOD_LOADING](state, action) {
    return Object.assign({}, state, {
      loading: action.payload,
      paymentMethodList: null,
      paymentMethodError: null,
    });
  },
  [PAYMENT_METHOD_SUCCESS](state, action) {
    return Object.assign({}, state, {
      loading: false,
      paymentMethodList: action.payload,
      paymentMethodError: null,
    });
  },
  [PAYMENT_METHOD_ERROR](state, action) {
    return Object.assign({}, state, {
      loading: false,
      paymentMethodList: null,
      paymentMethodError: action.payload,
    });
  },
  [LOGGED_IN_USER_ERROR](state, action) {
    return Object.assign({}, state, {
      loading: false,
      paymentMethodList: null,
      paymentMethodError: action.payload,
    });
  },
  [ADVANCED_PAYMENT_SUCCESS](state, action) {
    return Object.assign({}, state, {
      loading: false,
      advancedPaymentSuccess: action.payload,
      advancedPaymentError: null,
    });
  },
  [ADVANCED_PAYMENT_ERROR](state, action) {
    return Object.assign({}, state, {
      loading: false,
      advancedPaymentSuccess: null,
      advancedPaymentError: action.payload,
    });
  },
  [ADVANCED_PAYMENT_LOADING](state, action) {
    return Object.assign({}, state, {
      loading: action.payload,
      advancedPaymentSuccess: null,
      advancedPaymentError: null,
    });
  },
  [UPDATE_PARKING_STATUS_SUCCESS](state, action) {
    return Object.assign({}, state, {
      loading: false,
      parkingStatusSuccess: action.payload,
      parkingStatusError: null,
    });
  },
  [UPDATE_PARKING_STATUS_ERROR](state, action) {
    return Object.assign({}, state, {
      loading: false,
      parkingStatusSuccess: null,
      parkingStatusError: action.payload,
    });
  },
  [UPDATE_PARKING_STATUS_LOADING](state, action) {
    return Object.assign({}, state, {
      loading: false,
      parkingStatusSuccess: null,
      parkingStatusError: null,
    });
  },
  [GET_SETTING_SUCCESS](state, action) {
    return Object.assign({}, state, {
      loading: false,
      settingInfo: action.payload,
    });
  },
  [GET_SETTING_ERROR](state, action) {
    return Object.assign({}, state, {
      loading: false,
      settingInfo: null,
    });
  },
  [GET_SETTING_LOADING](state, action) {
    return Object.assign({}, state, {
      loading: false,
      settingInfo: null,
    });
  },
  [DELETE_DRIVER_CARD_SUCCESS](state, action) {
    return Object.assign({}, state, {
      loading: false,
      deleteDriverCardSuccess: action.payload,
    });
  },
  [DELETE_DRIVER_CARD_ERROR](state, action) {
    return Object.assign({}, state, {
      loading: false,
      deleteDriverCardError: action.payload,
    });
  },
  [DELETE_DRIVER_CARD_LOADING](state, action) {
    return Object.assign({}, state, {
      loading: action.payload,
    });
  },
  [CLEAR_ERROR](state) {
    return Object.assign({}, state, {
      loading: false,
      deleteDriverCardError: null,
      deleteDriverCardSuccess: null,
    });
  },
});
