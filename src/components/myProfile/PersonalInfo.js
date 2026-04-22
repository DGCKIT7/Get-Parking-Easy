import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { View, Image, Dimensions } from "react-native";
import ImagePicker from "react-native-image-picker";

import { Label, NewButton, OwnerInput, OwnerProfileInput } from "../";
import { setOwnerDataAction } from "../../screens/ownerLogin/action";
import { validatePersonalInfo } from "../../lib/helperFunctions";
import theme from "../../theme";

const { width, height } = Dimensions.get("window");

const PersonalInfo = ({ onNextPress, toast }) => {
  let dispatch = useDispatch();

  const [data, setData] = useState({
    fname: "",
    lname: "",
    username: "",
    email: "",
    phoneNumber: "",
    licenseImageSourcePreview: "",
    addressImageSourcePreview: "",
    hourlyRate: "",
  });

  const [isApproved, setIsApproved] = useState(true);

  const { ownerDetail } = useSelector((state) => ({
    ownerDetail: state.ownerReducer.userDetail,
  }));

  useEffect(() => {
    setData({
      fname: ownerDetail?.fname ? ownerDetail.fname : "",
      lname: ownerDetail?.lname ? ownerDetail.lname : "",
      username: ownerDetail?.username ? ownerDetail.username : "",
      email: ownerDetail?.email ? ownerDetail.email : "",
      phoneNumber: ownerDetail?.phoneNumber
        ? ownerDetail.phoneNumber.toString()
        : "",
      licenseImageSource: ownerDetail?.licenseImageSource
        ? ownerDetail.licenseImageSource
        : "",
      addressImageSource: ownerDetail?.addressImageSource
        ? ownerDetail.addressImageSource
        : "",
      licenseImageSourcePreview: ownerDetail?.licenseImageSourcePreview
        ? ownerDetail.licenseImageSourcePreview
        : "",
      addressImageSourcePreview: ownerDetail?.addressImageSourcePreview
        ? ownerDetail.addressImageSourcePreview
        : "",
      hourlyRate: ownerDetail?.hourlyRate
        ? ownerDetail.hourlyRate.toString()
        : "",
    });
    if (typeof ownerDetail?.isApproved === "boolean") {
      setIsApproved(ownerDetail?.isApproved ? ownerDetail.isApproved : false);
    }
  }, [ownerDetail]);

  const onChangeHandler = (type, value) => {
    let tempData = { ...data };
    tempData[type] = value;
    setData(tempData);
    dispatch(setOwnerDataAction({ ...ownerDetail, ...tempData }));
  };

  const onSubmit = () => {
    const { isValidPersonalInfo, personalInfoErrorMessage } =
      validatePersonalInfo(data);

    if (!isValidPersonalInfo) {
      toast.show(personalInfoErrorMessage, 2000);
    } else {
      onNextPress();
    }
  };

  const selectLicensePhoto = () => {
    const options = {
      quality: 1.0,
      maxWidth: 500,
      maxHeight: 500,
      storageOptions: {
        skipBackup: true,
      },
    };

    ImagePicker.showImagePicker(options, (response) => {
      if (response.didCancel) {
        // this.toast.show("User cancelled photo picker", 2000);
      } else if (response.error) {
        toast.show(response.error, 2000);
      } else if (response.customButton) {
        // this.toast.show("User tapped custom button: ", response.customButton, 2000);
      } else {
        onChangeHandler("licenseImageSourcePreview", response);
      }
    });
  };

  const selectAddressPhoto = () => {
    const options = {
      quality: 1.0,
      maxWidth: 500,
      maxHeight: 500,
      storageOptions: {
        skipBackup: true,
      },
    };

    ImagePicker.showImagePicker(options, (response) => {
      if (response.didCancel) {
        // this.toast.show("User cancelled photo picker", 2000);
      } else if (response.error) {
        toast.show(response.error, 2000);
      } else if (response.customButton) {
        // this.toast.show("User tapped custom button: ", response.customButton, 2000);
      } else {
        onChangeHandler("addressImageSourcePreview", response);
      }
    });
  };

  return (
    <>
      <View style={{ marginHorizontal: 20 }}>
        {!isApproved ? (
          <Label
            text="Your profile is rejected. Untill your profile is approved your parking space will not be available for drivers to use. Please upload proper image of document(s) that verifies your address or rights to rent parking space."
            color="#E51515"
            fontSize={theme.fontSize.normalSmall}
            style={{ marginBottom: 15 }}
            top="0"
          />
        ) : null}

        <OwnerProfileInput
          label="First name"
          onChangeText={(text) => onChangeHandler("fname", text)}
          value={data?.fname}
          required
        />
        <OwnerProfileInput
          label="Last name"
          onChangeText={(text) => onChangeHandler("lname", text)}
          value={data?.lname}
          required
        />
        <OwnerProfileInput
          label="Username"
          onChangeText={(text) => onChangeHandler("username", text)}
          value={data?.username}
          required
          disabled
        />
        <OwnerProfileInput
          label="Email"
          keyboardType="email-address"
          onChangeText={(text) => onChangeHandler("email", text)}
          value={data?.email}
          required
        />
        <OwnerProfileInput
          label="Phone number"
          keyboardType="number-pad"
          maskValue="+1 ([000]) [000] [0000]"
          onChangeText={(formatted, extracted) =>
            onChangeHandler("phoneNumber", extracted)
          }
          value={data?.phoneNumber}
          required
        />

        <OwnerProfileInput
          label="Hourly rate"
          keyboardType="number-pad"
          value={data?.hourlyRate}
          onChangeText={(text) => onChangeHandler("hourlyRate", text)}
          required
        />

        <OwnerInput
          file
          onPress={selectLicensePhoto}
          label="Driver's License"
          border="#d7d7d7"
          required
          height={50}
        />

        {data?.licenseImageSourcePreview !== "" && (
          <View
            style={{
              alignItems: "center",
              marginBottom: 15,
            }}
          >
            <Image
              style={{
                width: width - 40,
                height: 227,
                borderRadius: 5,
              }}
              source={data?.licenseImageSourcePreview}
            />
          </View>
        )}

        <OwnerInput
          file
          onPress={selectAddressPhoto}
          label="If address on driver's license doesn't match, please upload another image with proof of address"
          border="#d7d7d7"
          height={50}
        />

        {data?.addressImageSourcePreview !== "" && (
          <View
            style={{
              alignItems: "center",
              marginBottom: 15,
            }}
          >
            <Image
              style={{
                width: width - 40,
                height: 227,
                borderRadius: 5,
              }}
              source={data?.addressImageSourcePreview}
            />
          </View>
        )}
      </View>
      <View style={{ paddingVertical: 10, paddingHorizontal: 20 }}>
        <NewButton buttonText="NEXT" onPress={() => onSubmit()} />
      </View>
    </>
  );
};

export default PersonalInfo;
