import React, { Component } from "react";
import {
  TouchableOpacity,
  View,
  Dimensions,
  ImageBackground,
} from "react-native";
// import { GoogleSignin, statusCodes } from 'react-native-google-signin';
// import { LoginManager, AccessToken } from 'react-native-fbsdk';
import { connect } from "react-redux";
import { signUpAction, tAndCAction } from "./action";
import { socialLogin, loginAction } from "../login/action";
import { bindActionCreators } from "redux";
import Toast, { DURATION } from "react-native-easy-toast";
import { KeyboardAwareScrollView } from "@codler/react-native-keyboard-aware-scroll-view";
import {
  Button,
  Label,
  TextInput,
  Loading,
  TermsAndConditions,
  CustomIcon,
} from "../../components";
import {
  MainContainer,
  ScreenNameContainer,
  InfoContainer,
  TextInputContainer,
  ButtonContainer,
  FormContainer,
  BackButtonContainer,
} from "./style";
import theme from "../../theme";
import CheckBox from "react-native-check-box";
import Modal from "react-native-modal";
import TextInputMask from "react-native-text-input-mask";
const { height } = Dimensions.get("window");
class SignupScreen extends Component {
  state = {
    fname: "",
    lname: "",
    email: "",
    password: "",
    confirmPassword: "",
    phoneNumber: "",
    countryCode: "1",
    pickerData: null,
    agreeTAndC: false,
    isModalVisible: false,
    showPass: true,
    showConfirmPass: true,
  };

  static navigationOptions = {
    header: null,
    drawerLockMode: "locked-closed",
  };

  componentDidMount() {
    this.props.tAndCAction({ contentType: "termsConditions" });
    // this.setState({
    //   pickerData: this.phone.getPickerData(),
    // });
  }
  componentDidUpdate = (prevProps) => {
    let { email, password, tAndC } = this.state;
    if (
      prevProps.userDetail !== this.props.userDetail &&
      this.props.userDetail
    ) {
      this.toast.show("Signup Succesfully", 300, () => {
        this.props.loginAction({ email, password });
      });
    }
    if (
      prevProps.socialLoginError !== this.props.socialLoginError &&
      this.props.socialLoginError
    ) {
      this.toast.show(this.props.socialLoginError);
    }
    if (prevProps.error !== this.props.error && this.props.error) {
      this.toast.show(this.props.error);
    }
  };

