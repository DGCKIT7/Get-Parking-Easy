import createReducer from "../../reducers/createReducer";
import {
  GET_HELP_ERROR,
  GET_HELP_LOADING,
  GET_HELP_SUCCESS
} from "./types";

let initialState = {
  error: "",
  loading: false,
  helpContent: "",
};

export const helpReducer = createReducer(initialState, {
  [GET_HELP_LOADING](state, action) {
    return Object.assign({}, state, {
      loading: action.payload
    });
  },
  [GET_HELP_SUCCESS](state, action) {
    return Object.assign({}, state, {
        helpContent: action.payload.result.content,
      loading: false,
      error: ""
    });
  },
  [GET_HELP_ERROR](state, action) {
    return Object.assign({}, state, {
      error: action.payload,
      loading: false,
      helpContent:""
    });
  },
 
});
