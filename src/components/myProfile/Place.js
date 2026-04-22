import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { View } from "react-native";
import Geocoder from "react-native-geocoding";
import Clipboard from "@react-native-clipboard/clipboard";

import {
  MultiSelectInput,
  OwnerProfileInput,
  NewButton,
  MyProfileSearchAddress,
} from "../";
import { setOwnerDataAction } from "../../screens/ownerLogin/action";

import { Constants } from "../../lib/constants";
import { getAddressObject, validatePlaceInfo } from "../../lib/helperFunctions";

const options = ["Street", "Driveway", "Inside gate"];
const Place = ({ onNextPress, toast }) => {
  let dispatch = useDispatch();

  const [data, setData] = useState({
    address: "",
    state: "",
    city: "",
    zipCode: "",
    location: [],
    code: "",
    parkingSpace: [],
  });

  const [listViewDisplayed, setListViewDisplayed] = useState(false);

  const { ownerDetail } = useSelector((state) => ({
    ownerDetail: state.ownerReducer.userDetail,
  }));

  useEffect(() => {
    Geocoder.init(Constants.GOOGLEAPIKEY);
  }, []);

  useEffect(() => {
    setData({
      address: ownerDetail?.address ? ownerDetail.address : "",
      state: ownerDetail?.state ? ownerDetail.state : "",
      city: ownerDetail?.city ? ownerDetail.city : "",
      zipCode: ownerDetail?.zipCode ? ownerDetail.zipCode : "",
      location: ownerDetail?.location ? ownerDetail.location : [],
      parkingSpace: ownerDetail?.parkingSpace ? ownerDetail.parkingSpace : [],
      code: ownerDetail?.code ? ownerDetail.code.toString() : "",
    });
  }, [ownerDetail]);

  const onChangeHandler = (type, value) => {
    let tempData = data;

    tempData[type] = value;
    setData(tempData);
    dispatch(setOwnerDataAction({ ...ownerDetail, ...tempData }));
  };

  const onAutoCompletePress = (data, details = null) => {
    onChangeHandler("address", data?.description);

    let address = getAddressObject(details?.address_components);

    onChangeHandler("state", address?.region);
    onChangeHandler("city", address?.city);
    onChangeHandler("zipCode", address?.postal_code);
    setListViewDisplayed(false);

    Geocoder.from(data?.description).then(
      (response) => {
        const { lat, lng } = response.results[0].geometry.location;
        onChangeHandler("location", [lat, lng]);
      },
      (error) => {
        console.log("error", error);
      }
    );
  };

  const onOptionChange = (options) => {
    let tempArray = [];
    options.map((option) => {
      let tempObj = { value: option, label: option };
      tempArray.push(tempObj);
    });
    onChangeHandler("parkingSpace", tempArray);
  };

  const handleCodePress = () => {
    Clipboard.setString(data.code);
    toast.show("Copied ", 2000);
  };

  const { isValidPlaceInfo, placeInfoErrorMessage } = validatePlaceInfo(data);

  const onSubmit = () => {
    if (!isValidPlaceInfo) {
      toast.show(placeInfoErrorMessage, 2000);
    } else {
      onNextPress();
    }
  };

  return (
    <>
      <View style={{ paddingHorizontal: 20 }}>
        <MyProfileSearchAddress
          listViewDisplayed={listViewDisplayed}
          onAutoCompletePress={onAutoCompletePress}
          onChangeText={(text) => onChangeHandler("address", text)}
          value={data?.address}
          required
        />
        {/* <OwnerProfileInput label="Address" /> */}
        <OwnerProfileInput
          label="State"
          onChangeText={(text) => onChangeHandler("state", text)}
          value={data?.state}
          required
        />
        <OwnerProfileInput
          label="City"
          value={data?.city}
          onChangeText={(text) => onChangeHandler("city", text)}
          required
        />
        <MultiSelectInput
          label="Select Place"
          options={options}
          value={data?.parkingSpace}
          onOptionChange={onOptionChange}
          required
        />
        <OwnerProfileInput
          label="Zipcode"
          keyboardType="number-pad"
          value={data?.zipCode}
          onChangeText={(text) => onChangeHandler("zipCode", text)}
          required
        />
        <OwnerProfileInput
          label="Referral Code"
          code
          onCodePress={handleCodePress}
          value={data?.code}
          required
        />
      </View>
      <View style={{ paddingVertical: 10, paddingHorizontal: 20 }}>
        <NewButton buttonText="NEXT" onPress={() => onSubmit()} />
      </View>
    </>
  );
};

export default Place;
