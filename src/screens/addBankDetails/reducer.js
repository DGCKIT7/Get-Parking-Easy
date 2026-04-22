import createReducer from "../../reducers/createReducer";
import {
  ADD_BANK_DETAILS_ERROR,
  ADD_BANK_DETAILS_LOADING,
  ADD_BANK_DETAILS_SUCCESS,
  CREATE_ONBOARD_LINK_LOADING,
  CLEAR_ERROR,
  CREATE_ONBOARD_LINK_SUCCESS,
  CREATE_ONBOARD_LINK_ERROR,
  GET_CARD_DETAILS_ERROR,
  GET_CARD_DETAILS_SUCCESS,
  GET_CARD_DETAILS_LOADING,
} from "./types";

let initialState = {
  error: "",
  loading: false,
  success: "",
  onBoardingLink: {},
  cardDetails: {},
};

export const bankDetailsReducer = createReducer(initialState, {
  [CREATE_ONBOARD_LINK_LOADING](state, action) {
    return Object.assign({}, state, {
      loading: action.payload,
    });
  },
  [CREATE_ONBOARD_LINK_SUCCESS](state, action) {
    return Object.assign({}, state, {
      loading: false,
      onBoardingLink: action.payload,
      error: "",
    });
  },
  [CREATE_ONBOARD_LINK_ERROR](state, action) {
    return Object.assign({}, state, {
      error: action.payload,
      loading: false,
      onBoardingLink: {},
    });
  },
  [ADD_BANK_DETAILS_LOADING](state, action) {
    return Object.assign({}, state, {
      loading: action.payload,
    });
  },
  [ADD_BANK_DETAILS_SUCCESS](state, action) {
    return Object.assign({}, state, {
      success: action.payload,
      loading: false,
      error: "",
    });
  },
  [ADD_BANK_DETAILS_ERROR](state, action) {
    return Object.assign({}, state, {
      error: action.payload,
      loading: false,
      success: "",
    });
  },
  [GET_CARD_DETAILS_LOADING](state, action) {
    return Object.assign({}, state, {
      loading: action.payload,
    });
  },
  [GET_CARD_DETAILS_SUCCESS](state, action) {
    return Object.assign({}, state, {
      cardDetails: action.payload,
      loading: false,
      error: "",
    });
  },
  [GET_CARD_DETAILS_ERROR](state, action) {
    return Object.assign({}, state, {
      error: action.payload,
      loading: false,
      cardDetails: {},
    });
  },
  [CLEAR_ERROR](state, action) {
    return Object.assign({}, state, {
      error: "",
      success: "",
      onBoardingLink: {},
    });
  },
});
