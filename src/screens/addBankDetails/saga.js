import { put, takeLatest, call } from "redux-saga/effects";
import {
  ADD_BANK_DETAILS_ACTION,
  ADD_BANK_DETAILS_LOADING,
  ADD_BANK_DETAILS_SUCCESS,
  ADD_BANK_DETAILS_ERROR,
  CLEAR_ERROR,
  CREATE_ONBOARD_LINK_ACTION,
  CREATE_ONBOARD_LINK_ERROR,
  CREATE_ONBOARD_LINK_SUCCESS,
  CREATE_ONBOARD_LINK_LOADING,
  ADD_CARD_DETAILS_ACTION,
  GET_CARD_DETAILS_ACTION,
  GET_CARD_DETAILS_ERROR,
  GET_CARD_DETAILS_LOADING,
  GET_CARD_DETAILS_SUCCESS,
} from "./types";

import Api from "./api";

function* addBankDetails(data) {
  yield put({ type: ADD_BANK_DETAILS_LOADING, payload: true });
  try {
    let res = yield call(Api.addBankDetailsApi, data.payload);
    if (res.status === 200) {
      yield put({
        type: ADD_BANK_DETAILS_SUCCESS,
        payload: "Details added successfully",
      });
    } else {
      yield put({ type: ADD_BANK_DETAILS_ERROR, payload: res.message });
    }
  } catch (error) {
    yield put({ type: ADD_BANK_DETAILS_ERROR, payload: error.toString() });
    yield put({ type: ADD_BANK_DETAILS_LOADING, payload: false });
  }
  yield put({ type: CLEAR_ERROR });
}

function* addCardDetails(data) {
  yield put({ type: ADD_BANK_DETAILS_LOADING, payload: true });
  try {
    let res = yield call(Api.addCardDetailsApi, data.payload);
    if (res.status === 200) {
      yield put({
        type: ADD_BANK_DETAILS_SUCCESS,
        payload: "Details added successfully",
      });
    } else {
      yield put({ type: ADD_BANK_DETAILS_ERROR, payload: res.message });
    }
  } catch (error) {
    yield put({ type: ADD_BANK_DETAILS_ERROR, payload: error.toString() });
    yield put({ type: ADD_BANK_DETAILS_LOADING, payload: false });
  }
  yield put({ type: CLEAR_ERROR });
}

function* getCardDetails(data) {
  yield put({ type: GET_CARD_DETAILS_LOADING, payload: true });
  try {
    let res = yield call(Api.getCardDetailsApi, data.payload);
    if (res.status === 200) {
      yield put({
        type: GET_CARD_DETAILS_SUCCESS,
        payload: res.result,
      });
    } else {
      yield put({ type: GET_CARD_DETAILS_ERROR, payload: res.message });
    }
  } catch (error) {
    yield put({ type: GET_CARD_DETAILS_ERROR, payload: error.toString() });
    yield put({ type: GET_CARD_DETAILS_LOADING, payload: false });
  }
  yield put({ type: CLEAR_ERROR });
}

function* createOnBoardingLink() {
  yield put({ type: CREATE_ONBOARD_LINK_LOADING, payload: true });
  try {
    let res = yield call(Api.createOnBoardingLinkApi);
    if (res.status === 200) {
      yield put({
        type: CREATE_ONBOARD_LINK_SUCCESS,
        payload: res,
      });
    } else {
      yield put({ type: CREATE_ONBOARD_LINK_ERROR, payload: res.message });
    }
  } catch (error) {
    yield put({ type: CREATE_ONBOARD_LINK_ERROR, payload: error.toString() });
    yield put({ type: CREATE_ONBOARD_LINK_LOADING, payload: false });
  }
  yield put({ type: CLEAR_ERROR });
}

function* watchAddBankDetailsAsync() {
  yield takeLatest(ADD_BANK_DETAILS_ACTION, addBankDetails);
  yield takeLatest(CREATE_ONBOARD_LINK_ACTION, createOnBoardingLink);
  yield takeLatest(ADD_CARD_DETAILS_ACTION, addCardDetails);
  yield takeLatest(GET_CARD_DETAILS_ACTION, getCardDetails);
}

export default watchAddBankDetailsAsync;
