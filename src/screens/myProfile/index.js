import React, { useEffect, useState, useRef } from "react";
import { StyleSheet, ScrollView, View, SafeAreaView } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import Toast, { DURATION } from "react-native-easy-toast";

import { LogoHeader, StepProgress, Loading } from "../../components";
import { CarSize, PersonalInfo, Place, Time } from "../../components/myProfile";
import { StyledProgressContainer, StyledFormContainer } from "./style";
import {
  validateCarSizeInfo,
  validatePersonalInfo,
  validatePlaceInfo,
  validateTimeInfo,
} from "../../lib/helperFunctions";
import NavigationService from "../../lib/navigationService";
import {
  ownerUpdateAction,
  getLoggedInOwnerAction,
} from "../ownerLogin/action";
import theme from "../../theme";

const MyProfile = ({ navigation }) => {
  let dispatch = useDispatch();
  const containerScroll = useRef(null);

  let [currentPosition, setCurrentPosition] = useState(
    navigation.getParam("index") < 3 ? navigation.getParam("index") : 0
  );
  let [toastRef, setToastRef] = useState("");

  const { ownerDetail, loading, error, success } = useSelector((state) => ({
    ownerDetail: state.ownerReducer.userDetail,
    loading: state.ownerReducer.loading,
    error: state.ownerReducer.error,
    success: state.ownerReducer.success,
  }));

  useEffect(() => {
    dispatch(getLoggedInOwnerAction());
  }, []);

  useEffect(() => {
    if (error !== "") {
      this.toast.show(error.toString(), 2000);
    }
  }, [error]);

  useEffect(() => {
    if (success !== "") {
      this.toast.show(success.toString(), 2000);
    }
  }, [success]);

  const onStepPress = (index) => {
    setCurrentPosition(index);
  };

  const onNextPress = () => {
    setTimeout(() => {
      containerScroll.current.scrollTo({ x: 0, y: 0, animated: true });
    }, 50);

    if (currentPosition < 2) {
      setCurrentPosition(currentPosition + 1);
    } else {
      const { isValidPersonalInfo, personalInfoErrorMessage } =
        validatePersonalInfo(ownerDetail);
      const { isValidPlaceInfo, placeInfoErrorMessage } =
        validatePlaceInfo(ownerDetail);
      const { isValidCarSizeInfo, carSizeErrorMessage } =
        validateCarSizeInfo(ownerDetail);

      if (!isValidPersonalInfo) {
        setCurrentPosition(0);
        this.toast.show(personalInfoErrorMessage, 2000);
      } else if (!isValidPlaceInfo) {
        setCurrentPosition(1);
        this.toast.show(placeInfoErrorMessage, 2000);
      } else if (!isValidCarSizeInfo) {
        setCurrentPosition(2);
        this.toast.show(carSizeErrorMessage, 2000);
      } else {
        const files = [];
        if (
          ownerDetail.licenseImageSourcePreview &&
          ownerDetail.licenseImageSourcePreview.type
        ) {
          const { uri, fileName, type } = ownerDetail.licenseImageSourcePreview;
          const licenseFile = {
            uri,
            name: uri.substring(uri.lastIndexOf("/") + 1),
            type,
          };

          files.push({ license: licenseFile });
        }
        if (
          ownerDetail.addressImageSourcePreview &&
          ownerDetail.addressImageSourcePreview.type
        ) {
          const { uri, fileName, type } = ownerDetail.addressImageSourcePreview;
          const addressFile = {
            uri,
            name: uri.substring(uri.lastIndexOf("/") + 1),
            type,
          };
          files.push({ address: addressFile });
        }

        let submitData = {
          _id: ownerDetail?._id,
          address: ownerDetail?.address,
          allocation: ownerDetail?.allocation,
          carSize: ownerDetail?.carSize,
          city: ownerDetail?.city,
          country: ownerDetail?.country,
          email: ownerDetail?.email,
          endTime: ownerDetail.endTime ? ownerDetail.endTime : "",
          fname: ownerDetail?.fname,
          hourlyRate: ownerDetail.hourlyRate
            ? Number(ownerDetail?.hourlyRate)
            : "",
          lname: ownerDetail?.lname,
          location: ownerDetail?.location,
          parkingSpace: ownerDetail?.parkingSpace,
          phoneNumber: ownerDetail?.phoneNumber,
          startTime: ownerDetail.startTime ? ownerDetail.startTime : "",
          state: ownerDetail?.state,
          username: ownerDetail?.username,
          zipCode: ownerDetail?.zipCode,
        };
        dispatch(ownerUpdateAction(submitData, files));
      }
    }
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Toast
        ref={(toast) => {
          this.toast = toast;
          setToastRef(toast);
        }}
        position={"top"}
        textStyle={{
          color: theme.colors.white,
          fontFamily: theme.fontFamily.regular,
          fontSize: theme.fontSize.verySmall,
        }}
      />

      <LogoHeader
        label={
          Object.keys(ownerDetail).length > 0
            ? `${ownerDetail?.fname} ${ownerDetail?.lname}`
            : null
        }
        onBackPress={() => NavigationService.navigate("OwnerDashboard")}
      />
      <ScrollView style={{ flex: 1 }} ref={containerScroll}>
        <View style={{ paddingBottom: 10 }}>
          <StyledProgressContainer>
            <StepProgress
              currentPosition={currentPosition}
              onPress={onStepPress}
            />
          </StyledProgressContainer>
          <StyledFormContainer>
            {currentPosition === 0 && (
              <PersonalInfo onNextPress={onNextPress} toast={toastRef} />
            )}
            {currentPosition === 1 && (
              <Place onNextPress={onNextPress} toast={toastRef} />
            )}
            {currentPosition === 2 && (
              <CarSize onNextPress={onNextPress} toast={toastRef} />
            )}
          </StyledFormContainer>
        </View>
      </ScrollView>
      <Loading loading={loading} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  button: {
    marginVertical: 10,
  },
});

export default MyProfile;
