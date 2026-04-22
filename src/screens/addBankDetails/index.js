import React, { useEffect, useState } from "react";
import { StyleSheet, Linking, Keyboard, View } from "react-native";
import { useSelector, useDispatch } from "react-redux";
import Toast, { DURATION } from "react-native-easy-toast";
import { KeyboardAwareScrollView } from "@codler/react-native-keyboard-aware-scroll-view";

import {
  Label,
  LogoHeader,
  NewButton,
  OwnerProfileInput,
  Loading,
  CreditCard,
} from "../../components";
import {
  StyledMainContainer,
  StyledContentContainer,
  StyledLabelContainer,
  StyledFormContainer,
  StyledFormLabelContainer,
  StyledOptionsContainer,
  StyledBankFormContainer,
  StyledCardFormContainer,
  StyledVerificationContainer,
} from "./style";
import NavigationService from "../../lib/navigationService";
import theme from "../../theme";
import {
  addBankDetailsAction,
  createOnBoardingAction,
  addCardDetailsAction,
  getCardDetailsAction,
} from "./action";
import {
  getLoggedInOwnerAction,
  getOwnerStripeResponseAction,
} from "../ownerLogin/action";
import {
  getExpiryMonth,
  getExpiryYear,
  validateCardCVC,
  validateCardExpiry,
  validateCardNumber,
} from "../../lib/helperFunctions";

