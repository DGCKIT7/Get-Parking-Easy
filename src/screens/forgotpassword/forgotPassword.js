import React, { Component } from "react";
import { KeyboardAvoidingView, Platform, ImageBackground } from "react-native";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import Toast, { DURATION } from "react-native-easy-toast";
import { forgotPasswordAction } from "./action";

import {
  Button,
  Label,
  CustomIcon,
  Loading,
  TextInput,
} from "../../components";
import {
  MainContainer,
  ScreenNameContainer,
  FormContainer,
  ButtonContainer,
  BackButtonContainer,
  Header,
  TextInputContainer,
} from "./style";
import theme from "../../theme";
import AsyncStorage from "@react-native-community/async-storage";

class ForgotPasswordScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      email: "",
    };
  }

  static navigationOptions = {
    header: null,
  };

  componentDidUpdate = (prevProps) => {
    if (
      prevProps.forgotPasswordSuccess !== this.props.forgotPasswordSuccess &&
      this.props.forgotPasswordSuccess
    ) {
      this.props.navigation.navigate("OtpScreen");
    }
    if (
      prevProps.forgotPasswordError !== this.props.forgotPasswordError &&
      this.props.forgotPasswordError
    ) {
      this.toast.show(this.props.forgotPasswordError, 5000);
    }
  };

  onSubmit = () => {
    const { email } = this.state;
    if (email === "" || email === null) {
      this.toast.show("Please enter email address");
    } else if (email && !this.validateEmail(email)) {
      this.toast.show("Please enter valid email address");
    } else {
      AsyncStorage.setItem("email", email);
      this.props.forgotPasswordAction({
        email,
      });
    }
  };

  validateEmail = (text) => {
    let reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    let checkEmail = reg.test(text);
    if (checkEmail) {
      return true;
    } else {
      return false;
    }
  };

  render() {
    const { email } = this.state;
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
                  text="Forgot Password ?"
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
                placeholder="Email"
                value={email}
                backgroundColor={theme.colors.grey}
                onChangeText={(text) => this.setState({ email: text })}
                paddingLeft="0"
                keyboardType={"email-address"}
              />
            </TextInputContainer>
            <ButtonContainer>
              <Button
                text="Submit"
                background={theme.colors.buttonBlueColor}
                color={theme.colors.white}
                clicked={this.onSubmit}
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
  return bindActionCreators({ forgotPasswordAction }, dispatch);
}

const mapStateToProps = (state) => {
  return {
    loading: state.forgotPasswordReducer.loading,
    forgotPasswordSuccess: state.forgotPasswordReducer.forgotPasswordSuccess,
    forgotPasswordError: state.forgotPasswordReducer.forgotPasswordError,
  };
};

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(ForgotPasswordScreen);
