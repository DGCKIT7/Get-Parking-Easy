import React from "react";
import { ImageBackground, SafeAreaView } from "react-native";
import OwnerContainer from "../../components/ownerContainer";
import theme from "../../theme";
import { Label, CustomIcon } from "../../components";

import {
  ScreenNameContainer,
  BackButtonContainer,
  Header,
  HeaderContent,
} from "./style";

export default function index(props) {
  const navigationOptions = {
    header: null,
  };
  let selectedOwner = props.navigation.getParam("selectedOwner");
  return (
    <>
      <SafeAreaView style={{ backgroundColor: theme.colors.skyBlue }}>
        <Header>
          <ImageBackground
            source={require("../../../assets/header_bg.png")}
            style={{ flex: 1 }}
            resizeMode="cover"
          >
            <HeaderContent>
              <BackButtonContainer onPress={() => props.navigation.goBack()}>
                <CustomIcon name="back" />
              </BackButtonContainer>
              <ScreenNameContainer>
                <Label
                  text="Owner Profile"
                  fontSize={theme.fontSize.normal}
                  color={theme.colors.white}
                  fontFamily={theme.fontFamily.regular}
                />
              </ScreenNameContainer>
            </HeaderContent>
          </ImageBackground>
        </Header>
      </SafeAreaView>
      <OwnerContainer
        selectedOwner={selectedOwner}
        ownerProfileHandler={() => {}}
      />
    </>
  );
}
