import { put, takeLatest, call } from "redux-saga/effects";
import {
  OWNER_SIGNUP_ACTION,
  OWNER_SIGNUP_LOADING,
  OWNER_SIGNUP_SUCCESS,
  OWNER_SIGNUP_ERROR,
  CLEAR_ERROR,
} from "./types";
import Api from "./api";
import NavigationService from "../../lib/navigationService";
import AsyncStorage from "@react-native-community/async-storage";

function* ownerSignUpSaga(data) {
  yield put({ type: OWNER_SIGNUP_LOADING, payload: true });
  try {
    let uploaded = 0;
    let submitData = data.payload.data;

    for (let i = 0; i < data.payload.files.length; i++) {
      let imageResult = yield call(
        Api.ownerLicenseUploadApi,
        data.payload.files[i]
      );

      if (imageResult.status === 200) {
        uploaded = uploaded + 1;
        if (i === 0) {
          submitData.drivingLicense = imageResult.result;
        } else if (i === 1) {
          submitData.ownerAddressProof = imageResult.result;
        }
      }
    }

    if (uploaded === data.payload.files.length) {
      let res = yield call(Api.ownerSignupApi, submitData);
      if (res.status === 200) {
        yield put({ type: OWNER_SIGNUP_SUCCESS, payload: res.result });
        if (res.result.token) {
          AsyncStorage.setItem("ownerToken", res.result.token);
          AsyncStorage.setItem("ownerId", res.result.ownerId);
          AsyncStorage.setItem("access_token", "");
          AsyncStorage.setItem("type", "");
          AsyncStorage.setItem("accountType", "Owner");
        }
        NavigationService.navigate("OwnerSignupSuccess");
      } else {
        yield put({ type: OWNER_SIGNUP_ERROR, payload: res.result });
      }
    } else {
      yield put({
        type: OWNER_SIGNUP_ERROR,
        payload: "Error while uploading image",
      });
    }
  } catch (error) {
    yield put({ type: OWNER_SIGNUP_ERROR, payload: error.toString() });
    yield put({ type: OWNER_SIGNUP_LOADING, payload: false });
  }
  yield put({ type: CLEAR_ERROR });
}

function* watchOwnerSignUpAsync() {
  yield takeLatest(OWNER_SIGNUP_ACTION, ownerSignUpSaga);
}

export default watchOwnerSignUpAsync;
