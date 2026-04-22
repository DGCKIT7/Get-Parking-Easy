import React from "react";
import {
  Image,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
} from "react-native";
import { CustomIcon, Label } from "..";
import theme from "../../theme";
import { StyledMainContainer, StyledContentContainer } from "./style";

const LogoHeader = ({ label, onBackPress }) => {
  return (
    <StyledMainContainer style={{ height: label ? 160 : 130 }}>
      <ImageBackground
        source={require("../../../assets/header_bg.png")}
        style={styles.imageBackground}
      >
        <StyledContentContainer>
          <TouchableOpacity
            style={{ position: "absolute", top: 55, left: 15 }}
            onPress={onBackPress}
          >
            <CustomIcon name="left-arrow" color={theme.colors.white} />
          </TouchableOpacity>
          <Image
            source={require("../../../assets/medium_logo.png")}
            style={styles.image}
          />
          {label && (
            <Label
              color={theme.colors.white}
              text={label}
              fontSize={theme.fontSize.medium}
              top="0"
              style={{ marginBottom: 7 }}
            />
          )}
        </StyledContentContainer>
      </ImageBackground>
    </StyledMainContainer>
  );
};
const styles = StyleSheet.create({
  imageBackground: {
    flex: 1,
    resizeMode: "cover",
  },
  image: {
    height: 110,
    width: 110,
  },
});

export default LogoHeader;
