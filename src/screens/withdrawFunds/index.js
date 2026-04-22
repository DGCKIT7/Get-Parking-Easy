import React, { useState, useEffect } from "react";
import {
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
  Dimensions,
  Text,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import Toast, { DURATION } from "react-native-easy-toast";

import {
  Label,
  LogoHeader,
  NewButton,
  WithdrawTable,
  Loading,
  Modal,
} from "../../components";
import {
  StyledMainContainer,
  StyledContentContainer,
  StyledLabelContainer,
  StyledButtonsContainer,
  StyledTableContainer,
} from "./style";
import NavigationService from "../../lib/navigationService";
import theme from "../../theme";
import { getWithdrawFundsAction, withdrowAmountAction } from "./action";
import AsyncStorage from "@react-native-community/async-storage";
const { height } = Dimensions.get("window");

const WithdrawFunds = () => {
  let dispatch = useDispatch();

  const [withdrawableAmount, setWithdrawableAmount] = useState("0");

  const [withdrawModalOpen, setWithdrawModalOpen] = useState(false);

  const {
    loading,
    withdrawList,
    withdrawListError,
    withdrawnAmount,
    totalRevenue,
    ownerDetail,
    success,
  } = useSelector((state) => ({
    loading: state.getWithdrawFundsReducer.loading,
    withdrawList: state.getWithdrawFundsReducer.withdrawList,
    withdrawListError: state.getWithdrawFundsReducer.withdrawListError,
    withdrawnAmount: state.getWithdrawFundsReducer.withdrawnAmount,
    totalRevenue: state.getWithdrawFundsReducer.totalRevenue,
    success: state.getWithdrawFundsReducer.success,
    ownerDetail: state.ownerReducer.userDetail,
  }));

  useEffect(() => {
    getData();
  }, []);

  useEffect(() => {
    let amount =
      Number(totalRevenue.toFixed(2)) - Number(withdrawnAmount.toFixed(2));
    // setWithdrawableAmount(amount < 0 ? 0 : amount);
    setWithdrawableAmount(amount.toFixed(2));
  }, [withdrawList]);

  useEffect(() => {
    if (withdrawListError !== "") {
      this.toast.show(withdrawListError.toString(), 2000);
    }
  }, [withdrawListError]);

  useEffect(() => {
    if (success && success !== "") {
      this.toast.show(success.toString(), 2000);
      getData();
    }
  }, [success]);

  const getData = async () => {
    const ownerId = await AsyncStorage.getItem("ownerId");
    if (typeof ownerId === "string" && ownerId !== "") {
      dispatch(getWithdrawFundsAction({ ownerId }));
    }
  };

  const wihdrowAmount = () => {
    // const ownerId = await AsyncStorage.getItem("ownerId");
    // const StripeOwnerId = await AsyncStorage.getItem("StripeOwnerId");

    setWithdrawModalOpen(false);
    let data = {
      ownerId: ownerDetail?._id ? ownerDetail._id : null,
      account_id: ownerDetail?.StripeConnectedAccountId
        ? ownerDetail.StripeConnectedAccountId
        : null,
      amount: Number(withdrawableAmount),
    };

    dispatch(withdrowAmountAction(data));
  };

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
        label="Withdraw Funds"
        onBackPress={() => NavigationService.navigate("OwnerDashboard")}
      />
      <StyledContentContainer>
        <View style={styles.middleView}>
          <StyledLabelContainer>
            <Label
              text={`Your withdrawable amount is $${withdrawableAmount}`}
              color="#1A1A1A"
              fontSize={theme.fontSize.normal}
              fontFamily={theme.fontFamily.regular}
              top="0"
            />
          </StyledLabelContainer>
          <StyledButtonsContainer>
            <NewButton
              buttonText="Withdraw"
              // background="#46AFF4"
              width="35%"
              onPress={() => setWithdrawModalOpen(true)}
              disabled={
                Number(withdrawableAmount) <= 0 ||
                (ownerDetail.stripeResponse &&
                  ownerDetail.stripeResponse.individual.verification.status !==
                    "verified")
              }
            />
            <TouchableOpacity onPress={() => getData()}>
              <Image
                source={require("../../../assets/refresh.png")}
                style={styles.refreshButton}
              />
            </TouchableOpacity>
          </StyledButtonsContainer>
        </View>
        <StyledTableContainer style={styles.tableView}>
          <WithdrawTable withdrawList={withdrawList} loading={loading} />
        </StyledTableContainer>

        <Modal
          setModalOpen={setWithdrawModalOpen}
          modalOpen={withdrawModalOpen}
        >
          <View style={styles.modalView}>
            <View style={styles.modalHeader}>
              <Label
                style={styles.headerText}
                text="Withdraw amount"
                color={theme.colors.textBlackColor}
                fontSize={theme.fontSize.medium}
                fontFamily={theme.fontFamily.regular}
                top="0"
              />
            </View>
            <View style={styles.modalBody}>
              <Label
                text={`Are you sure you want to withdraw $${withdrawableAmount} to your bank account?`}
                color={theme.colors.textBlackColor}
                fontSize={theme.fontSize.normalSmall}
                fontFamily={theme.fontFamily.regular}
                top="0"
                style={{ marginVertical: 10 }}
              />
            </View>
            <View style={styles.modalFooter}>
              <NewButton
                buttonText="Yes"
                width="20%"
                height="40"
                containerStyle={{ marginRight: 5 }}
                onPress={() => wihdrowAmount()}
              />
              <NewButton
                buttonText="No"
                background="#fff"
                color={theme.colors.textBlueColor}
                width="20%"
                height="40"
                onPress={() => setWithdrawModalOpen(false)}
              />
            </View>
          </View>
        </Modal>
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
    height: 130,
  },
  tableView: {
    height: height - 290,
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

export default WithdrawFunds;
