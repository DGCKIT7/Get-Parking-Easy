import { put, takeLatest, call } from "redux-saga/effects";
import AsyncStorage from "@react-native-community/async-storage";
import { Constants } from "../../lib/constants";

import {
  OWNERS_LIST_ACTION,
  OWNERS_LIST_LOADING,
  OWNERS_LIST_SUCCESS,
  OWNERS_LIST_ERROR,
  CHECK_IN_ACTION,
  CHECK_IN_LOADING,
  CHECK_IN_SUCCESS,
  CHECK_IN_ERROR,
  CHECK_OUT_ACTION,
  CHECK_OUT_LOADING,
  CHECK_OUT_SUCCESS,
  CHECK_OUT_ERROR,
  LATEST_PARKING_ACTION,
  LATEST_PARKING_LOADING,
  LATEST_PARKING_SUCCESS,
  LATEST_PARKING_ERROR,
  PAYMENT_CLIENT_TOKEN_ACTION,
  PAYMENT_CLIENT_TOKEN_SUCCESS,
  PAYMENT_CLIENT_TOKEN_ERROR,
  PAYMENT_CLIENT_TOKEN_LOADING,
  PAYMENT_ACTION,
  PAYMENT_SUCCESS,
  PAYMENT_ERROR,
  PAYMENT_LOADING,
  LOGGED_IN_USER_ACTION,
  LOGGED_IN_USER_SUCCESS,
  LOGGED_IN_USER_ERROR,
  LOGGED_IN_USER_LOADING,
  PAYMENT_METHOD_ACTION,
  PAYMENT_METHOD_SUCCESS,
  PAYMENT_METHOD_ERROR,
  PAYMENT_METHOD_LOADING,
  ADVANCED_PAYMENT_ACTION,
  ADVANCED_PAYMENT_SUCCESS,
  ADVANCED_PAYMENT_ERROR,
  ADVANCED_PAYMENT_LOADING,
  UPDATE_PARKING_STATUS_ACTION,
  UPDATE_PARKING_STATUS_SUCCESS,
  UPDATE_PARKING_STATUS_ERROR,
  UPDATE_PARKING_STATUS_LOADING,
  GET_SETTING_ACTION,
  GET_SETTING_SUCCESS,
  GET_SETTING_ERROR,
  GET_SETTING_LOADING,
  DELETE_DRIVER_CARD_ACTION,
  DELETE_DRIVER_CARD_ERROR,
  DELETE_DRIVER_CARD_LOADING,
  DELETE_DRIVER_CARD_SUCCESS,
  CLEAR_ERROR,
} from "./types";
import Api from "./api";
import NavigationService from "../../lib/navigationService";
const getDistance = async (startLoc, destinationLoc) => {
  try {
    let resp = await fetch(
      `https://maps.googleapis.com/maps/api/distancematrix/json?units=imperial&origins=${startLoc}&destinations=${destinationLoc}&key=${Constants.GOOGLEAPIKEY}`
    );
    let respJson = await resp.json();
    if (respJson.status !== "OVER_QUERY_LIMIT") {
      return respJson;
    } else {
      return null;
    }
  } catch (error) {
    return null;
  }
};
function* getOwnersInRangeSaga(data) {
  yield put({ type: OWNERS_LIST_LOADING, payload: true });
  try {
    let res = yield call(Api.getOwnersInRange, data.payload);

    if (res.status === 401 || res.message === "Invalid token payload!") {
      AsyncStorage.removeItem("token");
      AsyncStorage.removeItem("userId");
      AsyncStorage.removeItem("access_token");
      NavigationService.reset("Login");
    } else if (res.status === 500 || res.status === 400 || res.status === 404) {
      yield put({ type: OWNERS_LIST_ERROR, payload: res.message });
    } else {
      if (res && res.result && res.result.length) {
        res.result.map(async (each) => {
          const startLoc = `${each["location"][0]},${each["location"][1]}`;
          const endloc = `${data.payload.lat},${data.payload.long}`;
          let distance = await getDistance(startLoc, endloc);
          each.distance = distance;
        });
      }
      yield put({ type: OWNERS_LIST_SUCCESS, payload: res });
    }
  } catch (error) {
    yield put({ type: OWNERS_LIST_ERROR, payload: error.toString() });
    yield put({ type: OWNERS_LIST_LOADING, payload: false });
  }
}

