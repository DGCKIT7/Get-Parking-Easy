import { put, takeLatest, call } from "redux-saga/effects";
import AsyncStorage from "@react-native-community/async-storage";
import {
  OWNER_LOGIN_ACTION,
  OWNER_LOGIN_LOADING,
  OWNER_LOGIN_SUCCESS,
  OWNER_LOGIN_ERROR,
  GET_LOGGED_IN_OWNER_ACTION,
  GET_LOGGED_IN_OWNER_LOADING,
  GET_LOGGED_IN_OWNER_SUCCESS,
  GET_LOGGED_IN_OWNER_ERROR,
  GET_OWNER_STRIPE_RESPONSE_ACTION,
  GET_OWNER_STRIPE_RESPONSE_SUCCESS,
  UPDATE_OWNER_STRIPE_RESPONSE_ACTION,
  UPDATE_OWNER_STRIPE_RESPONSE_ERROR,
  UPDATE_OWNER_STRIPE_RESPONSE_SUCCESS,
  UPDATE_OWNER_ACTION,
  UPDATE_OWNER_LOADING,
  UPDATE_OWNER_ERROR,
  UPDATE_OWNER_SUCCESS,
  CLEAR_ERROR,
  SET_OWNER_NAME,
} from "./types";

import Api from "./api";
import NavigationService from "../../lib/navigationService";
import { delay } from "../../lib/helperFunctions";

function* ownerLoginSaga(data) {
  yield put({ type: OWNER_LOGIN_LOADING, payload: true });
  try {
    let res = yield call(Api.ownerLoginApi, data.payload);
    if (
      res.status === 500 ||
      res.status === 400 ||
      res.status === 401 ||
      res.status === 404
    ) {
      yield put({ type: OWNER_LOGIN_ERROR, payload: res.message });
    } else {
      AsyncStorage.setItem("ownerToken", res.result.token);
      AsyncStorage.setItem("ownerId", res.result.userId);
      AsyncStorage.setItem("access_token", "");
      AsyncStorage.setItem("type", "");
      yield call(delay);
      let loginData = yield call(Api.getLoggedInOwnerApi);
      if (loginData && loginData.result) {
        let userName = loginData.result.fname + " " + loginData.result.lname;
        AsyncStorage.setItem("ownerName", userName);
        yield put({ type: SET_OWNER_NAME, payload: userName });
        if (loginData.result.StripeConnectedAccountId) {
          AsyncStorage.setItem(
            "StripeOwnerId",
            loginData.result.StripeConnectedAccountId
          );
        }
        NavigationService.reset("OwnerDashboard");
        yield put({ type: OWNER_LOGIN_SUCCESS, payload: loginData });
      } else {
        if (loginData.message) {
          yield put({ type: OWNER_LOGIN_ERROR, payload: res.message });
        } else {
          yield put({ type: OWNER_LOGIN_LOADING, payload: false });
        }
      }
    }
  } catch (error) {
    yield put({ type: OWNER_LOGIN_ERROR, payload: error.toString() });
    yield put({ type: OWNER_LOGIN_LOADING, payload: false });
  }
  yield put({ type: CLEAR_ERROR });
}

