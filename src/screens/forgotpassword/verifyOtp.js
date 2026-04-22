import React, { Component } from "react";
import AsyncStorage from "@react-native-community/async-storage";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import Toast, { DURATION } from "react-native-easy-toast";
import { verifyOTPAction, forgotPasswordAction } from "./action";
import { KeyboardAvoidingView, Platform, ImageBackground } from "react-native";
import {
  Button,
  Label,
  TextInput,
  CustomIcon,
  Loading,
} from "../../components";
import {
  MainContainer,
  ScreenNameContainer,
  FormContainer,
  TextInputContainer,
  ButtonContainer,
  BackButtonContainer,
  Header,
  CountConainer,
} from "./style";
import theme from "../../theme";

class OtpScreen extends Component {
  state = {
    otp: "",
    isDisabled: true,
  };

  static navigationOptions = {
    header: null,
  };

  componentDidUpdate = (prevProps) => {
    if (
      prevProps.verifyOTPSuccess !== this.props.verifyOTPSuccess &&
      this.props.verifyOTPSuccess
    ) {
      this.props.navigation.navigate("ChangePassword");
    }
    if (
      prevProps.verifyOTPError !== this.props.verifyOTPError &&
      this.props.verifyOTPError
    ) {
      this.toast.show(this.props.verifyOTPError, 5000);
    }
  };

  onVerify = async () => {
    const { otp } = this.state;
    if (otp === "" || otp === null) {
      this.toast.show("Please enter verification code");
    } else {
      // this.props.verifyOTPAction({
      //   countryCode: await AsyncStorage.getItem("countryCode"),
      AsyncStorage.setItem("verificationCode", otp),
        //   verificationCode: otp
        // });
        this.props.verifyOTPAction({
          email: await AsyncStorage.getItem("email"),
          verificationCode: otp,
        });
    }
  };

  onResendOTP = async () => {
    // const phoneNumber = await AsyncStorage.getItem("mobile");
    // const requestType = await AsyncStorage.getItem("requestType");
    const email = await AsyncStorage.getItem("email");
    // await this.props.forgotPasswordAction({
    //   countryCode: await AsyncStorage.getItem("countryCode"),
    //   phoneNumber,
    //   requestType: parseInt(requestType, 10) === 0 ? "sms" : "call"
    // });
    await this.props.forgotPasswordAction({
      email,
    });
  };

  render() {
    const { otp, isDisabled } = this.state;
    const { forgotPasswordSuccess } = this.props;
    return (
      <KeyboardAvoidingView
        behavior={Platform.OS === "android" ? "" : "padding"}
        style={{ flex: 1 }}
      >
        <MainContainer>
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
          <Header>
            <ImageBackground
              source={require("../../../assets/header_bg.png")}
              style={{ flex: 1 }}
              resizeMode="cover"
            >
              <BackButtonContainer
                onPress={() => this.props.navigation.goBack()}
              >
                <CustomIcon name="back" />
              </BackButtonContainer>
              <ScreenNameContainer>
                <Label
                  text="Verify Code"
                  fontSize="30"
                  color={theme.colors.white}
                  fontFamily={theme.fontFamily.thin}
                />
              </ScreenNameContainer>
            </ImageBackground>
          </Header>
          <FormContainer>
            <TextInputContainer>
              <TextInput
                placeholder="Enter Verification Code"
                value={otp}
                backgroundColor={theme.colors.grey}
                onChangeText={(text) => this.setState({ otp: text })}
                paddingLeft="0"
                keyboardType={"number-pad"}
              />
            </TextInputContainer>
            <ButtonContainer>
              <Button
                text="Verify Code"
                background={theme.colors.skyBlue}
                color={theme.colors.white}
                clicked={this.onVerify}
              />
            </ButtonContainer>
          </FormContainer>
          <Loading loading={this.props.loading} />
        </MainContainer>
      </KeyboardAvoidingView>
    );
  }
}

function mapDispatchToProps(dispatch) {
  return bindActionCreators(
    {
      verifyOTPAction,
      forgotPasswordAction,
    },
    dispatch
  );
}

const mapStateToProps = (state) => {
  return {
    loading: state.forgotPasswordReducer.loading,
    forgotPasswordSuccess: state.forgotPasswordReducer.forgotPasswordSuccess,
    forgotPasswordError: state.forgotPasswordReducer.forgotPasswordError,
    verifyOTPSuccess: state.forgotPasswordReducer.verifyOTPSuccess,
    verifyOTPError: state.forgotPasswordReducer.verifyOTPError,
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(OtpScreen);
