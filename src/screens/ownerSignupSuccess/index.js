import React from "react";
import { Image, View, StyleSheet, TouchableOpacity } from "react-native";

import { Label, LogoHeader, NewButton } from "../../components";
import { Constants } from "../../lib/constants";
import theme from "../../theme";
import {
  StyledMainContainer,
  StyledBodyContainer,
  StyledLabelContainer,
} from "./style";
import NavigationService from "../../lib/navigationService";
import AsyncStorage from "@react-native-community/async-storage";

const OwnerSignupSuccess = () => {
  const onDone = async () => {
    let token = await AsyncStorage.getItem("ownerToken");
    if (token && token !== "") {
      NavigationService.reset("TimeSlot");
    } else {
      NavigationService.reset("OwnerLogin");
    }
  };

  const onEmail = () => {
    Linking.openURL(`mailto:${Constants.SUPPORT_EMAIL}`);
  };

  return (
    <StyledMainContainer>
      <LogoHeader onBackPress={onDone} />
      <StyledBodyContainer contentContainerStyle={{ alignItems: "center" }}>
        <View style={styles.imageView}>
          <Image
            source={require("../../../assets/Ellipse.png")}
            style={styles.ellipseImage}
            resizeMode="contain"
          />
          <Image
            source={require("../../../assets/right.png")}
            style={styles.rightImage}
            resizeMode="contain"
          />
        </View>
        <StyledLabelContainer>
          <Label
            text="You are registered successfully, "
            color={theme.colors.black}
            fontSize={theme.fontSize.normal}
            fontFamily={theme.fontFamily.regular}
          />
          <Label
            text="check your email."
            color={theme.colors.black}
            fontSize={theme.fontSize.normal}
            fontFamily={theme.fontFamily.regular}
          />
          <Label
            text="Please add time slot to rent out parking space."
            color={theme.colors.black}
            fontSize={theme.fontSize.normalSmall}
            fontFamily={theme.fontFamily.regular}
            top="20"
          />
        </StyledLabelContainer>
        <NewButton buttonText="DONE" onPress={onDone} />
        <View style={styles.questionsView}>
          <Label
            text="Questions? Email us at"
            color={theme.colors.black}
            fontSize={theme.fontSize.verySmall}
            fontFamily={theme.fontFamily.regular}
            style={styles.questionsLabel}
          />
          <TouchableOpacity onPress={onEmail}>
            <Label
              text={Constants.SUPPORT_EMAIL}
              color={theme.colors.skyBlue}
              fontSize={theme.fontSize.verySmall}
              fontFamily={theme.fontFamily.regular}
              style={styles.questionsLabel}
            />
          </TouchableOpacity>
        </View>
      </StyledBodyContainer>
    </StyledMainContainer>
  );
};

const styles = StyleSheet.create({
  imageView: {
    paddingVertical: 50,
  },
  ellipseImage: {
    height: 100,
    width: 100,
  },
  rightImage: {
    height: 70,
    width: 70,
    position: "absolute",
    top: 55,
    left: 35,
  },
  questionsView: {
    display: "flex",
    flexDirection: "row",
  },
  questionsLabel: {
    marginTop: 10,
    marginRight: 5,
  },
});

export default OwnerSignupSuccess;
