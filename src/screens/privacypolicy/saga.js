import { put, takeLatest, call } from 'redux-saga/effects';
import {
 GET_PRIVACY_POLICY_ACTION,
 GET_PRIVACY_POLICY_LOADING,
 GET_PRIVACY_POLICY_SUCCESS,
 GET_PRIVACY_POLICY_ERROR,
  
} from './types';
import Api from './api';

function* getPrivacyPolicy(data) {
  yield put({ type:GET_PRIVACY_POLICY_LOADING, payload: true });
  try {
    let res = yield call(Api.getPrivacyPolicyApi,data.payload);
    if (res.status === 200) {
      yield put({ type:GET_PRIVACY_POLICY_SUCCESS, payload: res });
    } else {
      yield put({ type:GET_PRIVACY_POLICY_ERROR, payload: res.result });
    }
  } catch (error) {
    yield put({ type:GET_PRIVACY_POLICY_ERROR, payload: error.toString() });
    yield put({ type:GET_PRIVACY_POLICY_LOADING, payload: false });
  }
}

function* watchPrivacyPolicyAsync() {
  yield takeLatest(GET_PRIVACY_POLICY_ACTION, getPrivacyPolicy);
}

export default watchPrivacyPolicyAsync;
