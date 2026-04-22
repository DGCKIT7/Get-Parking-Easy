import React, { Component } from "react";
import { SafeAreaView, Linking, Platform, ImageBackground } from "react-native";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import Toast, { DURATION } from "react-native-easy-toast";
import HTML from "react-native-render-html";

import { Button, Label, CustomIcon, Loading } from "../../components";
import theme from "../../theme";
import { helpAction } from "./action";
import {
  ContainContainer,
  ScreenNameContainer,
  BackButtonContainer,
  Header,
  MainContainer,
  TextContainer,
  ButtonContainer,
  ButtonWrapper,
  HeaderContent,
} from "./style";
import { Constants } from "../../lib/constants";

class HelpScreen extends Component {
  static navigationOptions = {
    header: null,
  };
  componentDidMount() {
    this.props.helpAction({ contentType: "help" });
  }

  onClose = () => {
    this.props.navigation.closeDrawer();
  };

  onCall = () => {
    Linking.openURL(`tel:${Constants.PHONE_NUMBER}`);
  };
  onText = () => {
    Linking.openURL(`sms:${Constants.PHONE_NUMBER}`);
  };

  onEmail = () => {
    Linking.openURL(`mailto:${Constants.SUPPORT_EMAIL}`);
  };

  render() {
    const { helpContent, loading, error } = this.props;
    if (error) {
      this.toast.show(error.toString(), 5000);
    }
    return (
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
        <SafeAreaView style={{ backgroundColor: theme.colors.skyBlue }}>
          <Header>
            <ImageBackground
              source={require("../../../assets/header_bg.png")}
              style={{ flex: 1 }}
              resizeMode="cover"
            >
              <HeaderContent>
                <BackButtonContainer
                  onPress={() => this.props.navigation.goBack()}
                >
                  <CustomIcon name="back" />
                </BackButtonContainer>
                <ScreenNameContainer>
                  <Label
                    text="Help"
                    fontSize={theme.fontSize.normal}
                    color={theme.colors.white}
                    fontFamily={theme.fontFamily.regular}
                  />
                </ScreenNameContainer>
              </HeaderContent>
            </ImageBackground>
          </Header>
        </SafeAreaView>
        <ContainContainer showsVerticalScrollIndicator={false}>
          <TextContainer>
            <Label
              fontSize={theme.fontSize.normal}
              fontFamily={theme.fontFamily.regular}
              text={
                "Getparkingeasy support team is available to help you with any issues or questions you may have."
              }
              color={theme.colors.textBlackColor}
            />
            <Label
              text={
                "Contact us via any options below and we will get back to you soon."
              }
              fontSize={theme.fontSize.normal}
              fontFamily={theme.fontFamily.regular}
              style={{ paddingTop: 5 }}
              color={theme.colors.textBlackColor}
            />
          </TextContainer>

          <ButtonContainer>
            <Button
              text="Text us"
              background={theme.colors.buttonBlueColor}
              color={theme.colors.white}
              clicked={this.onText}
              borderRadius={10}
              width={150}
            />
            <ButtonWrapper>
              <Button
                text="Call us"
                background={theme.colors.buttonBlueColor}
                color={theme.colors.white}
                clicked={this.onCall}
                borderRadius={10}
                width={150}
              />
            </ButtonWrapper>
            <ButtonWrapper>
              <Button
                text="Email us"
                background={theme.colors.buttonBlueColor}
                color={theme.colors.white}
                clicked={this.onEmail}
                borderRadius={10}
                width={150}
              />
            </ButtonWrapper>
          </ButtonContainer>
        </ContainContainer>
        <Loading loading={loading} />
      </MainContainer>
    );
  }
}

function mapDispatchToProps(dispatch) {
  return bindActionCreators(
    {
      helpAction,
    },
    dispatch
  );
}

const mapStateToProps = (state) => {
  return {
    loading: state.helpReducer.loading,
    error: state.helpReducer.error,
    helpContent: state.helpReducer.helpContent,
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(HelpScreen);
