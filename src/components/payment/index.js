import React, { Component } from "react";
import { View } from "react-native";
import { MainContainer, RowContainer, InputBox, TextInputView } from "./style";
import { Button } from "../index";
import theme from "../../theme";
import moment from "moment";
import { Constants } from "../../lib/constants.js";

export default class PaymentContainer extends Component {
  render() {
    const {
      onPaymentClick,
      tip,
      onTipChange,
      onAddTip,
      isTipAdded,
      parkingData,
      onPaymentDoneClick,
      settingInfo,
    } = this.props;
    let parkingCharge = 0,
      additionalCharge = 0,
      amount = 0,
      advancedPayment = 0,
      serviceCharge = settingInfo.serviceCharge
        ? settingInfo.serviceCharge
        : Constants.SERVICE_CHARGE,
      lateFees = settingInfo.latePaymentFees
        ? settingInfo.latePaymentFees
        : Constants.LATE_FEE,
      lessThenHourCharge = 0;
    if (parkingData.payments && parkingData.payments.length > 0) {
      parkingData.payments.map((each) => {
        advancedPayment = advancedPayment + each.amount / 100;
      });
    }

    advancedPayment = advancedPayment - serviceCharge;
    parkingCharge = (
      (moment(parkingData.checkout_at).diff(
        moment(parkingData.checkin_at),
        "minutes"
      ) *
        parkingData.hourlyRate) /
      60
    ).toFixed(2);
    if (
      parkingData.payments &&
      parkingData.payments.length > 0 &&
      Number(parkingCharge) > advancedPayment
    ) {
      additionalCharge = Number(parkingCharge) - advancedPayment;
      amount = (Number(amount) + lateFees).toFixed(2);
    }
    let min = (advancedPayment * 60) / parkingData.hourlyRate;
    if (min < 60) {
      let min2 = 60 - min;
      lessThenHourCharge = (min2 * parkingData.hourlyRate) / 60;
      additionalCharge = lessThenHourCharge;
    }
    let total = Number(Number(amount) + Number(additionalCharge)).toFixed(2);
    if (tip && tip > 0) {
      total = (Number(total) + Number(tip)).toFixed(2);
    }

    advancedPayment = advancedPayment + serviceCharge;
    return (
      <MainContainer
        style={{
          shadowColor: "#000",
          shadowOffset: {
            width: 0,
            height: 1,
          },
          shadowOpacity: 0.15,
          shadowRadius: 3.0,
        }}
      >
        <RowContainer>
          <Label
            color={theme.colors.textBlackColor}
            text="Advanced Payment"
            fontSize={theme.fontSize.normalSmall}
            fontFamily={theme.fontFamily.bold}
          />
          <Label
            color={theme.colors.textBlackColor}
            text={
              parkingData &&
              parkingData.payments &&
              parkingData.payments.length > 0
                ? `$${advancedPayment}`
                : `$0`
            }
            fontSize={theme.fontSize.normalSmall}
            fontFamily={theme.fontFamily.bold}
          />
        </RowContainer>
        <RowContainer>
          <Label
            color={theme.colors.textBlackColor}
            text="Additional Time Charge"
            fontSize={theme.fontSize.normalSmall}
            fontFamily={theme.fontFamily.bold}
          />
          <Label
            color={theme.colors.textBlackColor}
            text={`$${additionalCharge.toFixed(2)}`}
            fontSize={theme.fontSize.normalSmall}
            fontFamily={theme.fontFamily.bold}
          />
        </RowContainer>
        <RowContainer>
          <Label
            color={theme.colors.textBlackColor}
            text="Late Fee"
            fontSize={theme.fontSize.normalSmall}
            fontFamily={theme.fontFamily.bold}
          />
          <Label
            color={theme.colors.textBlackColor}
            text={
              amount
                ? `$${
                    settingInfo.latePaymentFees
                      ? settingInfo.latePaymentFees
                      : Constants.LATE_FEE
                  }`
                : `$${(0).toFixed(2)}`
            }
            fontSize={theme.fontSize.normalSmall}
            fontFamily={theme.fontFamily.bold}
          />
        </RowContainer>
        <RowContainer>
          {/* <View
          style={{
            borderBottomColor: theme.colors.addPhotoSection,
            borderBottomWidth: 1,
            marginHorizontal: 10,
            padding: 0,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingBottom: 10,
            // paddingTop: 2,
          }}
        > */}
          <Label
            color={theme.colors.textBlackColor}
            text="Add Tip"
            fontSize={theme.fontSize.normalSmall}
            fontFamily={theme.fontFamily.bold}
          />
          <InputBox>
            <Label
              color={theme.colors.textBlackColor}
              text="$ "
              fontSize={theme.fontSize.normalSmall}
              fontFamily={theme.fontFamily.bold}
              style={{ marginTop: -1 }}
            />
            <TextInputView
              ref="myInput"
              placeholder="00.0"
              value={tip}
              keyboardType={"numeric"}
              onChangeText={(text) => onTipChange(text)}
            />
          </InputBox>
        </RowContainer>
        <View
          style={{
            borderBottomColor: theme.colors.addPhotoSection,
            borderBottomWidth: 1,
            marginHorizontal: 10,
            padding: 0,
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            paddingBottom: 10,
            // paddingTop: 2,
          }}
        />
        <RowContainer>
          <Label
            color={theme.colors.textBlackColor}
            text={`Total Payable Amount`}
            fontSize={theme.fontSize.normalSmall}
            fontFamily={theme.fontFamily.bold}
          />
          <Label
            color={theme.colors.textBlackColor}
            text={`$${total}`}
            fontSize={theme.fontSize.normalSmall}
            fontFamily={theme.fontFamily.bold}
          />
        </RowContainer>
        <RowContainer
          style={{
            alignItems: "center",
            justifyContent: "center",
            marginTop: 10,
          }}
        >
          <Button
            style={{
              shadowColor: "#000",
              shadowOffset: {
                width: 0,
                height: 1,
              },
              shadowOpacity: 0.22,
              shadowRadius: 2.22,
            }}
            text={total > 0 ? `Pay $${total}` : "Done"}
            height={40}
            width={200}
            background={theme.colors.buttonBlueColor}
            color={theme.colors.white}
            fontSize={theme.fontSize.normal}
            clicked={() => {
              this.refs.myInput.blur();
              if (total > 0) {
                onPaymentClick();
              } else {
                onPaymentDoneClick();
              }
            }}
          />
        </RowContainer>
      </MainContainer>
    );
  }
}
