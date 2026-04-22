import React from "react";
import { StatusBar, Platform, SafeAreaView } from "react-native";
import { Provider } from "react-redux";
import store from "./store";
import NavigationService from "./lib/navigationService";
import MainContainer from "./navigation/mainContainer";
import theme from "./theme";
import { ActionSheetProvider } from "@expo/react-native-action-sheet";

export default function ParkingApp() {
  return (
    <ActionSheetProvider>
      <Provider store={store}>
        {Platform.OS === "android" && (
          <StatusBar
            barStyle={"light-content"}
            translucent={true}
            backgroundColor={theme.colors.skyBlue}
          />
        )}
        <SafeAreaView
          style={{
            flex: 1,
            marginTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
            backgroundColor: theme.colors.skyBlue,
          }}
        >
          <MainContainer
            ref={(navigatorRef) => {
              NavigationService.setTopLevelNavigator(navigatorRef);
            }}
          />
        </SafeAreaView>
      </Provider>
    </ActionSheetProvider>
  );
}