function* checkInSaga(data) {
  yield put({ type: CHECK_IN_LOADING, payload: true });
  try {
    let res = yield call(Api.checkIn, data.payload);
    if (res.status === 401 || res.message === "Invalid token payload!") {
      AsyncStorage.removeItem("token");
      AsyncStorage.removeItem("userId");
      AsyncStorage.removeItem("access_token");
      NavigationService.reset("Login");
    } else if (res.status === 500 || res.status === 400 || res.status === 404) {
      yield put({ type: CHECK_IN_ERROR, payload: res.message });
    } else {
      yield put({ type: CHECK_IN_SUCCESS, payload: res });
    }
  } catch (error) {
    yield put({ type: CHECK_IN_ERROR, payload: error.toString() });
    yield put({ type: CHECK_IN_LOADING, payload: false });
  }
}

function* checkOutSaga(data) {
  yield put({ type: CHECK_OUT_LOADING, payload: true });
  try {
    let res = yield call(Api.checkOut, data.payload);
    if (res.status === 401 || res.message === "Invalid token payload!") {
      AsyncStorage.removeItem("token");
      AsyncStorage.removeItem("userId");
      AsyncStorage.removeItem("access_token");
      NavigationService.reset("Login");
    } else if (res.status === 500 || res.status === 400 || res.status === 404) {
      yield put({ type: CHECK_OUT_ERROR, payload: res.message });
    } else {
      yield put({ type: CHECK_OUT_SUCCESS, payload: true });
    }
  } catch (error) {
    yield put({ type: CHECK_OUT_ERROR, payload: error.toString() });
    yield put({ type: CHECK_OUT_LOADING, payload: false });
  }
}

function* getDriversLatestParkingSaga() {
  yield put({ type: LATEST_PARKING_LOADING, payload: true });
  try {
    let res = yield call(Api.getDriversLatestParking);
    if (res.status === 401 || res.message === "Invalid token payload!") {
      AsyncStorage.removeItem("token");
      AsyncStorage.removeItem("userId");
      AsyncStorage.removeItem("access_token");
      NavigationService.reset("Login");
    } else if (res.status === 500 || res.status === 400 || res.status === 404) {
      yield put({ type: LATEST_PARKING_ERROR, payload: res.message });
    } else {
      yield put({ type: LATEST_PARKING_SUCCESS, payload: res });
    }
  } catch (error) {
    yield put({ type: LATEST_PARKING_ERROR, payload: error.toString() });
    yield put({ type: LATEST_PARKING_LOADING, payload: false });
  }
}

// function* getClientTokenSaga(data) {
//   yield put({ type: PAYMENT_CLIENT_TOKEN_LOADING, payload: true });
//   try {
//     if (!data.payload.StripeCustomerId) {
//       let loginData = yield call(Api.getLoggedInUserDetails);
//       if (loginData && loginData.result && loginData.result) {
//         AsyncStorage.setItem(
//           "StripeCustomerId",
//           loginData.result.StripeCustomerId
//         );
//         data.payload.StripeCustomerId = loginData.result.StripeCustomerId;
//       }
//     }
//     let res = yield call(Api.getClientToken, data.payload);
//     if (res.status === 401 || res.message === "Invalid token payload!") {
//       AsyncStorage.removeItem("token");
//       AsyncStorage.removeItem("userId");
//       AsyncStorage.removeItem("access_token");
//       NavigationService.reset("Login");
//     } else if (res.status === 500 || res.status === 400 || res.status === 404) {
//       yield put({ type: PAYMENT_CLIENT_TOKEN_ERROR, payload: res.message });
//     } else {
//       yield put({ type: PAYMENT_CLIENT_TOKEN_SUCCESS, payload: res });
//     }
//   } catch (error) {
//     yield put({ type: PAYMENT_CLIENT_TOKEN_ERROR, payload: error.toString() });
//     yield put({ type: PAYMENT_CLIENT_TOKEN_LOADING, payload: false });
//   }
// }

