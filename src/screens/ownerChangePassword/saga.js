import { put, takeLatest, call } from "redux-saga/effects";
import {
  OWNER_CHANGE_PASSWORD_ACTION,
  OWNER_CHANGE_PASSWORD_LOADING,
  OWNER_CHANGE_PASSWORD_SUCCESS,
  OWNER_CHANGE_PASSWORD_ERROR,
} from "./types";
import Api from "./api";

function* ownerChangePasswordSaga(data) {
  yield put({ type: OWNER_CHANGE_PASSWORD_LOADING, payload: true });
  try {
    let res = yield call(Api.ownerChangePasswordApi, data.payload);
    if (res.status === 200) {
      yield put({ type: OWNER_CHANGE_PASSWORD_SUCCESS, payload: res.message });
    } else {
      yield put({ type: OWNER_CHANGE_PASSWORD_ERROR, payload: res.message });
    }
  } catch (error) {
    yield put({ type: OWNER_CHANGE_PASSWORD_ERROR, payload: error.toString() });
    yield put({ type: OWNER_CHANGE_PASSWORD_LOADING, payload: false });
  }
}

function* watchOwnerChangePasswordAsync() {
  yield takeLatest(OWNER_CHANGE_PASSWORD_ACTION, ownerChangePasswordSaga);
}

export default watchOwnerChangePasswordAsync;
