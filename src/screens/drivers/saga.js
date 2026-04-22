import { put, takeLatest, call } from "redux-saga/effects";
import {
  GET_DRIVERS_ACTION,
  GET_DRIVERS_LOADING,
  GET_DRIVERS_SUCCESS,
  GET_DRIVERS_ERROR,
} from "./types";
import Api from "./api";

function* getDrivers() {
  yield put({ type: GET_DRIVERS_LOADING, payload: true });
  try {
    let res = yield call(Api.getDriversApi);
    if (res.status === 200) {
      yield put({ type: GET_DRIVERS_SUCCESS, payload: res.result });
    } else {
      yield put({ type: GET_DRIVERS_ERROR, payload: res.message });
    }
  } catch (error) {
    yield put({ type: GET_DRIVERS_ERROR, payload: error.toString() });
    yield put({ type: GET_DRIVERS_LOADING, payload: false });
  }
}

function* watchGetDriversAsync() {
  yield takeLatest(GET_DRIVERS_ACTION, getDrivers);
}

export default watchGetDriversAsync;
