import { put, takeLatest, call } from "redux-saga/effects";
import {
  FORGOT_PASSWORD_ACTION,
  FORGOT_PASSWORD_LOADING,
  FORGOT_PASSWORD_SUCCESS,
  FORGOT_PASSWORD_ERROR,
  VERIFY_OTP_ACTION,
  VERIFY_OTP_LOADING,
  VERIFY_OTP_SUCCESS,
  VERIFY_OTP_ERROR,
  CHANGE_PASSWORD_ACTION,
  CHANGE_PASSWORD_LOADING,
  CHANGE_PASSWORD_SUCCESS,
  CHANGE_PASSWORD_ERROR
} from "./types";
import Api from "./api";

function* forgotPasswordSaga(data) {
  yield put({ type: FORGOT_PASSWORD_LOADING, payload: true });
  try {
    let res = yield call(Api.forgotPassword, data.payload);
    if (
      res.status === 500 ||
      res.status === 400 ||
      res.status === 401 ||
      res.status === 404
    ) {
      yield put({ type: FORGOT_PASSWORD_ERROR, payload: res.message });
    } else {
      yield put({ type: FORGOT_PASSWORD_SUCCESS, payload: res });
    }
  } catch (error) {
    yield put({ type: FORGOT_PASSWORD_ERROR, payload: error.toString() });
    yield put({ type: FORGOT_PASSWORD_LOADING, payload: false });
  }
}

function* verifyOTPSaga(data) {
  yield put({ type: VERIFY_OTP_LOADING, payload: true });
  try {
    let res = yield call(Api.verifyOTP, data.payload);

    if (
      res.status === 500 ||
      res.status === 400 ||
      res.status === 401 ||
      res.status === 404
    ) {
      yield put({ type: VERIFY_OTP_ERROR, payload: res.message });
    } else {
      yield put({ type: VERIFY_OTP_SUCCESS, payload: res });
    }
  } catch (error) {
    yield put({ type: VERIFY_OTP_ERROR, payload: error.toString() });
    yield put({ type: VERIFY_OTP_LOADING, payload: false });
  }
}

function* changePasswordSaga(data) {
  yield put({ type: CHANGE_PASSWORD_LOADING, payload: true });
  try {
    let res = yield call(Api.changePassword, data.payload);

    if (
      res.status === 500 ||
      res.status === 400 ||
      res.status === 401 ||
      res.status === 404
    ) {
      yield put({ type: CHANGE_PASSWORD_ERROR, payload: res.message });
    } else {
      yield put({ type: CHANGE_PASSWORD_SUCCESS, payload: res });
    }
  } catch (error) {
    yield put({ type: CHANGE_PASSWORD_ERROR, payload: error.toString() });
    yield put({ type: CHANGE_PASSWORD_LOADING, payload: false });
  }
}

function* watchForgotProcessAsync() {
  yield takeLatest(FORGOT_PASSWORD_ACTION, forgotPasswordSaga);
  yield takeLatest(VERIFY_OTP_ACTION, verifyOTPSaga);
  yield takeLatest(CHANGE_PASSWORD_ACTION, changePasswordSaga);
}

export default watchForgotProcessAsync;
