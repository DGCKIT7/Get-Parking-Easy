import { put, takeLatest, call } from "redux-saga/effects";
import AsyncStorage from "@react-native-community/async-storage";
import {
  REVIEW_OWNER_ACTION,
  REVIEW_OWNER_ERROR,
  REVIEW_OWNER_LOADING,
  REVIEW_OWNER_SUCCESS,
  CLEAR_ERROR
} from "./types";
import Api from "./api";
import NavigationService from "../../lib/navigationService";

function* reviewOwnerSaga(data) {
  yield put({ type: REVIEW_OWNER_LOADING, payload: true });
  try {
    let res = yield call(Api.reviewOwnerApi, data.payload);
    if (
      res.status === 500 ||
      res.status === 400 ||
      res.status === 401 ||
      res.status === 404
    ) {
      yield put({ type: REVIEW_OWNER_ERROR, payload: res.message });
    } else if (res.status === 200) {
      NavigationService.navigate("Map");
      yield put({ type: REVIEW_OWNER_SUCCESS, payload: res });
    } else {
      yield put({ type: REVIEW_OWNER_ERROR, payload: res.message });
    }
  } catch (error) {
    yield put({ type: REVIEW_OWNER_ERROR, payload: error });
    yield put({ type: REVIEW_OWNER_LOADING, payload: false });
  }
  yield put({ type: CLEAR_ERROR });
}

function* watchReviewOwnerAsync() {
  yield takeLatest(REVIEW_OWNER_ACTION, reviewOwnerSaga);
}

export default watchReviewOwnerAsync;
