import { put, takeLatest, call } from "redux-saga/effects";
import {
  SIGNUP_ACTION,
  SIGNUP_LOADING,
  SIGNUP_SUCCESS,
  SIGNUP_ERROR,
  SOCIAL_SIGNUP_ACTION,
  SOCIAL_SIGNUP_LOADING,
  SOCIAL_SIGNUP_SUCCESS,
  SOCIAL_SIGNUP_ERROR,
  T_AND_C_ACTION,
  T_AND_C_LOADING,
  T_AND_C_SUCCESS,
  T_AND_C_ERROR,
  CLEAR_ERROR,
} from "./types";
import Api from "./api";
import Api2 from "../login/api";
import NavigationService from "../../lib/navigationService";
import AsyncStorage from "@react-native-community/async-storage";

function* signUpSaga(data) {
  yield put({ type: SIGNUP_LOADING, payload: true });
  try {
    let res = yield call(Api.signUpApi, data.payload);
    if (res.status === 201) {
      yield put({ type: SIGNUP_SUCCESS, payload: res });
      AsyncStorage.setItem("token", res.result.token);
      AsyncStorage.setItem("userId", res.result.userId);
      let loginData = yield call(Api2.getLoggedInUserApi);
      if (loginData && loginData.result && loginData.result.drivingLicense) {
        let userName = loginData.result.fname + " " + loginData.result.lname;

        AsyncStorage.setItem("userName", userName);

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
    } else {
      yield put({ type: SIGNUP_ERROR, payload: res.result });
    }
  } catch (error) {
    yield put({ type: SIGNUP_ERROR, payload: error.toString() });
    yield put({ type: SIGNUP_LOADING, payload: false });
  }
  yield put({ type: CLEAR_ERROR });
}

function* socialSignUpSaga(data) {
  yield put({ type: SOCIAL_SIGNUP_LOADING, payload: true });
  try {
    let res = yield call(Api.signUpApi, data.payload);
    if (res.status === 201) {
      // NavigationService.navigate("Login");
      let loginData = yield call(Api2.getLoggedInUserApi);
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
      yield put({ type: SOCIAL_SIGNUP_SUCCESS, payload: res });
    } else {
      yield put({ type: SOCIAL_SIGNUP_ERROR, payload: res.result });
    }
  } catch (error) {
    yield put({ type: SOCIAL_SIGNUP_ERROR, payload: error.toString() });
    yield put({ type: SOCIAL_SIGNUP_LOADING, payload: false });
  }
  yield put({ type: CLEAR_ERROR });
}

function* tAndCSaga(data) {
  yield put({ type: T_AND_C_LOADING, payload: true });
  try {
    let res = yield call(Api.fetchTAndCApi, data.payload);
    if (res.status === 200) {
      yield put({ type: T_AND_C_SUCCESS, payload: res });
    } else {
      yield put({ type: T_AND_C_ERROR, payload: res.result });
    }
  } catch (error) {
    yield put({ type: T_AND_C_ERROR, payload: error.toString() });
    yield put({ type: T_AND_C_LOADING, payload: false });
  }
  yield put({ type: CLEAR_ERROR });
}

function* watchSignUpAsync() {
  yield takeLatest(SIGNUP_ACTION, signUpSaga);
  yield takeLatest(SOCIAL_SIGNUP_ACTION, socialSignUpSaga);
  yield takeLatest(T_AND_C_ACTION, tAndCSaga);
}

export default watchSignUpAsync;