function* paymentSaga(data) {
  yield put({ type: PAYMENT_LOADING, payload: true });
  try {
    let res = yield call(Api.pay, data.payload);
    if (res.status === 401 || res.message === "Invalid token payload!") {
      AsyncStorage.removeItem("token");
      AsyncStorage.removeItem("userId");
      AsyncStorage.removeItem("access_token");
      NavigationService.reset("Login");
    } else if (
      res.status === 500 ||
      res.status === 400 ||
      res.status === 404 ||
      res.status === 402 ||
      res.status === 403 ||
      res.status === 409
    ) {
      yield put({ type: PAYMENT_ERROR, payload: res.message });
    } else if (res.status === 200) {
      yield put({ type: PAYMENT_SUCCESS, payload: res });
    } else {
      yield put({ type: PAYMENT_ERROR, payload: res.message });
    }
  } catch (error) {
    yield put({ type: PAYMENT_ERROR, payload: error.toString() });
    yield put({ type: PAYMENT_LOADING, payload: false });
  }
}

function* loggedInUserSaga(data) {
  yield put({ type: LOGGED_IN_USER_LOADING, payload: true });
  try {
    let res = yield call(Api.getLoggedInUserDetails, data.payload);
    if (res.status === 401 || res.message === "Invalid token payload!") {
      AsyncStorage.removeItem("token");
      AsyncStorage.removeItem("userId");
      AsyncStorage.removeItem("access_token");
      NavigationService.reset("Login");
    } else if (res.status === 500 || res.status === 400 || res.status === 404) {
      yield put({ type: LOGGED_IN_USER_ERROR, payload: res.message });
    } else {
      yield put({ type: LOGGED_IN_USER_SUCCESS, payload: res });
    }
  } catch (error) {
    yield put({ type: LOGGED_IN_USER_ERROR, payload: error.toString() });
    yield put({ type: LOGGED_IN_USER_LOADING, payload: false });
  }
}

function* getPaymentMethodSaga(data) {
  yield put({ type: PAYMENT_METHOD_LOADING, payload: true });
  try {
    let res = yield call(Api.getPaymentMethodList, data.payload);
    if (res.status === 401 || res.message === "Invalid token payload!") {
      AsyncStorage.clear();

      NavigationService.reset("Login");
    } else if (res.status === 500 || res.status === 400 || res.status === 404) {
      yield put({ type: PAYMENT_METHOD_ERROR, payload: res.message });
    } else {
      yield put({ type: PAYMENT_METHOD_SUCCESS, payload: res });
    }
  } catch (error) {
    yield put({ type: PAYMENT_METHOD_ERROR, payload: error.toString() });
    yield put({ type: PAYMENT_METHOD_LOADING, payload: false });
  }
}

