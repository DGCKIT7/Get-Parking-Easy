import createReducer from "../../reducers/createReducer";
import {
  OWNER_CHANGE_PASSWORD_ERROR,
  OWNER_CHANGE_PASSWORD_LOADING,
  OWNER_CHANGE_PASSWORD_SUCCESS,
  CLEAR_ERROR,
} from "./types";

let initialState = {
  error: "",
  loading: false,
  success: "",
};

export const ownerChangePasswordReducer = createReducer(initialState, {
  [OWNER_CHANGE_PASSWORD_LOADING](state, action) {
    return Object.assign({}, state, {
      loading: action.payload,
    });
  },
  [OWNER_CHANGE_PASSWORD_SUCCESS](state, action) {
    return Object.assign({}, state, {
      success: action.payload,
      loading: false,
      error: "",
    });
  },
  [OWNER_CHANGE_PASSWORD_ERROR](state, action) {
    return Object.assign({}, state, {
      error: action.payload,
      loading: false,
      success: "",
    });
  },
  [CLEAR_ERROR](state) {
    return Object.assign({}, state, {
      error: "",
      success: "",
    });
  },
});
