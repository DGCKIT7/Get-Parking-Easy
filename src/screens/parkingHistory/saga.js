import { put, takeLatest, call } from "redux-saga/effects";
import AsyncStorage from "@react-native-community/async-storage";
import {
  DRIVER_PARKING_HISTORY_ACTION,
  DRIVER_PARKING_HISTORY_LOADING,
  DRIVER_PARKING_HISTORY_SUCCESS,
  DRIVER_PARKING_HISTORY_ERROR,
  DRIVER_PARKING_HISTORY_MORE_SUCCESS,
  DRIVER_PARKING_HISTORY_LOADING_MORE
} from "./types";
import Api from "./api";
import NavigationService from "../../lib/navigationService";

function* getDriverParkingHistory(data) {
  if (data.payload.newData) {
    yield put({ type: DRIVER_PARKING_HISTORY_LOADING, payload: true });
  } else {
    yield put({ type: DRIVER_PARKING_HISTORY_LOADING_MORE, payload: true });
  }
  try {
    let res = yield call(Api.getDriverParkingHistory, data.payload);
    if (res.status === 401 || res.message === "Invalid token payload!") {
      AsyncStorage.removeItem("token");
      AsyncStorage.removeItem("userId");
      AsyncStorage.removeItem("access_token");
      NavigationService.reset("Login");
    } else if (res.status === 500 || res.status === 400 || res.status === 404) {
      yield put({ type: DRIVER_PARKING_HISTORY_ERROR, payload: res.message });
    } else {
      if (data.payload.newData) {
        yield put({
          type: DRIVER_PARKING_HISTORY_SUCCESS,
          payload: res.result
        });
      } else {
        yield put({
          type: DRIVER_PARKING_HISTORY_MORE_SUCCESS,
          payload: res.result
        });
      }
    }
  } catch (error) {
    yield put({
      type: DRIVER_PARKING_HISTORY_ERROR,
      payload: error.toString()
    });
    yield put({ type: DRIVER_PARKING_HISTORY_LOADING, payload: false });
  }
}

function* watchParkingAsync() {
  yield takeLatest(DRIVER_PARKING_HISTORY_ACTION, getDriverParkingHistory);
}

export default watchParkingAsync;
