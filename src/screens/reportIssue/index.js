import React, { useState, useEffect } from "react";
import { StyleSheet, Dimensions } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import Toast, { DURATION } from "react-native-easy-toast";

import { LogoHeader, NewButton, Loading } from "../../components";
import {
  StyledContentContainer,
  StyledMainContainer,
  StyledTextInput,
} from "./style";
import { submitReportAction } from "./action";

import NavigationService from "../../lib/navigationService";
import theme from "../../theme";
const height = Dimensions.get("window").height;

const ReportIssue = ({ navigation }) => {
  let dispatch = useDispatch();
  let driverId = navigation.getParam("driverId");

  let [message, setMessage] = useState("");

  const { loading, success, error } = useSelector((state) => ({
    loading: state.submitReportReducer.loading,
    error: state.submitReportReducer.error,
    success: state.submitReportReducer.success,
  }));

  const handleSubmit = () => {
    if (message.trim() === "") {
      this.toast.show("Please enter message", 2000);
    } else {
      // console.log(driverId);
      dispatch(submitReportAction({ driverId, message }));
    }
  };

  useEffect(() => {
    if (error !== "") {
      this.toast.show(error.toString(), 2000);
    }
  }, [error]);

  useEffect(() => {
    if (success !== "") {
      this.toast.show(success, 2000);
      setMessage("");
    }
  }, [success]);

  return (
    <StyledMainContainer>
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

      <LogoHeader
        label="Report to issue"
        onBackPress={() => NavigationService.navigate("Drivers")}
      />
      <StyledContentContainer>
        <StyledTextInput
          multiline={true}
          placeholder="Type your text"
          style={styles.inputStyle}
          onChangeText={(text) => setMessage(text)}
          value={message}
        />

        <NewButton
          buttonText="SUBMIT"
          // background="#46AFF4"
          onPress={() => handleSubmit()}
          containerStyle={styles.submitButton}
        />
        <NewButton
          buttonText="CANCEL"
          background="#A6A6A7"
          containerStyle={styles.cancelButton}
          border="#fff"
          onPress={() => NavigationService.navigate("Drivers")}
        />
      </StyledContentContainer>
      <Loading loading={loading} />
    </StyledMainContainer>
  );
};

const styles = StyleSheet.create({
  submitButton: {
    marginTop: 30,
  },
  cancelButton: {
    marginVertical: 10,
  },
  inputStyle: {
    height: height - 360,
  },
});

export default ReportIssue;
