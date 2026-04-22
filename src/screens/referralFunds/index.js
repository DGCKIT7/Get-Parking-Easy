import React, { useEffect, useState } from "react";
import { StyleSheet, Dimensions, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import Toast, { DURATION } from "react-native-easy-toast";

import { LogoHeader, Loading, ReferralTable, Label } from "../../components";
import {
  StyledMainContainer,
  StyledContentContainer,
  StyledTableContainer,
  StyledLabelContainer,
} from "./style";
import NavigationService from "../../lib/navigationService";
import theme from "../../theme";
import { getReferralTransactionsAction } from "../ownerDashboard/action";
const { height } = Dimensions.get("window");

const ReferralFunds = () => {
  let dispatch = useDispatch();

  const [totalReferralBonus, setTotalReferralBonus] = useState(0);

  const { loading, error, referralList } = useSelector((state) => ({
    loading: state.dashboardReducer.loading,
    referralList: state.dashboardReducer.referralList,
    error: state.dashboardReducer.error,
  }));

  useEffect(() => {
    dispatch(getReferralTransactionsAction());
  }, []);

  useEffect(() => {
    if (referralList?.length > 0) {
      let sum = 0;
      for (const item of referralList) {
        sum += item.totalBonusAmount;
      }
      console.log(referralList);
      setTotalReferralBonus(sum);
    }
  }, [referralList]);

  useEffect(() => {
    if (error !== "") {
      this.toast.show(error.toString(), 2000);
    }
  }, [error]);

  return (
    <StyledMainContainer>
      <Toast
        ref={(toast) => {
          this.toast = toast;
        }}
        position={"top"}
        style={{ height: "auto" }}
        textStyle={{
          color: theme.colors.white,
          fontFamily: theme.fontFamily.regular,
          fontSize: theme.fontSize.verySmall,
        }}
      />
      <LogoHeader
        label="Referral Transactions"
        onBackPress={() => NavigationService.navigate("OwnerDashboard")}
      />
      <StyledContentContainer>
        {referralList?.length > 0 && (
          <View style={styles.middleView}>
            <StyledLabelContainer>
              <Label
                text={`Your total referral bonus is $${totalReferralBonus.toFixed(
                  2
                )}`}
                color="#1A1A1A"
                fontSize={theme.fontSize.normal}
                fontFamily={theme.fontFamily.regular}
                top="0"
              />
            </StyledLabelContainer>
          </View>
        )}

        <StyledTableContainer style={styles.tableView}>
          <ReferralTable referralList={referralList} loading={loading} />
        </StyledTableContainer>
      </StyledContentContainer>
      <Loading loading={loading} />
    </StyledMainContainer>
  );
};

const styles = StyleSheet.create({
  refreshButton: {
    height: 30,
    width: 30,
  },
  middleView: {
    height: 50,
  },
  tableView: {
    height: height - 205,
    paddingVertical: 20,
  },
  modalView: {
    backgroundColor: theme.colors.white,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 10,
  },
  modalFooter: {
    flexDirection: "row",
    paddingVertical: 10,
    borderTopWidth: 0.5,
    borderTopColor: "rgba(0,0,0,0.2)",
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  modalHeader: {
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 0.5,
    borderBottomColor: "rgba(0,0,0,0.2)",
    width: "100%",
  },
  modalBody: {
    paddingVertical: 10,
    alignItems: "center",
    justifyContent: "center",
  },
});

export default ReferralFunds;
