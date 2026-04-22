import createReducer from "../../reducers/createReducer";
import {
  LICENSE_UPLOAD_ERROR,
  LICENSE_UPLOAD_LOADING,
  LICENSE_UPLOAD_SUCCESS,
  CLEAR_ERROR
} from "./types";

let initialState = {
  error: "",
  loading: false,
  license: ""
};

export const licenseUploadReducer = createReducer(initialState, {
  [LICENSE_UPLOAD_LOADING](state, action) {
    return Object.assign({}, state, {
      loading: action.payload
    });
  },
  [LICENSE_UPLOAD_SUCCESS](state, action) {
    return Object.assign({}, state, {
      license: action.payload.result,
      loading: false
    });
  },
  [LICENSE_UPLOAD_ERROR](state, action) {
    return Object.assign({}, state, {
      error: action.payload,
      loading: false
    });
  },
  [CLEAR_ERROR](state) {
    return Object.assign({}, state, {
      error: ""
    });
  }
});
