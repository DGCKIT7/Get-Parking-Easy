import AsyncStorage from "@react-native-community/async-storage";
import NavigationService from "./navigationService";

export const validatePersonalInfo = (data) => {
  let emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  let isValid = false;
  let errorMessage = "";
  if (!data.fname) {
    errorMessage = "Please enter first name";
  } else if (!data.lname) {
    errorMessage = "Please enter last name";
  } else if (!data.username) {
    errorMessage = "Please enter user name";
  } else if (!data.email) {
    errorMessage = "Please enter email";
  } else if (!emailRegex.test(data.email)) {
    errorMessage = "Please enter valid email";
  } else if (!data.phoneNumber) {
    errorMessage = "Please enter phone number";
  } else if (!data.phoneNumber.toString().match(/^\d{10}$/)) {
    errorMessage = "Please enter valid phone number";
  } else if (!data.hourlyRate) {
    errorMessage = "Please enter hourly rate";
  } else if (Number(data.hourlyRate) <= 0) {
    errorMessage = "Please enter hourly rate greater than 0";
  } else if (!data.licenseImageSourcePreview) {
    errorMessage = "Please provide driving license";
  } else {
    isValid = true;
    errorMessage = "";
  }
  return {
    isValidPersonalInfo: isValid,
    personalInfoErrorMessage: errorMessage,
  };
};

export const validatePlaceInfo = (data) => {
  let isValid = false;
  let errorMessage = "";
  if (!data.address) {
    errorMessage = "Please select your address";
  } else if (!data.state) {
    errorMessage = "Please enter your state";
  } else if (!data.city) {
    errorMessage = "Please enter your city";
  } else if (!data.zipCode) {
    errorMessage = "Please enter zipcode";
  } else if (!data.parkingSpace || data.parkingSpace.length < 1) {
    errorMessage = "Please select parking space";
  } else {
    isValid = true;
    errorMessage = "";
  }
  return { isValidPlaceInfo: isValid, placeInfoErrorMessage: errorMessage };
};

export const validateTimeInfo = (data) => {
  let isValid = false;
  let errorMessage = "";

  if (!data.allocation) {
    errorMessage = "Please select time slot";
  }
  //  else if (
  //   data.allocation &&
  //   data.allocation.findIndex(
  //     (item) => item.date === moment().format("YYYY-MM-DD")
  //   ) === -1
  // )
  //  {
  //   errorMessage = "Please select time slot";
  // }
  else {
    isValid = true;
    errorMessage = "";
  }
  return { isValidTimeInfo: isValid, timeInfoErrorMessage: errorMessage };
};

export const validateCarSizeInfo = (data) => {
  let isValid = false;
  let errorMessage = "";

  if (!data.carSize) {
    errorMessage = "Please select car size";
  } else {
    isValid = true;
    errorMessage = "";
  }
  return { isValidCarSizeInfo: isValid, carSizeErrorMessage: errorMessage };
};

export const getAddressObject = (address_components) => {
  var ShouldBeComponent = {
    home: ["street_number"],
    postal_code: ["postal_code"],
    street: ["street_address", "route"],
    region: [
      "administrative_area_level_1",
      "administrative_area_level_2",
      "administrative_area_level_3",
      "administrative_area_level_4",
      "administrative_area_level_5",
    ],
    city: [
      "locality",
      "sublocality",
      "sublocality_level_1",
      "sublocality_level_2",
      "sublocality_level_3",
      "sublocality_level_4",
    ],
    country: ["country"],
  };

  var address = {
    home: "",
    postal_code: "",
    street: "",
    region: "",
    city: "",
    country: "",
  };

  address_components.forEach((component) => {
    for (var shouldBe in ShouldBeComponent) {
      if (
        ShouldBeComponent[shouldBe].indexOf(component.types[0]) !== -1 ||
        ShouldBeComponent[shouldBe].indexOf(component.types[1]) !== -1
      ) {
        if (shouldBe === "country") {
          address[shouldBe] = component.short_name;
        } else {
          address[shouldBe] = component.long_name;
        }
      }
    }
  });
  return address;
};

export const delay = (time = 1000) =>
  new Promise((resolve) => setTimeout(resolve, time));

export const getExpiryMonth = (expiryMonth) => {
  if (expiryMonth && String(expiryMonth).length === 1) {
    return `0${expiryMonth}`;
  } else {
    return expiryMonth;
  }
};

export const getExpiryYear = (expiryYear) => {
  let year = String(expiryYear);
  if (year && year.length === 4) {
    return year.substring(2, 4);
  } else {
    return year;
  }
};

export const truncate = (str, n) => {
  return str.length > n ? str.substr(0, n - 1) + "..." : str;
};

export const validateCardExpiry = (expiry) => {
  const regex = /(0|1)[0-9]\/(20|30)[0-9]{2}/;
  return regex.test(expiry);
};

export const validateCardCVC = (cvc) => {
  return cvc.length === 3;
};

export const validateCardNumber = (cardNumber) => {
  if (cardNumber.length !== 16) {
    return false;
  } else if (cardNumber.substring(1, 2) === "*") {
    return false;
  } else {
    return true;
  }
};

export const convert24HourTo12Hour = (hour, minute) => {
  let flag = hour === "23" && minute === "59";
  let hours = !flag ? Number(hour) : Number("00");
  let hour12 = hours % 12 || 12;

  return `${hour12} ${hours < 12 ? "AM" : "PM"}`;
};

export const removeDuplicates = (array) => {
  return array.filter((value, index) => array.indexOf(value) === index);
};

export const logout = (type) => {
  if (type === "Driver") {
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