function* advancedPaymentSaga(data) {
  yield put({ type: ADVANCED_PAYMENT_LOADING, payload: true });
  try {
    let res = yield call(Api.advancedPay, data.payload);

    if (res.status === 401 || res.message === "Invalid token payload!") {
      AsyncStorage.removeItem("token");
      AsyncStorage.removeItem("userId");
      AsyncStorage.removeItem("access_token");
      NavigationService.reset("Login");
    } else if (
      res.status === 500 ||
      res.status === 400 ||
      res.status === 404 ||
      res.status === 402 ||
      res.status === 403 ||
      res.status === 409
    ) {
      yield put({ type: ADVANCED_PAYMENT_ERROR, payload: res.message });
    } else if (res.status === 200 || res.status === 201) {
      yield put({ type: ADVANCED_PAYMENT_SUCCESS, payload: res });
    } else {
      yield put({ type: ADVANCED_PAYMENT_ERROR, payload: res.message });
    }
  } catch (error) {
    yield put({ type: ADVANCED_PAYMENT_ERROR, payload: error.toString() });
    yield put({ type: ADVANCED_PAYMENT_LOADING, payload: false });
  }
}
function* updateParkingStatusSaga(data) {
  yield put({ type: UPDATE_PARKING_STATUS_LOADING, payload: true });
  try {
    let res = yield call(Api.updateParkingStatus, data.payload);
    if (res.status === 401 || res.message === "Invalid token payload!") {
      AsyncStorage.removeItem("token");
      AsyncStorage.removeItem("userId");
      AsyncStorage.removeItem("access_token");
      NavigationService.reset("Login");
    } else if (
      res.status === 500 ||
      res.status === 400 ||
      res.status === 404 ||
      res.status === 402 ||
      res.status === 403 ||
      res.status === 409
    ) {
      yield put({ type: UPDATE_PARKING_STATUS_ERROR, payload: res.message });
    } else if (res.status === 200 || res.status === 201) {
      yield put({ type: UPDATE_PARKING_STATUS_SUCCESS, payload: res });
    } else {
      yield put({ type: UPDATE_PARKING_STATUS_ERROR, payload: res.message });
    }
  } catch (error) {
    yield put({ type: UPDATE_PARKING_STATUS_ERROR, payload: error.toString() });
    yield put({ type: UPDATE_PARKING_STATUS_LOADING, payload: false });
  }
}

function* getSettingsSaga() {
  yield put({ type: GET_SETTING_LOADING, payload: true });
  try {
    let res = yield call(Api.getSettings);
    if (res.status === 401 || res.message === "Invalid token payload!") {
      AsyncStorage.clear();

      NavigationService.reset("Login");
    } else if (res.status === 500 || res.status === 400 || res.status === 404) {
      yield put({ type: GET_SETTING_ERROR, payload: res.message });
    } else {
      yield put({ type: GET_SETTING_SUCCESS, payload: res.result });
    }
  } catch (error) {
    yield put({ type: PAYMENT_METHOD_ERROR, payload: error.toString() });
    yield put({ type: GET_SETTING_LOADING, payload: false });
  }
}

function* deleteDriverCardSaga(data) {
  yield put({ type: DELETE_DRIVER_CARD_LOADING, payload: true });
  try {
    let res = yield call(Api.deleteDriverCard, data.payload);
    console.log(res);
    if (res.status === 401 || res.message === "Invalid token payload!") {
      AsyncStorage.clear();
      NavigationService.reset("Login");
    } else if (res.status === 500 || res.status === 400 || res.status === 404) {
      yield put({ type: DELETE_DRIVER_CARD_ERROR, payload: res.message });
    } else {
      yield put({ type: DELETE_DRIVER_CARD_SUCCESS, payload: res.message });
    }
  } catch (error) {
    yield put({ type: DELETE_DRIVER_CARD_ERROR, payload: error.toString() });
    yield put({ type: DELETE_DRIVER_CARD_LOADING, payload: false });
  }
  yield put({ type: CLEAR_ERROR });
}

function* watchMapAsync() {
  yield takeLatest(OWNERS_LIST_ACTION, getOwnersInRangeSaga);
  yield takeLatest(CHECK_IN_ACTION, checkInSaga);
  yield takeLatest(CHECK_OUT_ACTION, checkOutSaga);
  yield takeLatest(LATEST_PARKING_ACTION, getDriversLatestParkingSaga);
  // yield takeLatest(PAYMENT_CLIENT_TOKEN_ACTION, getClientTokenSaga);
  yield takeLatest(PAYMENT_ACTION, paymentSaga);
  yield takeLatest(LOGGED_IN_USER_ACTION, loggedInUserSaga);
  yield takeLatest(PAYMENT_METHOD_ACTION, getPaymentMethodSaga);
  yield takeLatest(ADVANCED_PAYMENT_ACTION, advancedPaymentSaga);
  yield takeLatest(UPDATE_PARKING_STATUS_ACTION, updateParkingStatusSaga);
  yield takeLatest(GET_SETTING_ACTION, getSettingsSaga);
  yield takeLatest(DELETE_DRIVER_CARD_ACTION, deleteDriverCardSaga);
}

export default watchMapAsync;
