import { put, takeLatest, call } from 'redux-saga/effects';
import {
 GET_HELP_ACTION,
 GET_HELP_LOADING,
 GET_HELP_SUCCESS,
 GET_HELP_ERROR,
  
} from './types';
import Api from './api';

function* getHelp(data) {
  yield put({ type:GET_HELP_LOADING, payload: true });
  try {
    let res = yield call(Api.getHelpApi,data.payload);
    if (res.status === 200) {
      yield put({ type:GET_HELP_SUCCESS, payload: res });
    } else {
      yield put({ type:GET_HELP_ERROR, payload: res.result });
    }
  } catch (error) {
    yield put({ type:GET_HELP_ERROR, payload: error.toString() });
    yield put({ type:GET_HELP_LOADING, payload: false });
  }
}

function* watchHelpAsync() {
  yield takeLatest(GET_HELP_ACTION, getHelp);
}

export default watchHelpAsync;