const AddBankDetails = () => {
  let dispatch = useDispatch();
  let [isVerified, setIsVerified] = useState(false);
  let [unVerifiedText, setUnverfiedText] = useState("");

  let [accountNumber, setAccountNumber] = useState("");
  let [rountingNumber, setRountingNumber] = useState("");
  let [StripeConnectedAccountId, setStripeConnectedAccountId] = useState("");
  let [selectedButton, setSelectedButton] = useState("Bank");
  let [cardData, setCardData] = useState({
    cardNumber: "",
    cardExpiry: "",
    cardCVC: "",
    cardHolderName: "",
  });
  let [isCVC, setIsCVC] = useState(false);
  let [count, setCount] = useState(0);

  const {
    ownerDetail,
    loading,
    success,
    error,
    onBoardingLink,
    ownerLoading,
    ownerError,
    userloadedSuccess,
    cardDetails,
    stripeSuccess,
  } = useSelector((state) => ({
    ownerDetail: state.ownerReducer.userDetail,
    ownerLoading: state.ownerReducer.loading,
    userloadedSuccess: state.ownerReducer.userloadedSuccess,
    stripeSuccess: state.ownerReducer.stripeSuccess,
    ownerError: state.ownerReducer.error,
    loading: state.bankDetailsReducer.loading,
    success: state.bankDetailsReducer.success,
    error: state.bankDetailsReducer.error,
    cardDetails: state.bankDetailsReducer.cardDetails,
    onBoardingLink: state.bankDetailsReducer.onBoardingLink,
  }));

  useEffect(() => {
    dispatch(getLoggedInOwnerAction());
  }, []);

  useEffect(() => {
    if (userloadedSuccess && count < 1) {
      if (ownerDetail.StripeConnectedAccountId) {
        setStripeConnectedAccountId(ownerDetail.StripeConnectedAccountId);
        if (
          ownerDetail?.stripeResponse?.individual?.verification?.status !==
          "verified"
        ) {
          dispatch(getOwnerStripeResponseAction());
        }
      }
      if (ownerDetail.activeCardId) {
        let data = {
          _id: ownerDetail?._id,
          stripeConnectedAccountId: ownerDetail?.StripeConnectedAccountId,
          activeCardId: ownerDetail?.activeCardId,
        };
        dispatch(getCardDetailsAction(data));
      }
      setCount(1);
    }
  }, [userloadedSuccess]);

  useEffect(() => {
    if (stripeSuccess === "stripe") {
      dispatch(getLoggedInOwnerAction());
    }
  }, [stripeSuccess]);

  useEffect(() => {
    checkAccountVerifired();
    setAccountNumber(
      ownerDetail.accountNumber ? ownerDetail.accountNumber : ""
    );
    setRountingNumber(
      ownerDetail.rountingNumber ? ownerDetail.rountingNumber : ""
    );
    setStripeConnectedAccountId(
      ownerDetail.StripeConnectedAccountId
        ? ownerDetail.StripeConnectedAccountId
        : ""
    );

    if (ownerDetail.activeCardId) {
      setSelectedButton("Card");
    }
  }, [ownerDetail]);

  useEffect(() => {
    if (selectedButton === "Card") {
      if (ownerDetail.activeCardId && Object.keys(cardDetails).length > 0) {
        setCardData({
          cardNumber: `${
            ownerDetail?.cardNumber
              ? ownerDetail.cardNumber
              : cardDetails?.last4
          }`,
          cardExpiry: `${getExpiryMonth(cardDetails?.exp_month)}/${
            cardDetails?.exp_year
          }`,
          cardHolderName: cardDetails?.name ? cardDetails.name : "",
        });
      }
    }
  }, [selectedButton, cardDetails]);

  useEffect(() => {
    if (error !== "") {
      this.toast.show(error.toString(), 2000);
    }

    if (success !== "") {
      this.toast.show(success.toString(), 2000);

      // dispatch(getLoggedInOwnerAction());
      checkAccountVerifired();
    }
  }, [loading]);

  useEffect(() => {
    if (ownerError !== "") {
      this.toast.show(ownerError.toString(), 2000);
    }
  }, [ownerError]);

  useEffect(() => {
    if (onBoardingLink?.status === 200) {
      Linking.openURL(onBoardingLink.result.url);
    }
  }, [onBoardingLink]);

  const checkAccountVerifired = () => {
    let stripeAccount = ownerDetail.stripeResponse;
    let isVerified;
    let unVerifiedText = "";

    if (stripeAccount) {
      if (
        stripeAccount.individual.verification.status === "unverified" ||
        stripeAccount.individual.verification.details
      ) {
        isVerified = false;
      }
      if (
        stripeAccount.requirements.eventually_due.length > 0 ||
        stripeAccount.requirements.currently_due.length > 0 ||
        stripeAccount.requirements.past_due.length > 0
      ) {
        isVerified = false;
        unVerifiedText =
          "Some more information is required, click on Verify button";
      } else if (stripeAccount.requirements.disabled_reason) {
        isVerified = false;
        unVerifiedText = "Information verification pending";
      } else {
        isVerified = true;
      }
      setIsVerified(isVerified);
      setUnverfiedText(unVerifiedText);
    }
  };

  const createOnBoardingLink = () => {
    dispatch(createOnBoardingAction());
  };

  const onSubmitDetails = () => {
    if (selectedButton === "Bank") {
      if (!accountNumber) {
        this.toast.show("Please enter account number", 2000);
      } else if (!rountingNumber) {
        this.toast.show("Please enter routing number", 2000);
      } else if (
        ownerDetail?.accountNumber === accountNumber &&
        ownerDetail?.rountingNumber === rountingNumber
      ) {
        this.toast.show("Please make some changes", 2000);
      } else {
        let data = {
          _id: ownerDetail ? ownerDetail._id : null,
          account_number: accountNumber,
          rounting_number: rountingNumber,
          ssn_number: "",
          date_of_birth: null,
          type: "bank",
        };
        dispatch(addBankDetailsAction(data));
      }
    } else {
      const { cardNumber, cardExpiry, cardCVC, cardHolderName } = cardData;
      if (Object.keys(cardData).length > 0) {
        if (!cardNumber) {
          this.toast.show("Please enter card number", 2000);
        } else if (!validateCardNumber(cardNumber)) {
          this.toast.show("Please enter valid card number", 2000);
        } else if (!cardExpiry) {
          this.toast.show("Please enter expiry date", 2000);
        } else if (!validateCardExpiry(cardExpiry)) {
          this.toast.show("Please enter valid expiry date", 2000);
        } else if (!cardCVC) {
          this.toast.show("Please enter CVC", 2000);
        } else if (!validateCardCVC(cardCVC)) {
          this.toast.show("Please enter valid CVC", 2000);
        } else if (!cardHolderName) {
          this.toast.show("Please enter card holder name", 2000);
        } else {
          //api call
          let data = {
            _id: ownerDetail?._id,
            cardNumber: cardNumber,
            cardHolderName: cardHolderName,
            cardExpiry: cardExpiry,
            cardCVC: cardCVC,
            type: "card",
          };
          dispatch(addCardDetailsAction(data));
        }
      } else {
        this.toast.show("Please enter card details", 2000);
      }
    }
  };

  const handleOptionChange = (option) => {
    setSelectedButton(option);
  };

  const handleCardChange = (type, value) => {
    let tempData = { ...cardData };
    tempData[type] = value;
    setCardData(tempData);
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
        label="Add Bank Details"
        onBackPress={() => NavigationService.navigate("OwnerDashboard")}
      />
      <KeyboardAwareScrollView
        style={styles.keyboardAwareStyle}
        keyboardShouldPersistTaps="always"
      >
        <StyledLabelContainer>
          <Label
            text="Payment processing is powered by Stripe. Stripe is certified to PCI Service Provider Level 1. This is the most stringent level of certification available in the payments industry making payments safe and secure."
            color={theme.colors.textBlackColor}
            fontSize={theme.fontSize.normalSmall}
            fontFamily={theme.fontFamily.regular}
            top="0"
          />
        </StyledLabelContainer>

        <StyledOptionsContainer>
          <NewButton
            buttonText="Add Bank Details"
            containerStyle={[styles.addBankButton]}
            onPress={() => handleOptionChange("Bank")}
            fontSize={theme.fontSize.normalSmall}
            width="47%"
            background={
              selectedButton === "Bank"
                ? theme.colors.buttonBlueColor
                : "#A6A6A7"
            }
            border={
              selectedButton === "Bank"
                ? theme.colors.buttonBlueColor
                : "#A6A6A7"
            }
          />
          <NewButton
            buttonText="Add Card Details"
            containerStyle={styles.addCardButton}
            background={
              selectedButton !== "Bank"
                ? theme.colors.buttonBlueColor
                : "#A6A6A7"
            }
            border={
              selectedButton !== "Bank"
                ? theme.colors.buttonBlueColor
                : "#A6A6A7"
            }
            width="47%"
            onPress={() => handleOptionChange("Card")}
            fontSize={theme.fontSize.normalSmall}
          />
        </StyledOptionsContainer>

        <StyledFormContainer>
          <StyledVerificationContainer>
            {StripeConnectedAccountId ? (
              <>
                <StyledFormLabelContainer>
                  <Label
                    color="#141414"
                    text="Verification Status"
                    fontSize={theme.fontSize.normalSmall}
                    top="0"
                  />
                  <Label
                    color="#49b3f3"
                    text="*"
                    fontSize={theme.fontSize.normal}
                    top="0"
                  />
                </StyledFormLabelContainer>

                {isVerified ? (
                  <Label
                    color={theme.colors.greenColor}
                    text="Verified"
                    fontSize={theme.fontSize.normalSmall}
                    top="0"
                  />
                ) : (
                  <>
                    <NewButton
                      buttonText="Verify"
                      background="#E90303"
                      containerStyle={styles.cancelButton}
                      border="#E90303"
                      width="60"
                      height="35"
                      fontSize={theme.fontSize.normalSmall}
                      onPress={() => createOnBoardingLink()}
                    />
                    <Label
                      color="#E90303"
                      text={unVerifiedText}
                      fontSize={theme.fontSize.normalSmall}
                      top="3"
                    />
                  </>
                )}
              </>
            ) : null}
          </StyledVerificationContainer>

          {selectedButton === "Bank" ? (
            <StyledBankFormContainer>
              <OwnerProfileInput
                required
                label="Account Number"
                keyboardType="number-pad"
                onChangeText={(text) => setAccountNumber(text)}
                value={accountNumber}
              />
              <OwnerProfileInput
                required
                label="Routing Number"
                keyboardType="number-pad"
                onChangeText={(text) => setRountingNumber(text)}
                value={rountingNumber}
              />
            </StyledBankFormContainer>
          ) : (
            <StyledCardFormContainer>
              <CreditCard isCVC={isCVC} card={cardData} />

              <View style={{ paddingTop: 30 }}>
                <OwnerProfileInput
                  label="Card Number"
                  maskValue="[0000] [0000] [0000] [0000]"
                  keyboardType="number-pad"
                  onChangeText={(formatted, extracted) =>
                    handleCardChange("cardNumber", extracted)
                  }
                  value={cardData?.cardNumber}
                  required
                />
                <OwnerProfileInput
                  label="Expiry"
                  maskValue="[00]/[0000]"
                  keyboardType="number-pad"
                  placeholder="MM/YYYY"
                  required
                  onChangeText={(formatted, extracted) =>
                    handleCardChange("cardExpiry", formatted)
                  }
                  value={cardData?.cardExpiry}
                />
                <OwnerProfileInput
                  label="CVC"
                  maskValue="[000]"
                  keyboardType="number-pad"
                  required
                  onFocus={() => setIsCVC(true)}
                  onBlur={() => setIsCVC(false)}
                  onChangeText={(formatted, extracted) =>
                    handleCardChange("cardCVC", extracted)
                  }
                />
                <OwnerProfileInput
                  label="Cardholder's Name"
                  required
                  onChangeText={(text) =>
                    handleCardChange("cardHolderName", text)
                  }
                  value={cardData?.cardHolderName}
                />
              </View>
            </StyledCardFormContainer>
          )}
        </StyledFormContainer>
        <NewButton
          buttonText="SUBMIT"
          // background="#46AFF4"
          containerStyle={styles.submitButton}
          onPress={() => onSubmitDetails()}
        />
        <NewButton
          buttonText="CANCEL"
          background="#A6A6A7"
          containerStyle={styles.cancelButton}
          border="#fff"
          onPress={() => NavigationService.navigate("OwnerDashboard")}
        />
      </KeyboardAwareScrollView>
      <Loading loading={loading || ownerLoading} />
    </StyledMainContainer>
  );
};

const styles = StyleSheet.create({
  submitButton: {
    marginTop: 5,
  },
  cancelButton: {
    marginVertical: 10,
  },
  addBankButton: {
    marginRight: "3%",
  },
  addCardButton: {
    marginLeft: "3%",
  },
  keyboardAwareStyle: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
});

export default AddBankDetails;
