import { put, takeLatest, call } from "redux-saga/effects";
import {
  GET_WITHDRAW_FUNDS_ACTION,
  GET_WITHDRAW_FUNDS_LOADING,
  GET_WITHDRAW_FUNDS_SUCCESS,
  GET_WITHDRAW_FUNDS_ERROR,
  WITHDROW_AMOUNT_ACTION,
  WITHDROW_AMOUNT_SUCCESS,
  WITHDROW_AMOUNT_ERROR,
  CLEAR_ERROR,
} from "./types";
import Api from "./api";

function* getWithdrawFunds(data) {
  yield put({ type: GET_WITHDRAW_FUNDS_LOADING, payload: true });
  try {
    let withdrawListResult = yield call(Api.getWithdrawFundsApi, data.payload);
    if (withdrawListResult?.status === 200) {
      let parkingList = [];
      let parkingListResult = yield call(Api.getParkingsApi);
      let referralResult = yield call(Api.getOwnerReferralAmountApi);

      if (parkingListResult.status === 200) {
        let totalRevenue = 0;
        let withdrawnAmount = 0;
        let referralTotalAmount = 0;

        if (parkingListResult.result) {
          parkingList = parkingListResult.result.filter(
            (each) => each.status === "CheckOut"
          );
        }

        if (parkingList && parkingList.length > 0) {
          parkingList.map((each) => {
            totalRevenue += each.amountAfterDeduction;
          });
        }

        if (withdrawListResult.result.length > 0) {
          let tempTotal = 0;
          withdrawListResult.result.map((each) => {
            if (each.stripeResponse.status !== "failed") {
              tempTotal += each.receivableAmount;
            }
          });

          withdrawnAmount += tempTotal;
        }

        if (referralResult?.status === 200 && referralResult?.result) {
          let { withDrawnTotal, remainingWithdrawTotal } =
            referralResult.result;
          referralTotalAmount += withDrawnTotal ? withDrawnTotal : 0;
          referralTotalAmount += remainingWithdrawTotal
            ? remainingWithdrawTotal
            : 0;
          totalRevenue += referralTotalAmount;
        }

        yield put({
          type: GET_WITHDRAW_FUNDS_SUCCESS,
          payload: {
            withdrawList: withdrawListResult.result,
            totalRevenue,
            withdrawnAmount,
          },
        });
      } else {
        yield put({
          type: GET_WITHDRAW_FUNDS_ERROR,
          payload: withdrawListResult.message,
        });
      }
    } else {
      yield put({
        type: GET_WITHDRAW_FUNDS_ERROR,
        payload: withdrawListResult.message,
      });
    }
  } catch (error) {
    yield put({ type: GET_WITHDRAW_FUNDS_ERROR, payload: error.toString() });
    yield put({ type: GET_WITHDRAW_FUNDS_LOADING, payload: false });
  }
  yield put({ type: CLEAR_ERROR });
}

function* withdrowAmount(data) {
  yield put({ type: GET_WITHDRAW_FUNDS_LOADING, payload: true });
  try {
    let withdrawAmountResult = yield call(Api.withdrowAmountApi, data.payload);
    if (withdrawAmountResult.status === 200) {
      yield put({
        type: WITHDROW_AMOUNT_SUCCESS,
        payload: withdrawAmountResult.message,
      });
    } else {
      yield put({
        type: WITHDROW_AMOUNT_ERROR,
        payload: withdrawAmountResult.message,
      });
    }
  } catch (error) {
    yield put({ type: WITHDROW_AMOUNT_ERROR, payload: error.toString() });
    yield put({ type: GET_WITHDRAW_FUNDS_LOADING, payload: false });
  }
  yield put({ type: CLEAR_ERROR });
}

function* watchGetWithdrawFundsAsync() {
  yield takeLatest(GET_WITHDRAW_FUNDS_ACTION, getWithdrawFunds);
  yield takeLatest(WITHDROW_AMOUNT_ACTION, withdrowAmount);
}

export default watchGetWithdrawFundsAsync;
