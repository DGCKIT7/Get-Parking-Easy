import React, { useEffect } from "react";
import { Image, StyleSheet, ImageBackground } from "react-native";
import { StyledMainContainer, StyledBodyContainer } from "./style";
import SplashScreen from "react-native-splash-screen";
import AsyncStorage from "@react-native-community/async-storage";
import dynamicLinks from "@react-native-firebase/dynamic-links";

import { NewButton, Label } from "../../components";
import theme from "../../theme";
import NavigationService from "../../lib/navigationService";

const SelectAccount = () => {
  useEffect(() => {
    SplashScreen.hide();
    dynamicLinks()
      .getInitialLink()
      .then(async (link) => {
        if (
          link &&
          link.url === "https://www.getparkingeasy.net/admin/owner/bank-details"
        ) {
          const token = await AsyncStorage.getItem("ownerToken");
          if (token) {
            NavigationService.reset("OwnerDashboard");
          }
        }
      });
  }, []);

  const handleOwnerPress = async () => {
    let routeName = "OwnerLogin";
    const token = await AsyncStorage.getItem("ownerToken");
    const access_token = await AsyncStorage.getItem("access_token");

    AsyncStorage.setItem("accountType", "Owner");

    if ((access_token && access_token !== null) || (token && token !== null)) {
      routeName = "OwnerDashboard";
      // dispatch(getLoggedInOwnerAction());
    }
    NavigationService.reset(routeName);
  };

  const handleDriverPress = async () => {
    AsyncStorage.setItem("accountType", "Driver");
    NavigationService.navigate("Loading");
  };

  return (
    <>
      <StyledMainContainer>
        <ImageBackground
          source={require("../../../assets/select_account_bg.png")}
          style={styles.backgroundImage}
        >
          <StyledBodyContainer contentContainerStyle={{ alignItems: "center" }}>
            <Image
              source={require("../../../assets/medium_logo.png")}
              style={styles.image}
              resizeMode="contain"
            />
            <Label
              text="Select your Account"
              color={theme.colors.white}
              fontSize={theme.fontSize.medium}
              fontFamily={theme.fontFamily.regular}
              style={styles.label}
            />
            <NewButton
              icon={require("../../../assets/landlord.png")}
              buttonText="Home Owner"
              containerStyle={styles.ownerButton}
              border={theme.colors.white}
              onPress={handleOwnerPress}
              height="55"
              background="#49B3F3"
            />

            <NewButton
              icon={require("../../../assets/seatbelt-white.png")}
              buttonText="Driver"
              containerStyle={styles.driverButton}
              border={theme.colors.white}
              onPress={handleDriverPress}
              height="55"
              background="#49B3F3"
            />
          </StyledBodyContainer>
        </ImageBackground>
      </StyledMainContainer>
    </>
  );
};

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    resizeMode: "cover",
  },
  image: {
    height: 110,
    width: 110,
    marginBottom: 20,
  },
  label: {
    marginBottom: 35,
  },
  ownerButton: {
    marginBottom: 20,
  },
  driverButton: {
    marginBottom: 15,
  },
});

export default SelectAccount;
