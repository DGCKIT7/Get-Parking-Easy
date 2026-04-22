import { put, takeLatest, call } from "redux-saga/effects";
import {
  SUBMIT_REPORT_ACTION,
  SUBMIT_REPORT_LOADING,
  SUBMIT_REPORT_SUCCESS,
  SUBMIT_REPORT_ERROR,
} from "./types";

import Api from "./api";
import NavigationService from "../../lib/navigationService";

function* submitReportSaga(data) {
  yield put({ type: SUBMIT_REPORT_LOADING, payload: true });
  try {
    let res = yield call(Api.submitReportApi, data.payload);
    if (
      res.status === 500 ||
      res.status === 400 ||
      res.status === 401 ||
      res.status === 404
    ) {
      yield put({ type: SUBMIT_REPORT_ERROR, payload: res.result });
    } else {
      yield put({ type: SUBMIT_REPORT_SUCCESS, payload: res.message });
    }
  } catch (error) {
    yield put({ type: SUBMIT_REPORT_ERROR, payload: error.toString() });
    yield put({ type: SUBMIT_REPORT_LOADING, payload: false });
  }
  //   yield put({ type: CLEAR_ERROR });
}

function* watchSubmitReportAsync() {
  yield takeLatest(SUBMIT_REPORT_ACTION, submitReportSaga);
}

export default watchSubmitReportAsync;
