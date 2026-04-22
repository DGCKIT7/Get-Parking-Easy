import React, { Component } from "react";
import { StackActions, NavigationActions } from "react-navigation";
import AsyncStorage from "@react-native-community/async-storage";
import { Loading } from "../../components";
import { View, Text, Image, StyleSheet, SafeAreaView } from "react-native";
import AppIntroSlider from "react-native-app-intro-slider";
import theme from "../../theme";
import SplashScreen from "react-native-splash-screen";
class LoadingScreen extends Component {
  static navigationOptions = {
    header: null,
  };

  state = {
    showIntroApp: true,
  };

  componentDidMount = async () => {
    SplashScreen.hide();
    let appIntro = await AsyncStorage.getItem("first_time");
    this.setState({ showIntroApp: !!appIntro }, () => {
      if (this.state.showIntroApp) {
        this.appState();
      }
    });
  };

  appState = async () => {
    const token = await AsyncStorage.getItem("token");
    const access_token = await AsyncStorage.getItem("access_token");
    const haveLicense = await AsyncStorage.getItem("haveLicense");
    const accountType = await AsyncStorage.getItem("accountType");
    if (
      (access_token && access_token !== null) ||
      (token && token !== null && accountType === "Driver")
    ) {
      if (haveLicense === null || haveLicense === "false") {
        routeName = "DriverLicense";
      } else {
        routeName = "Map";
      }
    } else {
      routeName = "Login";
    }
    this.props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        key: null,
        actions: [NavigationActions.navigate({ routeName })],
        // actions: [NavigationActions.navigate({ routeName: "SelectAccount" })],
      })
    );
  };

  _onDone = () => {
    AsyncStorage.setItem("first_time", "true").then(() => {
      this.setState({ showIntroApp: true });
      this.appState();
    });
  };

  _renderItem = ({ item }) => (
    <View style={[styles.mainContent]}>
      <Image source={item.image} style={styles.image} resizeMode="contain" />
      <View style={styles.textView}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.text}>{item.text}</Text>
      </View>
    </View>
  );

  render() {
    const slides = [
      {
        key: "somethun",
        title: "Select Location",
        text: "Select location of parking space available on the map.",
        image: require("../../assets/new-logo.png"),
      },
      {
        key: "somethun-dos",
        title: "Select Time Slot",
        text: "Select available time slot for parking space.",
        image: require("../../assets/timeSlot.png"),
      },
      {
        key: "somethun1",
        title: "Get Directions",
        text: "Open the map to see path to reach the parking space.",
        image: require("../../assets/map.png"),
      },
      {
        key: "somethun2",
        title: "Check In & Check Out",
        text: "Check in when you reach to the parking space. Check out when you leave the parking space.",
        image: require("../../assets/checkIn.png"),
      },
      {
        key: "somethun3",
        title: "Payment",
        text: "Pay the amount displayed on the screen while check out.",
        image: require("../../assets/payment.png"),
      },
    ];
    if (!this.state.showIntroApp) {
      return (
        <SafeAreaView style={{ flex: 1, backgroundColor: "red" }}>
          <AppIntroSlider
            bottomButton
            buttonTextStyle={styles.buttonText}
            buttonStyle={styles.button}
            renderItem={this._renderItem}
            activeDotStyle={{ backgroundColor: theme.colors.skyBlue }}
            slides={slides}
            onDone={this._onDone}
          />
        </SafeAreaView>
      );
    } else {
      return <Loading loading={true} />;
    }
  }
}

const styles = StyleSheet.create({
  mainContent: {
    flex: 1,
    alignItems: "center",
    justifyContent: "space-around",
    backgroundColor: theme.colors.white,
  },
  text: {
    color: theme.colors.labelColor,
    backgroundColor: "transparent",
    textAlign: "center",
    fontSize: 16,
    paddingHorizontal: 25,
    marginVertical: 10,
    fontFamily: theme.fontFamily.regular,
  },
  title: {
    fontSize: 22,
    color: theme.colors.labelColor,
    backgroundColor: "transparent",
    textAlign: "center",
    fontFamily: theme.fontFamily.bold,
  },
  image: { height: 150, width: 150, marginTop: 20 },
  textView: { marginBottom: 50 },
  button: {
    backgroundColor: theme.colors.skyBlue,
    elevation: 3,
    borderRadius: 5,
  },
  buttonText: {
    color: theme.colors.white,
    fontFamily: theme.fontFamily.regular,
  },
});

export default LoadingScreen;
