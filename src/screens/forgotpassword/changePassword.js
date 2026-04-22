import React, { Component } from "react";
import { KeyboardAvoidingView, Platform, ImageBackground } from "react-native";
import AsyncStorage from "@react-native-community/async-storage";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import Toast, { DURATION } from "react-native-easy-toast";
import { changePasswordAction } from "./action";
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
} from "./style";
import theme from "../../theme";

class ChangePassword extends Component {
  state = {
    password: "",
    confirmPassword: "",
  };

  static navigationOptions = {
    header: null,
  };

  componentDidUpdate = (prevProps) => {
    if (
      prevProps.changePasswordSuccess !== this.props.changePasswordSuccess &&
      this.props.changePasswordSuccess
    ) {
      this.toast.show("Your password successfully changed", 300, () => {
        this.props.navigation.navigate("Login");
      });
    }
    if (
      prevProps.changePasswordError !== this.props.changePasswordError &&
      this.props.changePasswordError
    ) {
      this.toast.show(this.props.changePasswordError, 5000);
    }
  };

  onChangePassword = async () => {
    const { password, confirmPassword } = this.state;
    if (password === "" || password === null) {
      this.toast.show("Please enter password");
    } else if (confirmPassword === "" || confirmPassword === null) {
      this.toast.show("Please enter confirmPassword");
    } else if (password !== confirmPassword) {
      this.toast.show("Password mismatch");
    } else {
      this.props.changePasswordAction({
        email: await AsyncStorage.getItem("email"),
        verificationCode: await AsyncStorage.getItem("verificationCode"),
        password,
      });
    }
  };

  render() {
    const { password, confirmPassword } = this.state;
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
                  text="Set Password"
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
                placeholder="Enter new password"
                value={password}
                backgroundColor={theme.colors.grey}
                onChangeText={(text) => this.setState({ password: text })}
                paddingLeft="0"
                secureTextEntry={true}
              />
            </TextInputContainer>
            <TextInputContainer>
              <TextInput
                placeholder="Enter confirm password"
                value={confirmPassword}
                backgroundColor={theme.colors.grey}
                onChangeText={(text) =>
                  this.setState({ confirmPassword: text })
                }
                paddingLeft="0"
                secureTextEntry={true}
              />
            </TextInputContainer>
            <ButtonContainer>
              <Button
                text="Change Password"
                background={theme.colors.buttonBlueColor}
                color={theme.colors.white}
                clicked={this.onChangePassword}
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
      changePasswordAction,
    },
    dispatch
  );
}

const mapStateToProps = (state) => {
  return {
    loading: state.forgotPasswordReducer.loading,
    changePasswordSuccess: state.forgotPasswordReducer.changePasswordSuccess,
    changePasswordError: state.forgotPasswordReducer.changePasswordError,
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(ChangePassword);
