import React, { Component } from "react";
import {
  TouchableOpacity,
  Modal,
  View,
  ScrollView,
  Text,
  SafeAreaView,
  ImageBackground,
} from "react-native";
import AsyncStorage from "@react-native-community/async-storage";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import Toast, { DURATION } from "react-native-easy-toast";
import {
  Button,
  Label,
  CustomIcon,
  Loading,
  TermsAndConditions,
} from "../../components";
import theme from "../../theme";
import { tAndCAction } from "../signup/action";
import {
  ContainContainer,
  ScreenNameContainer,
  BackButtonContainer,
  Header,
  HeaderContent,
  MainContainer,
} from "./style";

class TermsAndConditionScreen extends Component {
  static navigationOptions = {
    header: null,
  };
  componentDidMount() {
    this.props.tAndCAction({ contentType: "termsConditions" });
  }

  onClose = () => {
    this.props.navigation.closeDrawer();
  };

  render() {
    const { tAndCContent, loading, error } = this.props;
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
                    text="Terms and Conditions"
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
          {tAndCContent ? (
            <TermsAndConditions content={tAndCContent} showHeader={false} />
          ) : !loading ? (
            <Label
              text="No data found"
              fontSize={theme.fontSize.normal}
              color={theme.colors.black}
              fontFamily={theme.fontFamily.regular}
              style={{ textAlign: "center" }}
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
      tAndCAction,
    },
    dispatch
  );
}

const mapStateToProps = (state) => {
  return {
    loading: state.signUpReducer.loading,
    error: state.signUpReducer.error,
    tAndCContent: state.signUpReducer.tAndCContent,
  };
};

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(TermsAndConditionScreen);
