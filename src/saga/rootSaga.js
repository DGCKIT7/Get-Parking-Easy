import { fork } from "redux-saga/effects";
import watchSignUpAsync from "../screens/signup/saga";
import watchLoginAsync from "../screens/login/saga";
import watchMapAsync from "../screens/map/saga";
import watchForgotProcessAsync from "../screens/forgotpassword/saga";
import watchLicenseUploadAsync from "../screens/driverLicense/saga";
import watchParkingAsync from "../screens/parkingHistory/saga";
import watchReviewOwnerAsync from "../screens/reviewOwner/saga";
import watchHelpAsync from "../screens/help/saga";
import watchPrivacyPolicyAsync from "../screens/privacypolicy/saga";
import watchOwnerLoginAsync from "../screens/ownerLogin/saga";
import watchOwnerSignUpAsync from "../screens/OwnerSignup/saga";
import watchGetDriversAsync from "../screens/drivers/saga";
import watchSubmitReportAsync from "../screens/reportIssue/saga";
import watchGetWithdrawFundsAsync from "../screens/withdrawFunds/saga";
import watchAddBankDetailsAsync from "../screens/addBankDetails/saga";
import watchOwnerDashboardAsync from "../screens/ownerDashboard/saga";
import watchOwnerChangePasswordAsync from "../screens/ownerChangePassword/saga";

export function* rootSaga() {
  yield fork(watchSignUpAsync);
  yield fork(watchLoginAsync);
  yield fork(watchMapAsync);
  yield fork(watchForgotProcessAsync);
  yield fork(watchLicenseUploadAsync);
  yield fork(watchParkingAsync);
  yield fork(watchReviewOwnerAsync);
  yield fork(watchHelpAsync);
  yield fork(watchPrivacyPolicyAsync);
  yield fork(watchOwnerLoginAsync);
  yield fork(watchOwnerSignUpAsync);
  yield fork(watchGetDriversAsync);
  yield fork(watchSubmitReportAsync);
  yield fork(watchGetWithdrawFundsAsync);
  yield fork(watchAddBankDetailsAsync);
  yield fork(watchOwnerDashboardAsync);
  yield fork(watchOwnerChangePasswordAsync);
}
