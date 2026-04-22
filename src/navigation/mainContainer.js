import React from "react";
import {
  createStackNavigator,
  createAppContainer,
  createDrawerNavigator,
} from "react-navigation";
import { Dimensions } from "react-native";
import {
  LoginScreen,
  MapScreen,
  SignupScreen,
  ForgotPasswordScreen,
  OtpScreen,
  ChangePasswordScreen,
  PaymentScreen,
  LoadingScreen,
  DriverLicenseScreen,
  DrawerScreen,
  TermsAndConditionScreen,
  ParkingHistory,
  ReviewOwnerScreen,
  OwnerProfile,
  HelpScreen,
  PrivacyPolicyScreen,
  OwnerLoginScreen,
  SelectAccountScreen,
  OwnerSignupScreen,
  OwnerSignupSuccessScreen,
  OwnerDashboardScreen,
  ReportIssueScreen,
  MyProfileScreen,
  DriversScreen,
  AddBankDetailsScreen,
  WithdrawFundsScreen,
  OwnerChangePasswordScreen,
  ComponentTestScreen,
  TimeSlotScreen,
  ReferralFundsScreen,
} from "../screens";
const { width } = Dimensions.get("window");
const MapScreenDrawer = createDrawerNavigator(
  {
    Map: (props) => {
      let screenProps = {
        ...{ stackNavigation: props.navigation },
        ...props.screenProps,
      };
      return <MapScreen {...props} screenProps={screenProps} />;
    },
  },
  {
    contentComponent: DrawerScreen,
    drawerPosition: "left",
    drawerWidth: width * 0.8,
    drawerType: "front",
    useNativeAnimations: false,
    drawerBackgroundColor: "#fff",
  }
);

const DashboardScreenDrawer = createDrawerNavigator(
  {
    OwnerDashboard: (props) => {
      let screenProps = {
        ...{ stackNavigation: props.navigation },
        ...props.screenProps,
      };

      return <OwnerDashboardScreen {...props} screenProps={screenProps} />;
    },
  },
  {
    contentComponent: DrawerScreen,
    drawerPosition: "left",
    drawerWidth: width * 0.8,
    drawerType: "front",
    useNativeAnimations: false,
    drawerBackgroundColor: "#fff",
  }
);

const MainStack = createStackNavigator(
  {
    SelectAccount: SelectAccountScreen,
    OwnerLogin: OwnerLoginScreen,
    OwnerSignup: OwnerSignupScreen,
    OwnerSignupSuccess: OwnerSignupSuccessScreen,
    OwnerDashboard: {
      screen: DashboardScreenDrawer,
      navigationOptions: () => {
        return {
          header: null,
        };
      },
    },

    MyProfile: MyProfileScreen,
    TimeSlot: TimeSlotScreen,
    Drivers: DriversScreen,
    ReportIssue: ReportIssueScreen,
    AddBankDetails: AddBankDetailsScreen,
    WithdrawFunds: WithdrawFundsScreen,
    ReferralFunds: ReferralFundsScreen,
    OwnerChangePassword: OwnerChangePasswordScreen,
    Login: LoginScreen,
    SignUp: SignupScreen,
    Map: {
      screen: MapScreenDrawer,
      navigationOptions: () => {
        return {
          header: null,
        };
      },
    },
    ComponentTest: ComponentTestScreen,
    ForgotPassword: ForgotPasswordScreen,
    OtpScreen: OtpScreen,
    ChangePassword: ChangePasswordScreen,
    Payment: PaymentScreen,
    Loading: LoadingScreen,
    DriverLicense: DriverLicenseScreen,
    TermsAndCondition: TermsAndConditionScreen,
    ParkingHistory: ParkingHistory,
    ReviewOwner: ReviewOwnerScreen,
    OwnerProfile,
    HelpScreen,
    PrivacyPolicyScreen,
  },
  {
    initialRouteName: "SelectAccount",
    // initialRouteName: "ComponentTest",
    // initialRouteName: "OwnerLogin",
    // initialRouteName: "OwnerSignup",
    // initialRouteName: "OwnerSignupSuccess",
    // initialRouteName: "OwnerDashboard",
    // initialRouteName: "MyProfile",
    // initialRouteName: "TimeSlot",
    // initialRouteName: "Drivers",
    // initialRouteName: "ReportIssue",
    // initialRouteName: "Loading",
    // initialRouteName: "AddBankDetails",
    // initialRouteName: "WithdrawFunds",
    // initialRouteName: "ReferralFunds",
    // initialRouteName: "OwnerChangePassword",

    // initialRouteName: "Login",
    // initialRouteName: "SignUp",
    // initialRouteName: "ParkingHistory",
    // initialRouteName: "HelpScreen",
    // initialRouteName: "Map",
    // initialRouteName: "TermsAndCondition",
    // initialRouteName: "PrivacyPolicyScreen",
    // initialRouteName: "ChangePassword",
    headerMode: "none",
  }
);

export default createAppContainer(MainStack);
