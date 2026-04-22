import createReducer from "../../reducers/createReducer";
import {
  GET_DRIVERS_ERROR,
  GET_DRIVERS_LOADING,
  GET_DRIVERS_SUCCESS,
} from "./types";

let initialState = {
  error: "",
  loading: false,
  drivers: [],
};

export const getDriversReducer = createReducer(initialState, {
  [GET_DRIVERS_LOADING](state, action) {
    return Object.assign({}, state, {
      loading: action.payload,
    });
  },
  [GET_DRIVERS_SUCCESS](state, action) {
    return Object.assign({}, state, {
      drivers: action.payload,
      loading: false,
      error: "",
    });
  },
  [GET_DRIVERS_ERROR](state, action) {
    return Object.assign({}, state, {
      error: action.payload,
      loading: false,
      drivers: "",
    });
  },
});
