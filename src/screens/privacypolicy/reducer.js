import createReducer from '../../reducers/createReducer';
import {
  GET_PRIVACY_POLICY_ERROR,
  GET_PRIVACY_POLICY_LOADING,
  GET_PRIVACY_POLICY_SUCCESS,
} from './types';

let initialState = {
  error: '',
  loading: false,
  privacyPolicyContent: '',
};

export const privacyPolicyReducer = createReducer(initialState, {
  [GET_PRIVACY_POLICY_LOADING](state, action) {
    return Object.assign({}, state, {
      loading: action.payload,
    });
  },
  [GET_PRIVACY_POLICY_SUCCESS](state, action) {
    return Object.assign({}, state, {
      privacyPolicyContent: action.payload.result.content,
      loading: false,
      error: '',
    });
  },
  [GET_PRIVACY_POLICY_ERROR](state, action) {
    return Object.assign({}, state, {
      error: action.payload,
      loading: false,
      privacyPolicyContent: '',
    });
  },
});
