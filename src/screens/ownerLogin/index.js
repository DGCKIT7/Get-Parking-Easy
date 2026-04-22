import React, { useEffect, useState, useRef } from "react";
import {
  Image,
  StyleSheet,
  ImageBackground,
  Dimensions,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import Toast, { DURATION } from "react-native-easy-toast";
import { useDispatch, useSelector } from "react-redux";
import { KeyboardAwareScrollView } from "@codler/react-native-keyboard-aware-scroll-view";

import {
  StyledMainContainer,
  StyledContentContainer,
  StyledHeaderContainer,
  StyledBodyContainer,
  StyledFooterContainer,
  StyledInputContainer,
  StyledLabelsContainer,
  StyledRememberMe,
  StyledForgotPassword,
  StyledLogoContainer,
} from "./style";
import {
  Label,
  IconInput,
  NewButton,
  Loading,
  CustomIcon,
} from "../../components";
import theme from "../../theme";
import NavigationService from "../../lib/navigationService";
import { ownerLoginAction } from "./action";

const { height } = Dimensions.get("window");

const OwnerLogin = () => {
  let dispatch = useDispatch();
  const toast = useRef(null);
  const [username, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [hidePassword, setHidePassword] = useState(true);

  const { loading, error } = useSelector((state) => ({
    loading: state.ownerReducer.loading,
    error: state.ownerReducer.error,
  }));

  const onLogin = () => {
    if (!username) {
      toast.current.show("Please enter username", 2000);
    } else if (!password) {
      toast.current.show("Please enter password", 2000);
    } else {
      dispatch(ownerLoginAction({ username: username, password: password }));
    }
  };

  const onSignup = () => {
    NavigationService.navigate("OwnerSignup");
  };

  useEffect(() => {
    if (error !== "") {
      toast.current.show(error.toString(), 2000);
    }
  }, [error]);

  return (
    <KeyboardAwareScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        flex: 1,
      }}
    >
      <ImageBackground
        source={require("../../../assets/gradient-bg.png")}
        style={styles.backgroundImage}
      >
        <StyledMainContainer>
          <Toast
            // ref={(toast) => {
            //   this.toast = toast;
            // }}
            ref={toast}
            position={"top"}
            style={{ height: "auto" }}
            textStyle={{
              color: theme.colors.white,
              fontFamily: theme.fontFamily.regular,
              fontSize: theme.fontSize.verySmall,
            }}
          />

          <StyledContentContainer>
            <StyledHeaderContainer>
              <TouchableOpacity
                style={{
                  position: "absolute",
                  top: 30,
                  left: 0,
                }}
                onPress={() => NavigationService.navigate("SelectAccount")}
              >
                <CustomIcon name="left-arrow" color={theme.colors.white} />
              </TouchableOpacity>
              <StyledLogoContainer>
                <Image
                  source={require("../../../assets/medium_logo.png")}
                  style={styles.image}
                  resizeMode="contain"
                />
              </StyledLogoContainer>
              <Label
                text="Log In as Home Owner"
                color={theme.colors.white}
                fontSize={theme.fontSize.medium}
                fontFamily={theme.fontFamily.regular}
              />
              <Label
                text="Please login to continue using our app"
                color={theme.colors.labelDarkColor}
                fontSize={theme.fontSize.normalSmall}
                fontFamily={theme.fontFamily.regular}
              />
            </StyledHeaderContainer>

            <StyledBodyContainer>
              <StyledInputContainer>
                <IconInput
                  icon={require("../../../assets/email.png")}
                  onChangeText={(text) => setUserName(text)}
                  placeholder="Username"
                  value={username}
                />
                <IconInput
                  icon={require("../../../assets/password.png")}
                  type={hidePassword ? "password" : "text"}
                  onChangeText={(text) => setPassword(text)}
                  placeholder="Password"
                  value={password}
                  hidePassword={hidePassword}
                  onToggleEye={() => setHidePassword(!hidePassword)}
                  showEye={password === "" || password === null ? false : true}
                />
              </StyledInputContainer>

              <StyledLabelsContainer>
                <StyledRememberMe>
                  {/* <Image
                  source={require("../../../assets/right_mark.png")}
                  style={styles.rightImage}
                />
                <Label
                  text="Remember me"
                  color={theme.colors.white}
                  fontSize={theme.fontSize.normalSmall}
                  fontFamily={theme.fontFamily.regular}
                /> */}
                </StyledRememberMe>
                <StyledForgotPassword
                  onPress={() => NavigationService.navigate("ForgotPassword")}
                >
                  <Label
                    text="Forget Password?"
                    color={theme.colors.white}
                    fontSize={theme.fontSize.normalSmall}
                    fontFamily={theme.fontFamily.regular}
                  />
                </StyledForgotPassword>
              </StyledLabelsContainer>
            </StyledBodyContainer>

            <StyledFooterContainer>
              <NewButton
                buttonText="LOGIN"
                background={theme.colors.white}
                color={theme.colors.labelBlueColor}
                containerStyle={styles.loginButton}
                onPress={onLogin}
              />
              <NewButton
                buttonText="SIGN UP"
                onPress={onSignup}
                background="#49B3F3"
              />
            </StyledFooterContainer>
          </StyledContentContainer>
        </StyledMainContainer>
        <Loading loading={loading} />
      </ImageBackground>
    </KeyboardAwareScrollView>
  );
};

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    resizeMode: "cover",
  },
  image: {
    height: 90,
    width: 90,
  },
  loginButton: {
    marginBottom: 15,
  },
  rightImage: {
    height: 15,
    width: 15,
    marginRight: 5,
    marginTop: 6,
  },
});

export default OwnerLogin;