  onGoogleSignin = async () => {
    if (this.state.agreeTAndC !== true) {
      this.toast.show(
        "Please accept our terms and condition if you want to proceed."
      );
    } else {
      try {
        await GoogleSignin.hasPlayServices({
          showPlayServicesUpdateDialog: true,
        });
        const userInfo = await GoogleSignin.signIn();
        const getUserToken = await GoogleSignin.getTokens();
        if (userInfo && getUserToken) {
          this.props.socialLogin({
            type: "google",
            access_token: getUserToken.accessToken,
          });
        }
      } catch (error) {
        console.log("Message", error.message);
        if (error.code === statusCodes.SIGN_IN_CANCELLED) {
          console.log("user cancelled the login flow");
        } else if (error.code === statusCodes.IN_PROGRESS) {
          console.log("Signing In");
        } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
          console.log("play services not available or outdated");
        } else {
          console.log("some other error happened");
        }
      }
    }
  };

  onFacebookLogin = () => {
    if (this.state.agreeTAndC !== true) {
      this.toast.show(
        "Please accept our terms and condition if you want to proceed."
      );
    } else {
      let temp = this;
      LoginManager.logInWithReadPermissions(["public_profile"]).then(
        function (result) {
          if (result.isCancelled) {
            console.log("Login cancelled");
          } else {
            AccessToken.getCurrentAccessToken().then((data) => {
              if (data && data.accessToken) {
                temp.props.socialLogin({
                  access_token: data.accessToken,
                  type: "facebook",
                });
              }
            });
            console.log(
              "Login success with permissions: " +
                result.grantedPermissions.toString()
            );
          }
        },
        function (error) {
          console.log("Login fail with error: " + error);
        }
      );
    }
  };

  onSignup = () => {
    const {
      fname,
      lname,
      email,
      password,
      confirmPassword,
      phoneNumber,
      countryCode,
      agreeTAndC,
    } = this.state;

    if (fname === "" || fname === null) {
      this.toast.show("Please enter firstname");
    } else if (fname === "" || fname === null) {
      this.toast.show("Please enter firstname");
    } else if (lname === "" || lname === null) {
      this.toast.show("Please enter lastname");
    } else if (email === "" || email === null) {
      this.toast.show("Please enter email");
    } else if (email && !this.validateEmail(email)) {
      this.toast.show("Please enter valid email address");
    } else if (phoneNumber === "" || phoneNumber === null) {
      this.toast.show("Please enter mobile number");
    } else if (phoneNumber && !this.validatePhoneNumber(phoneNumber)) {
      this.toast.show("Phone number is invalid");
    } else if (password === "" || password === null) {
      this.toast.show("Please enter password");
    } else if (confirmPassword === "" || confirmPassword === null) {
      this.toast.show("Please enter confirm password");
    } else if (password !== confirmPassword) {
      this.toast.show("password does not match");
    } else if (agreeTAndC !== true) {
      this.toast.show(
        "Please accept our terms and condition if you want to proceed."
      );
    } else {
      const data = {
        fname,
        lname,
        email,
        password,
        countryCode,
        // phoneNumber: phoneNumber.replace(`+${countryCode}`, ""),
        phoneNumber,
      };
      this.props.signUpAction(data);
    }
  };

  validateNumber = (number) => {
    const regex = /^[-+]?\d+$/;
    let checkText = regex.test(String(number));
    if (checkText) {
      return true;
    } else {
      return false;
    }
  };

  validatePhoneNumber = (phoneNumber) => {
    const regex = /^([0-9]{10})$/;
    const checkPhoneNumber = regex.test(phoneNumber);
    if (checkPhoneNumber) {
      return true;
    } else {
      return false;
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

  validateSpace = (text) => {
    let reg = /^\s+$/;
    let checkText = reg.test(text);
    if (checkText) {
      return true;
    } else {
      return false;
    }
  };

  toggleModal = () => {
    this.setState({ isModalVisible: !this.state.isModalVisible });
  };

  render() {
    const {
      fname,
      lname,
      email,
      password,
      confirmPassword,
      phoneNumber,
      agreeTAndC,
      isModalVisible,
      showPass,
      showConfirmPass,
    } = this.state;
    const { loading, socialLoginLoading } = this.props;

    return (
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          flexGrow: 1,
        }}
        enableOnAndroid={true}
      >
        {/* <TouchableWithoutFeedback
          style={{ flex: 1 }}
          onPress={Keyboard.dismiss}
          accessible={false}
        > */}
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
          <View style={{ flex: 1 }}>
            <ImageBackground
              source={require("../../../assets/header_bg.png")}
              style={{ height: height / 3 }}
              resizeMode="cover"
            >
              <BackButtonContainer
                onPress={() => this.props.navigation.goBack()}
              >
                <CustomIcon name="back" />
              </BackButtonContainer>

              <ScreenNameContainer>
                <Label
                  text="Sign Up"
                  fontSize="30"
                  color={theme.colors.white}
                  fontFamily={theme.fontFamily.thin}
                />
              </ScreenNameContainer>
            </ImageBackground>
            <FormContainer
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
              <InfoContainer>
                <Label
                  text="Basic Information"
                  color={theme.colors.textBlueColor}
                  fontSize={theme.fontSize.normalSmall}
                />
                <TextInputContainer>
                  <TextInput
                    placeholder="First Name"
                    value={fname}
                    backgroundColor={theme.colors.grey}
                    onChangeText={(text) => this.setState({ fname: text })}
                    paddingLeft="0"
                  />
                </TextInputContainer>
                <TextInputContainer>
                  <TextInput
                    placeholder="Last Name"
                    value={lname}
                    backgroundColor={theme.colors.grey}
                    onChangeText={(text) => this.setState({ lname: text })}
                    paddingLeft="0"
                  />
                </TextInputContainer>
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
                <TextInputContainer>
                  <TextInputMask
                    refInput={(ref) => {
                      this.input = ref;
                    }}
                    onChangeText={(formatted, extracted) =>
                      this.setState({ phoneNumber: extracted })
                    }
                    mask={"[000]-[000]-[0000]"}
                    placeholder="Phone Number"
                    value={phoneNumber}
                    style={{
                      paddingVertical: 5,
                      borderBottomWidth: 1,
                      borderBottomColor: theme.colors.darkGrey,
                      fontSize: theme.fontSize.normal,
                    }}
                    keyboardType={"number-pad"}
                  />
                </TextInputContainer>
                {/* <PhoneInput
                  ref="phone"
                  style={{
                    paddingVertical: 5,
                    borderBottomWidth: 1,
                    borderBottomColor: theme.colors.darkGrey,
                  }}
                  textStyle={{ fontSize: theme.fontSize.normal }}
                  ref={(ref) => {
                    this.phone = ref;
                  }}
                  onChangePhoneNumber={(number) => {
                    this.setState({ phoneNumber: number });
                  }}
                  onSelectCountry={(iso2) => {
                    this.setState({
                      countryCode: this.phone.getCountryCode(iso2),
                      phoneNumber: this.phone.getDialCode(iso2),
                    });
                  }}
                  value={phoneNumber}
                  autoFormat={true}
                  onPressFlag={() => {
                    // this.myCountryPicker.open();
                  }}
                /> */}
                {/* <ModalPickerImage
                  ref={(ref) => {
                    this.myCountryPicker = ref;
                  }}
                  data={this.state.pickerData}
                  onChange={(country) => {
                    this.phone.selectCountry(country.iso2);
                  }}
                  cancelText="Cancel"
                /> */}
              </InfoContainer>
              <InfoContainer>
                <Label
                  text="Private Information"
                  color={theme.colors.textBlueColor}
                  fontSize={theme.fontSize.normalSmall}
                />
                <TextInputContainer>
                  <TextInput
                    placeholder="Password"
                    value={password}
                    secureTextEntry={showPass}
                    onChangeText={(text) => {
                      this.setState({
                        password: text,
                      });
                    }}
                    paddingLeft="0"
                    backgroundColor={theme.colors.grey}
                    showPassClick={() => this.setState({ showPass: !showPass })}
                    showPassButton={
                      password === "" || password === null ? false : true
                    }
                  />
                </TextInputContainer>
                <TextInputContainer style={{ marginBottom: -8 }}>
                  <TextInput
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    secureTextEntry={showConfirmPass}
                    backgroundColor={theme.colors.grey}
                    onChangeText={(text) =>
                      this.setState({ confirmPassword: text })
                    }
                    paddingLeft="0"
                    showPassClick={() =>
                      this.setState({ showConfirmPass: !showConfirmPass })
                    }
                    showPassButton={
                      confirmPassword === "" || confirmPassword === null
                        ? false
                        : true
                    }
                  />
                </TextInputContainer>
                <View>
                  <Modal
                    isVisible={isModalVisible}
                    onRequestClose={() => {
                      this.setState({
                        isModalVisible: false,
                      });
                    }}
                  >
                    <View style={{ height: height - 100 }}>
                      <TouchableOpacity
                        style={{
                          position: "relative",
                          bottom: -13,
                          right: -12,
                          alignSelf: "flex-end",
                          zIndex: 999,
                          height: 25,
                          width: 25,
                          justifyContent: "center",
                          alignItems: "center",
                          backgroundColor: "white",
                          borderRadius: 50,
                          shadowColor: "#000",
                          shadowOffset: {
                            width: 0,
                            height: 2,
                          },
                          shadowOpacity: 0.25,
                          shadowRadius: 3.84,
                          elevation: 5,
                        }}
                        onPress={() => {
                          this.setState({
                            isModalVisible: false,
                          });
                        }}
                        hitSlop={{ top: 10, bottom: 10, left: 10, right: 15 }}
                      >
                        <CustomIcon name="close" height={12} width={12} />
                      </TouchableOpacity>

                      <View
                        style={{
                          height: height - 100,
                          backgroundColor: theme.colors.white,
                          borderRadius: 10,
                          paddingHorizontal: 20,
                          paddingVertical: 0,
                        }}
                      >
                        <TermsAndConditions
                          content={this.props.tAndCContent}
                          showHeader={true}
                        />
                      </View>
                    </View>
                  </Modal>
                </View>
              </InfoContainer>
              <ButtonContainer>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "center",
                    alignItems: "center",
                    paddingBottom: 20,
                  }}
                >
                  <CheckBox
                    style={{
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                    onClick={() => {
                      this.setState({
                        agreeTAndC: !this.state.agreeTAndC,
                      });
                    }}
                    isChecked={this.state.agreeTAndC}
                  />
                  <View
                    style={{
                      flexDirection: "row",
                      paddingBottom: 7,
                    }}
                  >
                    <Label
                      text="I agree to the"
                      color={theme.colors.inputTextColor}
                      fontSize={theme.fontSize.verySmall}
                    />
                    <Label
                      text=" Terms & Conditions"
                      color={theme.colors.textBlueColor}
                      fontSize={theme.fontSize.verySmall}
                      onPress={this.toggleModal}
                    />
                  </View>
                </View>
                <Button
                  text="Sign up"
                  background={theme.colors.buttonBlueColor}
                  color={theme.colors.white}
                  clicked={this.onSignup}
                />
              </ButtonContainer>
              <TouchableOpacity style={{ marginBottom: 15 }}>
                <Label
                  text="Already have an account ?"
                  color={theme.colors.textBlueColor}
                  style={{ textAlign: "center" }}
                  fontSize={theme.fontSize.verySmall}
                  onPress={() => this.props.navigation.navigate("Login")}
                />
              </TouchableOpacity>
              {/* <SocialConatiner style={{ paddingBottom: 30, paddingTop: 15 }}>
                <RoundButtonContainer>
                  <RoundButton
                    iconName={'facebook'}
                    background={theme.colors.skyBlue}
                    color={theme.colors.white}
                    onClick={this.onFacebookLogin}
                  />
                </RoundButtonContainer>
                <RoundButtonContainer>
                  <RoundButton
                    iconName={'googleplus'}
                    onClick={this.onGoogleSignin}
                  />
                </RoundButtonContainer>
              </SocialConatiner> */}
            </FormContainer>
          </View>
          <Loading loading={loading || socialLoginLoading} />
        </MainContainer>
        {/* </TouchableWithoutFeedback> */}
      </KeyboardAwareScrollView>
    );
  }
}

function mapDispatchToProps(dispatch) {
  return bindActionCreators(
    { signUpAction, socialLogin, loginAction, tAndCAction },
    dispatch
  );
}

const mapStateToProps = (state) => {
  return {
    loading: state.signUpReducer.loading,
    userDetail: state.signUpReducer.userDetail,
    error: state.signUpReducer.error,
    socialLoginLoading: state.userReducer.loading,
    socialLoginError: state.userReducer.error,
    tAndCContent: state.signUpReducer.tAndCContent,
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(SignupScreen);
