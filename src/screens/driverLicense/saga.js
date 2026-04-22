import { put, takeLatest, call } from "redux-saga/effects";
import {
  LICENSE_UPLOAD_ACTION,
  LICENSE_UPLOAD_LOADING,
  LICENSE_UPLOAD_SUCCESS,
  LICENSE_UPLOAD_ERROR,
  CLEAR_ERROR
} from "./types";
import Api from "./api";
import AsyncStorage from "@react-native-community/async-storage";
import NavigationService from "../../lib/navigationService";

function* licenseUploadSaga(data) {
  yield put({ type: LICENSE_UPLOAD_LOADING, payload: true });
  try {
    let res = yield call(Api.licenseUploadApi, data.payload);
    if (res.status === 200) {
      yield put({ type: LICENSE_UPLOAD_SUCCESS, payload: res });
      yield AsyncStorage.setItem("haveLicense", "true");
      NavigationService.reset("Map");
    } else {
      yield put({ type: LICENSE_UPLOAD_ERROR, payload: res });
    }
  } catch (error) {
    yield put({ type: LICENSE_UPLOAD_ERROR, payload: error });
    yield put({ type: LICENSE_UPLOAD_LOADING, payload: false });
  }
  yield put({ type: CLEAR_ERROR });
}

function* watchLicenseUploadAsync() {
  yield takeLatest(LICENSE_UPLOAD_ACTION, licenseUploadSaga);
}

export default watchLicenseUploadAsync;
