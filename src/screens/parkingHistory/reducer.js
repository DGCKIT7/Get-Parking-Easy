import createReducer from "../../reducers/createReducer";
import {
  DRIVER_PARKING_HISTORY_LOADING,
  DRIVER_PARKING_HISTORY_SUCCESS,
  DRIVER_PARKING_HISTORY_ERROR,
  DRIVER_PARKING_HISTORY_MORE_SUCCESS,
  DRIVER_PARKING_HISTORY_LOADING_MORE
} from "./types";

let initialState = {
  loading: false,
  error: null,
  driverParkingList: null,
  moreParking: null,
  loadingMore: false
};

export const driverParkingReducer = createReducer(initialState, {
  [DRIVER_PARKING_HISTORY_LOADING](state, action) {
    return Object.assign({}, state, {
      loading: action.payload,
      driverParkingList: null,
      error: null
    });
  },
  [DRIVER_PARKING_HISTORY_LOADING_MORE](state, action) {
    return Object.assign({}, state, {
      loadingMore: action.payload,
      error: null
    });
  },
  [DRIVER_PARKING_HISTORY_SUCCESS](state, action) {
    return Object.assign({}, state, {
      driverParkingList: action.payload,
      error: null,
      loading: false,
      loadingMore: false
    });
  },
  [DRIVER_PARKING_HISTORY_MORE_SUCCESS](state, action) {
    return Object.assign({}, state, {
      driverParkingList: [
        ...(state.driverParkingList || []),
        ...action.payload
      ],
      error: null,
      loading: false,
      moreParking: action.payload,
      loadingMore: false
    });
  },
  [DRIVER_PARKING_HISTORY_ERROR](state, action) {
    return Object.assign({}, state, {
      driverParkingList: null,
      error: action.payload,
      loading: false,
      loadingMore: false
    });
  }
});
