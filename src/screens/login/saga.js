import { put, takeLatest, call } from "redux-saga/effects";
import AsyncStorage from "@react-native-community/async-storage";
import {
  LOGIN_ACTION,
  LOGIN_LOADING,
  LOGIN_SUCCESS,
  LOGIN_ERROR,
  SOCIAL_LOGIN_ACTION,
  SOCIAL_LOGIN_LOADING,
  SOCIAL_LOGIN_SUCCESS,
  SOCIAL_LOGIN_ERROR,
  CLEAR_ERROR,
  SET_DRIVER_NAME,
  GET_LOGGED_IN_DRIVER_ACTION,
} from "./types";
import Api from "./api";
import NavigationService from "../../lib/navigationService";

function* loginSaga(data) {
  yield put({ type: LOGIN_LOADING, payload: true });
  try {
    let res = yield call(Api.loginApi, data.payload);
    if (
      res.status === 500 ||
      res.status === 400 ||
      res.status === 401 ||
      res.status === 404
    ) {
      yield put({ type: LOGIN_ERROR, payload: res.result });
    } else {
      AsyncStorage.setItem("access_token", "");
      AsyncStorage.setItem("type", "");
      AsyncStorage.setItem("token", res.result.token);
      AsyncStorage.setItem("userId", res.result.userId);
      yield put({ type: LOGIN_SUCCESS, payload: res });
      let loginData = yield call(Api.getLoggedInUserApi);
      if (loginData && loginData.result && loginData.result.drivingLicense) {
        let userName = loginData.result.fname + " " + loginData.result.lname;
        AsyncStorage.setItem("userName", userName);
        yield put({ type: SET_DRIVER_NAME, payload: userName });
        AsyncStorage.setItem(
          "StripeCustomerId",
          loginData.result.StripeCustomerId
        );
        AsyncStorage.setItem("haveLicense", "true");
        NavigationService.reset("Map");
      } else {
        AsyncStorage.setItem(
          "StripeCustomerId",
          loginData.result.StripeCustomerId
        );
        AsyncStorage.setItem("haveLicense", "false");
        NavigationService.reset("DriverLicense");
      }
    }
  } catch (error) {
    yield put({ type: LOGIN_ERROR, payload: error.toString() });
    yield put({ type: LOGIN_LOADING, payload: false });
  }
  yield put({ type: CLEAR_ERROR });
}

function* getLoggedInDriverSaga() {
  yield put({ type: LOGIN_LOADING, payload: true });
  try {
    let res = yield call(Api.getLoggedInUserApi);
    if (res.status === 200) {
      if (res.result) {
        let userName = res.result.fname + " " + res.result.lname;
        AsyncStorage.setItem("userName", userName);
        yield put({ type: SET_DRIVER_NAME, payload: userName });
      }
    } else {
      yield put({ type: LOGIN_ERROR, payload: res.message });
    }
  } catch (error) {
    yield put({ type: LOGIN_ERROR, payload: error.toString() });
    yield put({ type: LOGIN_LOADING, payload: false });
  }
  yield put({ type: CLEAR_ERROR });
}

function* socialLoginSaga(data) {
  yield put({ type: SOCIAL_LOGIN_LOADING, payload: true });
  try {
    let res;
    AsyncStorage.setItem("type", data.payload.type);
    AsyncStorage.setItem("access_token", data.payload.access_token);
    AsyncStorage.setItem("token", "");

    if (data.payload.type === "google") {
      res = yield call(Api.socialGoogleApi, data.payload);
    } else {
      res = yield call(Api.socialFacebookApi, data.payload);
    }
    if (res.status === 500 || res.status === 400 || res.status === 404) {
      yield put({ type: SOCIAL_LOGIN_ERROR, payload: res.result });
    } else if (res.status === 401) {
      yield put({ type: SOCIAL_LOGIN_ERROR, payload: res.message });
    } else {
      AsyncStorage.setItem("userId", res.result);
      let loginData = yield call(Api.getLoggedInUserApi);
      if (loginData && loginData.result && loginData.result.drivingLicense) {
        AsyncStorage.setItem("haveLicense", "true");
        AsyncStorage.setItem(
          "StripeCustomerId",
          loginData.result.StripeCustomerId
        );
        NavigationService.reset("Map");
      } else {
        AsyncStorage.setItem("haveLicense", "false");
        AsyncStorage.setItem(
          "StripeCustomerId",
          loginData.result.StripeCustomerId
        );
        NavigationService.reset("DriverLicense");
      }
      yield put({ type: SOCIAL_LOGIN_SUCCESS, payload: res });
    }
  } catch (error) {
    yield put({ type: SOCIAL_LOGIN_ERROR, payload: error.toString() });
    yield put({ type: SOCIAL_LOGIN_LOADING, payload: false });
  }
  yield put({ type: CLEAR_ERROR });
}

function* watchLoginAsync() {
  yield takeLatest(LOGIN_ACTION, loginSaga);
  yield takeLatest(SOCIAL_LOGIN_ACTION, socialLoginSaga);
  yield takeLatest(GET_LOGGED_IN_DRIVER_ACTION, getLoggedInDriverSaga);
}

export default watchLoginAsync;
