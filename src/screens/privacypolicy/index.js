import React, { Component } from "react";
import { SafeAreaView, Linking, Platform, ImageBackground } from "react-native";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import Toast, { DURATION } from "react-native-easy-toast";
import HTML from "react-native-render-html";

import { Label, CustomIcon, Loading } from "../../components";
import theme from "../../theme";
import { privacyPolicyAction } from "./action";
import {
  ContainContainer,
  ScreenNameContainer,
  BackButtonContainer,
  Header,
  MainContainer,
  TextContainer,
  HeaderContent,
} from "./style";

class PrivacyPolicyScreen extends Component {
  static navigationOptions = {
    header: null,
  };
  componentDidMount() {
    this.props.privacyPolicyAction({ contentType: "PrivacyPolicy" });
  }

  onClose = () => {
    this.props.navigation.closeDrawer();
  };

  onCall = () => {
    let phoneNumber = "";

    if (Platform.OS === "android") {
      phoneNumber = "tel:${+(917) 979-3904}";
    } else {
      phoneNumber = "telprompt:${+(917) 979-3904}";
    }

    Linking.openURL(phoneNumber);
  };
  onText = () => {
    let phoneNumber = "+(917) 979-3904";

    Linking.openURL("sms:" + phoneNumber);
  };

  onEmail = () => {
    Linking.openURL("mailto:support@getparkingeasy.com");
  };

  render() {
    const { content, loading, error } = this.props;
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
                    text="Privacy Policy"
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
          {content ? (
            <HTML
              html={content}
              tagsStyles={{ p: { marginTop: 20, marginBottom: 0 } }}
            />
          ) : null}
        </ContainContainer>
        <Loading loading={loading} />
      </MainContainer>
    );
  }
}

function mapDispatchToProps(dispatch) {
  return bindActionCreators(
    {
      privacyPolicyAction,
    },
    dispatch
  );
}

const mapStateToProps = (state) => {
  return {
    loading: state.privacyPolicyReducer.loading,
    error: state.privacyPolicyReducer.error,
    content: state.privacyPolicyReducer.privacyPolicyContent,
  };
};

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(PrivacyPolicyScreen);
