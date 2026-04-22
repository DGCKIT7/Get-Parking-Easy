import React, { useState, useEffect } from "react";
import { StyleSheet } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import Toast, { DURATION } from "react-native-easy-toast";

import {
  LogoHeader,
  NewButton,
  Loading,
  OwnerProfileInput,
} from "../../components";
import { StyledContentContainer, StyledMainContainer } from "./style";

import NavigationService from "../../lib/navigationService";
import { ownerChangePasswordAction } from "./action";
import theme from "../../theme";

const OwnerChangePassword = () => {
  let dispatch = useDispatch();
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const { loading, error, success } = useSelector((state) => ({
    loading: state.ownerChangePasswordReducer.loading,
    error: state.ownerChangePasswordReducer.error,
    success: state.ownerChangePasswordReducer.success,
  }));

  useEffect(() => {
    if (error !== "") {
      this.toast.show(error.toString(), 2000);
    }
  }, [error]);

  useEffect(() => {
    if (success !== "") {
      this.toast.show(success.toString(), 2000);
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
    }
  }, [success]);

  const handleSubmit = () => {
    if (!oldPassword) {
      this.toast.show("Please enter old password");
    } else if (!newPassword) {
      this.toast.show("Please enter new password");
    } else if (!confirmPassword) {
      this.toast.show("Please enter confirm password");
    } else if (newPassword !== confirmPassword) {
      this.toast.show("Password does not match");
    } else {
      let data = { password: newPassword, oldPassword: oldPassword };
      dispatch(ownerChangePasswordAction(data));
    }
  };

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
        label="Change Password"
        onBackPress={() => NavigationService.navigate("OwnerDashboard")}
      />
      <StyledContentContainer>
        <OwnerProfileInput
          label="Old password"
          required
          secureTextEntry={true}
          value={oldPassword}
          onChangeText={(text) => setOldPassword(text)}
        />
        <OwnerProfileInput
          label="New password"
          required
          secureTextEntry={true}
          value={newPassword}
          onChangeText={(text) => setNewPassword(text)}
        />
        <OwnerProfileInput
          label="Confirm password"
          required
          secureTextEntry={true}
          value={confirmPassword}
          onChangeText={(text) => setConfirmPassword(text)}
        />

        <NewButton
          buttonText="SUBMIT"
          onPress={() => handleSubmit()}
          containerStyle={styles.submitButton}
        />
        <NewButton
          buttonText="CANCEL"
          background="#A6A6A7"
          containerStyle={styles.cancelButton}
          border="#fff"
          onPress={() => NavigationService.navigate("OwnerDashboard")}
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
});

export default OwnerChangePassword;
