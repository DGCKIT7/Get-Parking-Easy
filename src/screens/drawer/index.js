import React, { Component } from "react";
import {
  View,
  ScrollView,
  SafeAreaView,
  Image,
  ImageBackground,
  TouchableOpacity,
} from "react-native";
import AsyncStorage from "@react-native-community/async-storage";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import Toast, { DURATION } from "react-native-easy-toast";
import {
  Collapse,
  CollapseHeader,
  CollapseBody,
} from "accordion-collapse-react-native";

import { Label, CustomIcon, HR } from "../../components";
import {
  MainContainer,
  LabelContainer,
  UserInfoContainer,
  ContentContainer,
  ChildLabelContainer,
  LabelContainerExpand,
  CloseContainer,
} from "./style";
import theme from "../../theme";
import NavigationService from "../../lib/navigationService";
import { driverItems, ownerItems } from "./drawerItems";
import { logoutAction } from "./action";
class DrawerScreen extends Component {
  state = {
    drawerItems: [],
    accountType: "",
  };

  constructor(props) {
    super(props);

    AsyncStorage.getItem("accountType").then((accountType) => {
      let tempArray = accountType === "Driver" ? driverItems : ownerItems;
      this.setState({
        drawerItems: tempArray,
        accountType: accountType,
      });
    });
  }

  onClose = () => {
    this.props.navigation.closeDrawer();
  };

  onLogout = () => {
    AsyncStorage.removeItem("access_token");
    AsyncStorage.removeItem("StripeCustomerId");

    this.props.navigation.closeDrawer();
    this.props.logoutAction();
    if (this.state.accountType === "Driver") {
      AsyncStorage.removeItem("token");
      AsyncStorage.removeItem("userId");
      AsyncStorage.removeItem("userName");
      NavigationService.reset("Login");
    } else {
      AsyncStorage.removeItem("ownerToken");
      AsyncStorage.removeItem("ownerId");
      AsyncStorage.removeItem("ownerName");
      AsyncStorage.removeItem("StripeOwnerId");
      NavigationService.reset("OwnerLogin");
    }
  };

  renderDrawerItemTitle = (item) => {
    return (
      <>
        <Image
          source={item.image}
          style={{
            height: 30,
            width: 30,
            marginRight: 10,
          }}
        />

        <Label
          text={item.text}
          color={theme.colors.white}
          fontSize={theme.fontSize.normal}
          fontFamily={theme.fontFamily.regular}
          top="0"
        />
      </>
    );
  };

  renderDrawerItemChildren = (item) => {
    return (
      <CollapseBody style={{ paddingTop: 5 }}>
        {item.children.map((child, index) => {
          return (
            <ChildLabelContainer
              key={index}
              onPress={() => {
                this.props.navigation.closeDrawer();
                this.props.navigation.navigate(item.navigateTo, {
                  index: index,
                });
              }}
            >
              <Label
                text={child.text}
                color={theme.colors.white}
                fontSize={theme.fontSize.midSmall}
                fontFamily={theme.fontFamily.regular}
                top="0"
              />
            </ChildLabelContainer>
          );
        })}
      </CollapseBody>
    );
  };

  render() {
    return (
      <MainContainer>
        <ImageBackground
          source={require("../../../assets/gradient-bg.png")}
          style={{ flex: 1, resizeMode: "cover" }}
        >
          <ContentContainer>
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
            <SafeAreaView style={{ flex: 1 }}>
              <ScrollView
                style={{ flex: 0.9 }}
                showsVerticalScrollIndicator={false}
              >
                <UserInfoContainer>
                  <View>
                    <Image
                      source={require("../../../assets/small_logo.png")}
                      style={{
                        height: 60,
                        width: 60,
                        marginLeft: -10,
                        padding: 0,
                      }}
                      resizeMode="contain"
                    />
                    <Label
                      text={
                        this.state.accountType === "Driver"
                          ? this.props.driverName
                          : this.props.ownerName
                      }
                      color={theme.colors.white}
                      fontSize={theme.fontSize.normal}
                      fontFamily={theme.fontFamily.regular}
                    />
                    <Label
                      text={this.state.accountType}
                      color={theme.colors.white}
                      fontSize={theme.fontSize.midSmall}
                      fontFamily={theme.fontFamily.regular}
                      style={{ marginBottom: 20 }}
                    />
                  </View>
                  <CloseContainer onPress={this.onClose}>
                    <CustomIcon name="close" color="#fff" />
                  </CloseContainer>
                </UserInfoContainer>
                <HR />

                {this.state.drawerItems.map((item, i) => {
                  if (item.children) {
                    return (
                      <Collapse key={i} style={{ paddingVertical: 10 }}>
                        <CollapseHeader>
                          <LabelContainerExpand>
                            {this.renderDrawerItemTitle(item)}
                          </LabelContainerExpand>
                        </CollapseHeader>
                        {this.renderDrawerItemChildren(item)}
                      </Collapse>
                    );
                  } else {
                    return (
                      <LabelContainer
                        key={i}
                        onPress={() => {
                          this.props.navigation.closeDrawer();
                          this.props.navigation.navigate(item.navigateTo);
                        }}
                      >
                        {this.renderDrawerItemTitle(item)}
                      </LabelContainer>
                    );
                  }
                })}
              </ScrollView>
              <View style={{ justifyContent: "flex-end", flex: 0.1 }}>
                <LabelContainer onPress={this.onLogout}>
                  <Image
                    source={require("../../../assets/log-out-white.png")}
                    style={{
                      height: 30,
                      width: 30,
                      marginRight: 10,
                    }}
                  />

                  <Label
                    text="Logout"
                    color={theme.colors.white}
                    fontSize={theme.fontSize.normal}
                    fontFamily={theme.fontFamily.regular}
                    top="0"
                  />
                </LabelContainer>
              </View>
            </SafeAreaView>
          </ContentContainer>
        </ImageBackground>
      </MainContainer>
    );
  }
}

function mapDispatchToProps(dispatch) {
  return bindActionCreators({ logoutAction }, dispatch);
}

const mapStateToProps = (state) => {
  return {
    ownerName: state.ownerReducer.ownerName,
    driverName: state.userReducer.driverName,
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(DrawerScreen);
