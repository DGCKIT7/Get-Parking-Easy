import React, { Component } from "react";
// import { GoogleSignin, statusCodes } from "react-native-google-signin";
// import { LoginManager, AccessToken } from "react-native-fbsdk";
import {
  TouchableOpacity,
  ImageBackground,
  Image,
  Dimensions,
  Linking,
} from "react-native";
import AsyncStorage from "@react-native-community/async-storage";
import Toast, { DURATION } from "react-native-easy-toast";
import { connect } from "react-redux";
import { loginAction, socialLogin } from "./action";
import { bindActionCreators } from "redux";
import { KeyboardAwareScrollView } from "@codler/react-native-keyboard-aware-scroll-view";
import {
  Label,
  TextInput,
  Button,
  RoundButton,
  Loading,
  CustomIcon,
} from "../../components";
import theme from "../../theme";
import {
  MainContainer,
  FormContainer,
  LogoContainer,
  TextInputContainer,
  ButtonContainer,
  SocialConatiner,
  RoundButtonContainer,
  BackButtonContainer,
} from "./style";
const { height } = Dimensions.get("window");

class LoginScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      email: "",
      password: "",
      showPass: true,
    };
  }

  static navigationOptions = {
    header: null,
  };

  onGoogleSignin = async () => {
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
  };

  onFacebookLogin = () => {
    let temp = this;
    LoginManager.logOut();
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
  };

  onSignIn = () => {
    const { email, password } = this.state;
    if (email === "" || email === null) {
      this.toast.show("Please enter email");
    } else if (email && !this.validateEmail(email)) {
      this.toast.show("Please enter valid email address");
    } else if (password === "" && password === null) {
      this.toast.show("Please enter email");
    } else {
      this.props.loginAction({ email, password });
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
    const { email, password, showPass } = this.state;
    const { loading, error } = this.props;
    if (error !== "") {
      this.toast.show(error.toString());
    }
    return (
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          height: height,
        }}
      >
        {/* <ImageBackground
          source={require("../../assets/carBack.jpg")}
          style={{ width: "100%", height: "100%" }}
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
          <BackButtonContainer
            onPress={() => this.props.navigation.navigate("SelectAccount")}
          >
            <CustomIcon name="back" color={theme.colors.buttonBlueColor} />
          </BackButtonContainer>

          <LogoContainer>
            <Image
              source={require("../../assets/new-logo.png")}
              style={{ height: 160, width: 160 }}
              resizeMode={"contain"}
            />
          </LogoContainer>
          <FormContainer>
            <TextInputContainer paddingTop={0}>
              <TextInput
                iconName={"user"}
                iconColor={theme.colors.textBlueColor}
                placeholder="Enter your email"
                value={email}
                onChangeText={(text) => {
                  this.setState({
                    email: text,
                  });
                }}
                fontSize={theme.fontSize.normalSmall}
                border={theme.colors.darkGrey}
                keyboardType={"email-address"}
                iconContainerStyle={{
                  paddingTop: 0,
                }}
                inputStyle={{
                  paddingTop: 0,
                }}
              />
            </TextInputContainer>
            <TextInputContainer>
              <TextInput
                iconName={"password"}
                iconColor={theme.colors.textBlueColor}
                placeholder="********"
                value={password}
                secureTextEntry={showPass}
                onChangeText={(text) => {
                  this.setState({
                    password: text,
                  });
                }}
                fontSize={theme.fontSize.normalSmall}
                border={theme.colors.darkGrey}
                showPassClick={() => this.setState({ showPass: !showPass })}
                showPassButton={
                  password === "" || password === null ? false : true
                }
              />
            </TextInputContainer>
            <ButtonContainer paddingBottom={5}>
              <Button
                text="Sign in"
                background={theme.colors.buttonBlueColor}
                color={theme.colors.white}
                fontSize={theme.fontSize.normal}
                clicked={this.onSignIn}
              />
            </ButtonContainer>
            <ButtonContainer paddingTop={5} paddingBottom={10}>
              <Button
                text="Sign up"
                color={theme.colors.textBlueColor}
                border={theme.colors.buttonBlueColor}
                fontSize={theme.fontSize.normal}
                clicked={() => this.props.navigation.navigate("SignUp")}
              />
            </ButtonContainer>
            <TouchableOpacity>
              <Label
                text="Forgot password ?"
                color={theme.colors.textBlueColor}
                style={{ textAlign: "center" }}
                fontSize={theme.fontSize.verySmall}
                fontFamily={theme.fontFamily.regular}
                onPress={() => this.props.navigation.navigate("ForgotPassword")}
              />
            </TouchableOpacity>
            <TouchableOpacity>
              <Label
                text="Own a driveway? Click here"
                color={theme.colors.textBlueColor}
                style={{ textAlign: "center" }}
                fontSize={theme.fontSize.verySmall}
                fontFamily={theme.fontFamily.regular}
                onPress={() => this.props.navigation.navigate("OwnerSignup")}
              />
            </TouchableOpacity>
            {/* <ButtonContainer paddingBottom={10}>
                <Label
                  text="Sign in with"
                  color={theme.colors.skyBlue}
                  style={{ textAlign: "center" }}
                  fontSize={theme.fontSize.normalSmall}
                />
              </ButtonContainer> */}
            {/* <SocialConatiner>
              <RoundButtonContainer>
                <RoundButton
                  iconName={"facebook"}
                  background={theme.colors.skyBlue}
                  color={theme.colors.white}
                  onClick={this.onFacebookLogin}
                />
              </RoundButtonContainer>
              <RoundButtonContainer>
                <RoundButton
                  iconName={"googleplus"}
                  onClick={this.onGoogleSignin}
                />
              </RoundButtonContainer>
            </SocialConatiner> */}
          </FormContainer>
        </MainContainer>
        <Loading loading={loading} />
        {/* </ImageBackground> */}
      </KeyboardAwareScrollView>
    );
  }
}
function mapDispatchToProps(dispatch) {
  return bindActionCreators({ loginAction, socialLogin }, dispatch);
}

const mapStateToProps = (state) => {
  return {
    loading: state.userReducer.loading,
    error: state.userReducer.error,
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(LoginScreen);