function* getLoggedInOwner() {
  yield put({ type: GET_LOGGED_IN_OWNER_LOADING, payload: true });
  try {
    let res = yield call(Api.getLoggedInOwnerApi);
    if (res.status === 200) {
      if (res.result.drivingLicense) {
        let licenseResult = yield call(Api.getLicenseApi, {
          imageKey: res.result.drivingLicense,
        });
        if (licenseResult.status === 200) {
          res.result.licenseImageSourcePreview = {
            uri: `data:image/png;base64, ${licenseResult.result}`,
          };
        } else {
          yield put({ type: GET_LOGGED_IN_OWNER_ERROR, payload: res.message });
        }
      }
      if (res.result.ownerAddressProof) {
        let addressProofResult = yield call(Api.getLicenseApi, {
          imageKey: res.result.ownerAddressProof,
        });
        if (addressProofResult.status === 200) {
          res.result.addressImageSourcePreview = {
            uri: `data:image/png;base64, ${addressProofResult.result}`,
          };
        } else {
          yield put({ type: GET_LOGGED_IN_OWNER_ERROR, payload: res.message });
        }
      }
      let userName = res.result.fname + " " + res.result.lname;
      AsyncStorage.setItem("ownerName", userName);
      yield put({ type: SET_OWNER_NAME, payload: userName });

      yield put({ type: GET_LOGGED_IN_OWNER_SUCCESS, payload: res });
    } else {
      yield put({ type: GET_LOGGED_IN_OWNER_ERROR, payload: res.message });
    }
  } catch (error) {
    yield put({ type: GET_LOGGED_IN_OWNER_ERROR, payload: error.toString() });
    yield put({ type: GET_LOGGED_IN_OWNER_LOADING, payload: false });
  }
  yield put({ type: CLEAR_ERROR });
}
function* getOwnerStripeResponse() {
  yield put({ type: GET_LOGGED_IN_OWNER_LOADING, payload: true });
  try {
    let res = yield call(Api.getOwnerStripeResponseApi);
    if (res.status === 200) {
      if (res?.result?.individual?.verification?.status === "verified") {
        let updateStripeRes = yield call(Api.updateOwnerStripeResponseApi, {
          data: res.result,
        });
        if (updateStripeRes.status !== 200) {
          yield put({
            type: GET_LOGGED_IN_OWNER_ERROR,
            payload: updateStripeRes.message,
          });
        }
      }
      yield put({
        type: GET_OWNER_STRIPE_RESPONSE_SUCCESS,
        payload: "stripe",
      });
    } else {
      yield put({
        type: GET_LOGGED_IN_OWNER_ERROR,
        payload: res.message,
      });
    }
  } catch (error) {
    yield put({
      type: GET_LOGGED_IN_OWNER_ERROR,
      payload: error.toString(),
    });
    yield put({ type: GET_LOGGED_IN_OWNER_LOADING, payload: false });
  }
  yield put({ type: CLEAR_ERROR });
}

function* updateOwnerStripeResponse(data) {
  yield put({ type: GET_LOGGED_IN_OWNER_LOADING, payload: true });
  try {
    let res = yield call(Api.updateOwnerStripeResponseApi, data.payload);
    if (res.status === 200) {
      yield put({
        type: UPDATE_OWNER_STRIPE_RESPONSE_SUCCESS,
        payload: res,
      });
    } else {
      yield put({
        type: UPDATE_OWNER_STRIPE_RESPONSE_ERROR,
        payload: res.message,
      });
    }
  } catch (error) {
    yield put({
      type: UPDATE_OWNER_STRIPE_RESPONSE_ERROR,
      payload: error.toString(),
    });
    yield put({ type: UPDATE_OWNER_STRIPE_RESPONSE_LOADING, payload: false });
  }
  yield put({ type: CLEAR_ERROR });
}

function* ownerUpdateSaga(data) {
  yield put({ type: UPDATE_OWNER_LOADING, payload: true });
  try {
    let submitData = data.payload.data;
    if (data.payload.files && data.payload.files.length > 0) {
      for (let i = 0; i < data.payload.files.length; i++) {
        if (data.payload.files[i].license) {
          let imageResult = yield call(
            Api.ownerLicenseUploadApi,
            data.payload.files[i].license
          );
          if (imageResult.status === 200) {
            submitData.drivingLicense = imageResult.result;
          } else {
            yield put({
              type: UPDATE_OWNER_ERROR,
              payload: "Error while uploading image",
            });
          }
        }
        if (data.payload.files[i].address) {
          let imageResult = yield call(
            Api.ownerLicenseUploadApi,
            data.payload.files[i].address
          );
          if (imageResult.status === 200) {
            submitData.ownerAddressProof = imageResult.result;
          } else {
            yield put({
              type: UPDATE_OWNER_ERROR,
              payload: "Error while uploading image",
            });
          }
        }
      }
    }

    let res = yield call(Api.ownerUpdateApi, submitData);
    if (res.status === 200) {
      yield put({ type: UPDATE_OWNER_SUCCESS, payload: res.message });
    } else {
      yield put({ type: UPDATE_OWNER_ERROR, payload: res.result });
    }
  } catch (error) {
    yield put({ type: UPDATE_OWNER_ERROR, payload: error.toString() });
    yield put({ type: UPDATE_OWNER_LOADING, payload: false });
  }
  yield put({ type: CLEAR_ERROR });
}

function* watchOwnerLoginAsync() {
  yield takeLatest(OWNER_LOGIN_ACTION, ownerLoginSaga);
  yield takeLatest(GET_LOGGED_IN_OWNER_ACTION, getLoggedInOwner);
  yield takeLatest(GET_OWNER_STRIPE_RESPONSE_ACTION, getOwnerStripeResponse);
  yield takeLatest(
    UPDATE_OWNER_STRIPE_RESPONSE_ACTION,
    updateOwnerStripeResponse
  );
  yield takeLatest(UPDATE_OWNER_ACTION, ownerUpdateSaga);
}

export default watchOwnerLoginAsync;
