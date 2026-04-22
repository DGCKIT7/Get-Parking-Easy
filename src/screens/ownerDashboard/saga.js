import { put, takeLatest, call } from "redux-saga/effects";
import {
  GET_PARKINGS_ACTION,
  GET_PARKINGS_LOADING,
  GET_PARKINGS_SUCCESS,
  GET_PARKINGS_ERROR,
  GET_REFERRAL_TRANSACTIONS_ACTION,
  GET_REFERRAL_TRANSACTIONS_LOADING,
  GET_REFERRAL_TRANSACTIONS_SUCCESS,
  GET_REFERRAL_TRANSACTIONS_ERROR,
} from "./types";
import Api from "./api";

function* getParkingsSaga(data) {
  yield put({ type: GET_PARKINGS_LOADING, payload: true });
  try {
    let res = yield call(Api.getParkingsApi, data.payload);
    if (res.status === 200) {
      yield put({ type: GET_PARKINGS_SUCCESS, payload: res.result });
    } else {
      yield put({ type: GET_PARKINGS_ERROR, payload: res.message });
    }
  } catch (error) {
    yield put({ type: GET_PARKINGS_ERROR, payload: error.toString() });
    yield put({ type: GET_PARKINGS_LOADING, payload: false });
  }
}

function* getReferralTransactions(data) {
  yield put({ type: GET_REFERRAL_TRANSACTIONS_LOADING, payload: true });
  try {
    let result = yield call(Api.getReferralTransactionsApi, data.payload);
    if (result?.status === 200) {
      yield put({
        type: GET_REFERRAL_TRANSACTIONS_SUCCESS,
        payload: result.result,
      });
    } else {
      yield put({
        type: GET_REFERRAL_TRANSACTIONS_ERROR,
        payload: result.message,
      });
    }
  } catch (error) {
    yield put({
      type: GET_REFERRAL_TRANSACTIONS_ERROR,
      payload: error.toString(),
    });
    yield put({ type: GET_REFERRAL_TRANSACTIONS_LOADING, payload: false });
  }
}

function* watchOwnerDashboardAsync() {
  yield takeLatest(GET_PARKINGS_ACTION, getParkingsSaga);
  yield takeLatest(GET_REFERRAL_TRANSACTIONS_ACTION, getReferralTransactions);
}

export default watchOwnerDashboardAsync;
