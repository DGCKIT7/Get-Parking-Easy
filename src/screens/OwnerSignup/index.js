import React, { useEffect, useState, useRef } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  Image,
  Dimensions,
  TextInput,
  SafeAreaView,
} from "react-native";
import ImagePicker from "react-native-image-picker";
import Geocoder from "react-native-geocoding";
import { useDispatch, useSelector } from "react-redux";
import { KeyboardAwareScrollView } from "@codler/react-native-keyboard-aware-scroll-view";
import Toast, { DURATION } from "react-native-easy-toast";

import {
  Label,
  LogoHeader,
  NewButton,
  OwnerInput,
  SearchAddress,
  Loading,
  MultiSelectInput,
  CarsContainer,
} from "../../components";
import theme from "../../theme";
import { StyledLabelContainer } from "./style";
import NavigationService from "../../lib/navigationService";
import { Constants } from "../../lib/constants";
import { ownerSignUpAction } from "./action";
import { getAddressObject } from "../../lib/helperFunctions";

const { width, height } = Dimensions.get("window");

const options = ["Street", "Driveway", "Inside gate"];

const OwnerSignup = () => {
  let dispatch = useDispatch();
  const contanierScroll = useRef(null);
  const toast = useRef(null);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [address, setAddress] = useState("");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [zipcode, setZipcode] = useState("");
  const [referralCode, setReferralCode] = useState("");
  const [hourlyRate, setHourlyRate] = useState("");
  const [parkingSpace, setParkingSpace] = useState([]);
  const [activeCarIndex, setActiveCarIndex] = useState("");
  const [carSize, setCarSize] = useState("");
  let [location, setLocation] = useState([]);

  const [error, setError] = useState({});

  const [listViewDisplayed, setListViewDisplayed] = useState(false);

  const [licenseImageSource, setLicenseImageSource] = useState("");
  const [addressImageSource, setAddressImageSource] = useState("");

  const { loading, apiError } = useSelector((state) => ({
    loading: state.ownerSignUpReducer.loading,
    apiError: state.ownerSignUpReducer.error,
  }));

  useEffect(() => {
    Geocoder.init(Constants.GOOGLEAPIKEY);
  }, []);

  useEffect(() => {
    if (apiError !== "") {
      toast.current.show(apiError.toString(), 2000);
    }
  }, [apiError]);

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
        // toast.current.show("User cancelled photo picker", 2000);
      } else if (response.error) {
        toast.current.show(response.error, 2000);
      } else if (response.customButton) {
        // toast.current.show("User tapped custom button: ", response.customButton, 2000);
      } else {
        // this.setState({
        //   imageSource: response,
        // });
        setLicenseImageSource(response);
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
        // toast.current.show("User cancelled photo picker", 2000);
      } else if (response.error) {
        toast.current.show(response.error, 2000);
      } else if (response.customButton) {
        // toast.current.show("User tapped custom button: ", response.customButton, 2000);
      } else {
        // this.setState({
        //   imageSource: response,
        // });
        setAddressImageSource(response);
      }
    });
  };

  const validateEmail = (mail) => {
    if (/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(mail)) {
      return true;
    }
    return false;
  };

  const onAutoCompletePress = (data, details = null) => {
    setAddress(data?.description);
    let address = getAddressObject(details?.address_components);

    setCity(address?.city);
    setState(address?.region);
    setZipcode(address?.postal_code);
    setListViewDisplayed(false);

    Geocoder.from(data?.description).then(
      (response) => {
        const { lat, lng } = response.results[0].geometry.location;
        setLocation([lat, lng]);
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
    setParkingSpace(tempArray);
  };

  const onCarChangeHandler = (index) => {
    setActiveCarIndex(index);
    setCarSize(Constants.CARS[index]?.value);
  };

  const onSignup = async () => {
    contanierScroll.current.scrollTo({ x: 0, y: 0, animated: true });

    if (!firstName || firstName === "") {
      setError({
        firstName: "Please enter your first name",
      });
    } else if (!lastName || lastName === "") {
      setError({
        lastName: "Please enter your last name",
      });
    } else if (!userName || userName === "") {
      setError({
        userName: "Please enter username",
      });
    } else if (email && !validateEmail(email)) {
      setError({
        email: "Enter valid email",
      });
    } else if (!email) {
      setError({
        email: "Please enter your email",
      });
    } else if (phoneNumber && !phoneNumber.match(/^\d{10}$/)) {
      setError({
        phoneNumber: "Enter valid phone number",
      });
    } else if (!phoneNumber) {
      setError({
        phoneNumber: "Please enter your phone number",
      });
    } else if (!address) {
      setError({
        address: "Please enter your address",
      });
    } else if (!state) {
      setError({
        state: "Please enter your state name",
      });
    } else if (!city) {
      setError({
        city: "Please enter your city",
      });
    } else if (!zipcode) {
      setError({
        zipcode: "Please enter zipcode",
      });
    } else if ((zipcode && zipcode.length < 3) || zipcode.length > 5) {
      setError({
        zipcode: "Enter valid zipcode",
      });
    } else if (!hourlyRate) {
      setError({ hourlyRate: "Please enter hourly rate" });
    } else if (hourlyRate && Number(hourlyRate) <= 0) {
      setError({ hourlyRate: "Please enter hourly rate greater than 0" });
    } else if (!parkingSpace || parkingSpace.length <= 0) {
      setError({ parkingSpace: "Please select parking space" });
    } else if (!carSize) {
      setError({ carSize: "Please select car size" });
    } else if (!licenseImageSource) {
      setError({
        license: "Please provide driving license",
      });
    } else {
      //submit
      setError({});

      const data = {
        fname: firstName,
        lname: lastName,
        username: userName,
        email: email,
        phoneNumber: phoneNumber,
        address: address,
        city: city,
        state: state,
        country: "USA",
        zipCode: zipcode,
        location: location,
        referralCode: referralCode !== "" ? referralCode : null,
        hourlyRate: hourlyRate,
        parkingSpace: parkingSpace,
        carSize: carSize,
        fromApp: true,
      };

      const files = [];

      const { uri, fileName, type } = licenseImageSource;
      const licenseFile = {
        uri,
        name: uri.substring(uri.lastIndexOf("/") + 1),
        type,
      };

      files.push(licenseFile);

      if (addressImageSource) {
        const { uri, fileName, type } = addressImageSource;
        const addressFile = {
          uri,
          name: uri.substring(uri.lastIndexOf("/") + 1),
          type,
        };
        files.push(addressFile);
      }
      dispatch(ownerSignUpAction(data, files));
      // NavigationService.navigate("OwnerSignupSuccess");
    }
  };

  return (
    // <KeyboardAwareScrollView
    //   showsVerticalScrollIndicator={false}
    //   contentContainerStyle={{
    //     flex: 1,
    //   }}
    // >
    <SafeAreaView style={{ flex: 1 }}>
      <Toast
        // ref={(toast) => {
        //   this.toast = toast;
        // }}
        ref={toast}
        position={"top"}
        style={{ height: "auto" }}
        textStyle={{
          color: theme.colors.white,
          fontFamily: theme.fontFamily.regular,
          fontSize: theme.fontSize.verySmall,
        }}
      />

      <LogoHeader
        onBackPress={() => NavigationService.navigate("OwnerLogin")}
      />
      <ScrollView style={{ flex: 1 }} ref={contanierScroll}>
        <View style={{ paddingBottom: 10 }}>
          <StyledLabelContainer>
            <Label
              text="Sign up as Home Owner"
              color={theme.colors.black}
              fontSize={theme.fontSize.medium}
              fontFamily={theme.fontFamily.regular}
              style={styles.primaryLabel}
            />
            <Label
              text="Please fill the details and create account"
              color={theme.colors.black}
              fontSize={theme.fontSize.normalSmall}
              fontFamily={theme.fontFamily.regular}
              //   style={styles.secondaryLabel}
            />
          </StyledLabelContainer>

          <View style={styles.formView}>
            <OwnerInput
              placeholder="First Name"
              onChangeText={(text) => setFirstName(text)}
              error={error?.firstName}
              value={firstName}
            />
            <OwnerInput
              placeholder="Last Name"
              onChangeText={(text) => setLastName(text)}
              error={error?.lastName}
              value={lastName}
            />
            <OwnerInput
              placeholder="Username"
              onChangeText={(text) => setUserName(text)}
              error={error?.userName}
              value={userName}
            />
            <OwnerInput
              placeholder="Email"
              onChangeText={(text) => setEmail(text)}
              keyboardType="email-address"
              error={error?.email}
              value={email}
            />

            <OwnerInput
              placeholder="Phone Number"
              onChangeText={(formatted, extracted) => setPhoneNumber(extracted)}
              keyboardType="number-pad"
              error={error?.phoneNumber}
              value={phoneNumber}
              maskValue="+1 ([000]) [000] [0000]"
            />
            {/* <OwnerInput
            placeholder="Address"
            onChangeText={(text) => setAddress(text)}
            error={error?.address}
          /> */}

            <SearchAddress
              listViewDisplayed={listViewDisplayed}
              onAutoCompletePress={onAutoCompletePress}
              value={address}
              error={error?.address}
            />

            <OwnerInput
              placeholder="State"
              onChangeText={(text) => setState(text)}
              error={error?.state}
              value={state}
            />
            <OwnerInput
              placeholder="City"
              onChangeText={(text) => setCity(text)}
              error={error?.city}
              value={city}
            />
            <OwnerInput
              placeholder="Zipcode"
              onChangeText={(text) => setZipcode(text)}
              error={error?.zipcode}
              keyboardType="number-pad"
              value={zipcode}
            />
            <OwnerInput
              placeholder="Referral Code"
              onChangeText={(text) => setReferralCode(text)}
              keyboardType="number-pad"
              value={referralCode}
            />
            <OwnerInput
              placeholder="Hourly Rate"
              onChangeText={(text) => setHourlyRate(text)}
              keyboardType="number-pad"
              value={hourlyRate}
              error={error?.hourlyRate}
            />
            <MultiSelectInput
              label="Select Place"
              options={options}
              value={parkingSpace}
              onOptionChange={onOptionChange}
              fromSignup
              error={error?.parkingSpace}
            />

            <Label
              text="Select Car Size"
              color="#070707"
              fontSize={theme.fontSize.normalSmall}
              fontFamily={theme.fontFamily.regular}
              style={styles.addressProofLabel}
            />

            <CarsContainer
              activeIndex={activeCarIndex}
              onChangeHandler={onCarChangeHandler}
              fromSignup
            />

            {error?.carSize && (
              <Label
                text={error?.carSize}
                color={theme.colors.errorRedColor}
                fontSize={theme.fontSize.verySmall}
                fontFamily={theme.fontFamily.regular}
                style={{ marginTop: -20, marginBottom: 10 }}
              />
            )}

            <OwnerInput
              placeholder="Upload Driver License"
              file
              onPress={selectLicensePhoto}
              error={error?.license}
              label="Driver's License"
            />

            {licenseImageSource !== "" && (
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
                  source={licenseImageSource}
                />
              </View>
            )}

            <Label
              text="If address on driver's license doesn't match, please upload another image with proof of address"
              color="#070707"
              fontSize={theme.fontSize.normalSmall}
              fontFamily={theme.fontFamily.regular}
              style={styles.addressProofLabel}
            />

            <OwnerInput
              placeholder="Upload Proof Of Address"
              file
              onPress={selectAddressPhoto}
            />

            {addressImageSource !== "" && (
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
                  source={addressImageSource}
                />
              </View>
            )}

            <NewButton
              buttonText="SUBMIT"
              onPress={onSignup}
              // background="#1894DE"
            />
          </View>
        </View>
      </ScrollView>
      <Loading loading={loading} />
      {/* </KeyboardAwareScrollView> */}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  formView: {
    width: "100%",
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  image: {
    height: 110,
    width: 110,
    marginBottom: 20,
  },
  primaryLabel: {
    marginBottom: 3,
  },
  addressProofLabel: {
    marginBottom: 5,
    marginTop: -2,
  },
});

export default OwnerSignup;
