import { combineReducers } from "redux";
import { LOGOUT } from "../screens/drawer/types";

import * as signUpReducer from "../screens/signup/reducer";
import * as userReducer from "../screens/login/reducer";
import * as mapReducer from "../screens/map/reducer";
import * as forgotPasswordReducer from "../screens/forgotpassword/reducer";
import * as licenseUploadReducer from "../screens/driverLicense/reducer";
import * as driverParkingReducer from "../screens/parkingHistory/reducer";
import * as ownerReviewReducer from "../screens/reviewOwner/reducer";
import * as helpReducer from "../screens/help/reducer";
import * as privacyPolicyReducer from "../screens/privacypolicy/reducer";
import * as ownerReducer from "../screens/ownerLogin/reducer";
import * as ownerSignUpReducer from "../screens/OwnerSignup/reducer";
import * as getDriversReducer from "../screens/drivers/reducer";
import * as submitReportReducer from "../screens/reportIssue/reducer";
import * as getWithdrawFundsReducer from "../screens/withdrawFunds/reducer";
import * as bankDetailsReducer from "../screens/addBankDetails/reducer";
import * as dashboardReducer from "../screens/ownerDashboard/reducer";
import * as ownerChangePasswordReducer from "../screens/ownerChangePassword/reducer";

const appReducer = combineReducers(
  Object.assign(
    signUpReducer,
    userReducer,
    mapReducer,
    forgotPasswordReducer,
    licenseUploadReducer,
    driverParkingReducer,
    ownerReviewReducer,
    helpReducer,
    privacyPolicyReducer,
    ownerReducer,
    ownerSignUpReducer,
    getDriversReducer,
    submitReportReducer,
    getWithdrawFundsReducer,
    bankDetailsReducer,
    dashboardReducer,
    ownerChangePasswordReducer
  )
);

const rootReducer = (state, action) => {
  if (action.type === LOGOUT) {
    state = undefined;
  }
  return appReducer(state, action);
};

export default rootReducer;
