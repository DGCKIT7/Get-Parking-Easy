import React, { Component } from "react";
import {
  View,
  PermissionsAndroid,
  StyleSheet,
  Platform,
  Linking,
  AppState,
  Alert,
  KeyboardAvoidingView,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Dimensions,
} from "react-native";
import AsyncStorage from "@react-native-community/async-storage";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
//import BraintreeDropIn from "react-native-braintree-payments-drop-in";
import moment from "moment";
import AndroidOpenSettings from "react-native-android-open-settings";
import Geolocation from "react-native-geolocation-service";
import {
  MapComponent,
  CustomIcon,
  Button,
  Label,
  Loading,
  CardModal,
  PaymentContainer,
  SearchBar,
  MarkerDetailsView,
  OwnerContainer,
  AdvancePaymentModal,
} from "../../components";
import Geocoder from "react-native-geocoding";
import theme from "../../theme";
import Toast, { DURATION } from "react-native-easy-toast";
import stripe, { PaymentCardTextField } from "tipsi-stripe";
import Modal from "react-native-modal";

import {
  getOwnersInRangeAction,
  checkInAction,
  checkOutAction,
  getDriversLatestParkingAction,
  getClientTokenAction,
  paymentAction,
  getLoggedInUserAction,
  getPaymentMethodAction,
  advancedPaymentAction,
  updateParkingStatusAction,
  getSettings,
  deleteDriverCardAction,
} from "./action";
import { getLoggedInDriverAction } from "../login/action";
import {
  NavigatorButton,
  BottomContainer,
  RefreshButton,
  RowContainer,
} from "./style";
import { Constants } from "../../lib/constants";
var moment_tz = require("moment-timezone");
// import OwnerContainer from '../../components/ownerContainer';
// import PaymentContainer from '../../components/payment';
// import SearchBar from '../../components/searchBar';
// import MarkerDetailsView from '../../components/markerDetailsView';
// const LATITUDE_DELTA = 0.025;
// const LONGITUDE_DELTA = 0.025;
const LATITUDE_DELTA = 0.009855441749110128;
const LONGITUDE_DELTA = 0.014698854427670938;
stripe.setOptions({
  publishableKey: Constants.STRIPE.PUBLISHABLE_KEY,
  // merchantId: 'MERCHANT_ID', // Optional
  androidPayMode: "test", // Android only
});

const DEFAULT_PADDING = {
  edgePadding: { top: 10, right: 10, bottom: 10, left: 10 },
  animated: true,
};

class MapScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      currentLocation: {
        address: "",
        latitude: 0,
        longitude: 0,
      },
      coords: [],
      searchText: "",
      listViewDisplayed: false,
      distanceLocation: null,
      markerCoordinates: null,
      ownerProfileVisible: false,
      selectedOwner: null,
      bookingId: null,
      tip: "",
      isTipAdded: false,
      isLoading: false,
      isModalVisible: false,
      deleteCardId: "",
      isDeleteCardVisible: false,
      card: null,
      openAdvancedPaymentModal: false,
      hours: "",
      addMoreHours: false,
      selectedParkingSpace: null,
    };
    this.mapRef = null;
  }

  static navigationOptions = {
    header: null,
  };

  componentDidMount = async () => {
    Geocoder.init(Constants.GOOGLEAPIKEY);
    this.setState({ isLoading: true });
    this.props.getSettings();
    this.props.getLoggedInDriverAction();
    this.setLocation();
  };

  componentWillUnmount() {
    AppState.removeEventListener("change", this._handleAppStateChange);
  }

  _handleAppStateChange = (nextAppState) => {
    if (nextAppState === "active") {
      this.getUserLocation();

      console.log("App has come to the foreground!");
    }
  };
  componentDidUpdate = async (prevProps) => {
    const {
      loggedInUserDetails,
      loggedInUserError,
      error,
      paymentMethodError,
      advancedPaymentError,
      parkingStatusSuccess,
      parkingStatusError,
      deleteDriverCardSuccess,
      deleteDriverCardError,
    } = this.props;
    const { currentLocation, selectedOwner } = this.state;

    if (
      prevProps.latestParkingSuccess !== this.props.latestParkingSuccess &&
      this.props.latestParkingSuccess &&
      this.props.latestParkingSuccess.result &&
      this.props.latestParkingSuccess.result.ownerId &&
      this.props.latestParkingSuccess.result.status &&
      this.props.latestParkingSuccess.result.status === "CheckIn" &&
      this.props.ownersListSuccess &&
      this.props.ownersListSuccess.result &&
      this.props.ownersListSuccess.result.length > 0
    ) {
      this.setState(
        {
          selectedOwner: this.props.ownersListSuccess.result.find((data) => {
            return data._id === this.props.latestParkingSuccess.result.ownerId;
          }),
        },
        () => {
          if (this.state.selectedOwner) {
            const startLoc = `${this.state.selectedOwner.location[0]},${this.state.selectedOwner.location[1]}`;
            const endLoc = `${currentLocation.latitude},${currentLocation.longitude}`;
            this.getDistance(startLoc, endLoc);
          }
        }
      );
    }

    // if (
    //   prevProps.advancedPaymentSuccess !== this.props.advancedPaymentSuccess ||
    //   prevProps.checkOutSuccess !== this.props.checkOutSuccess ||
    //   prevProps.ownersListSuccess !== this.props.ownersListSuccess
    // ) {
    //   this.props.getDriversLatestParkingAction();
    // }
    if (
      prevProps.advancedPaymentSuccess !== this.props.advancedPaymentSuccess ||
      prevProps.checkOutSuccess !== this.props.checkOutSuccess ||
      prevProps.ownersListSuccess !== this.props.ownersListSuccess
    ) {
      this.setState(
        {
          openAdvancedPaymentModal: false,
          hours: "",
          addMoreHours: false,
          selectedParkingSpace: null,
          bookingId: null,
        },
        () => {
          this.props.getDriversLatestParkingAction();
        }
      );
    }
    if (
      this.props.checkOutSuccess &&
      prevProps.checkOutSuccess !== this.props.checkOutSuccess &&
      this.props.checkOutSuccess === true
    ) {
      AsyncStorage.removeItem("bookingId");

      this.setState({
        bookingId: null,
      });
    }
    if (
      deleteDriverCardSuccess !== null &&
      prevProps.deleteDriverCardSuccess !== deleteDriverCardSuccess
    ) {
      this.setState(
        {
          isModalVisible: false,
        },
        async () => {
          this.toast.show(deleteDriverCardSuccess, 2000);
          const customerId = await AsyncStorage.getItem("StripeCustomerId");
          if (customerId) {
            this.props.getPaymentMethodAction({ customerId });
          }
        }
      );
    }
    if (deleteDriverCardError !== null) {
      this.toastCardModal.show(deleteDriverCardError, 2000);
    }

    if (
      prevProps.latestParkingSuccess !== this.props.latestParkingSuccess &&
      this.props.latestParkingSuccess
    ) {
      //&&
      // this.props.latestParkingSuccess.result &&
      // !this.props.latestParkingSuccess.result.paymentId
      const customerId = await AsyncStorage.getItem("StripeCustomerId");
      if (customerId) {
        this.props.getPaymentMethodAction({ customerId });
      }
    }

    if (error && prevProps.error !== error) {
      this.closeCardModal();
      this.toast.show(error, 5000);
    }
    if (
      advancedPaymentError &&
      advancedPaymentError !== null &&
      prevProps.advancedPaymentError !== advancedPaymentError
    ) {
      this.setState(
        {
          openAdvancedPaymentModal: false,
          hours: "",
          addMoreHours: false,
          selectedParkingSpace: null,
        },
        () => {
          this.toast.show(advancedPaymentError, 5000);
        }
      );
    }
    if (
      paymentMethodError &&
      prevProps.paymentMethodError !== paymentMethodError
    ) {
      this.toast.show(paymentMethodError, 5000);
    }
    if (
      prevProps.advancedPaymentSuccess !== this.props.advancedPaymentSuccess &&
      this.props.advancedPaymentSuccess
    ) {
      if (
        this.props.advancedPaymentSuccess.result &&
        this.props.advancedPaymentSuccess.result.parkingStatus !== "CheckIn"
      ) {
        this.setState({ isModalVisible: false, tip: "" }, () => {
          this.props.navigation.navigate("Payment", {
            payment_transaction_id:
              this.props.advancedPaymentSuccess.result.data,
            getParkingData: this.props.getDriversLatestParkingAction,
            parkingId: this.props.latestParkingSuccess.result._id,
          });
        });
      } else {
        this.setState({
          openAdvancedPaymentModal: false,
          hours: "",
          addMoreHours: false,
          selectedParkingSpace: null,
        });
      }
    }

    if (
      loggedInUserDetails &&
      prevProps.loggedInUserDetails !== loggedInUserDetails
    ) {
      const { result } = loggedInUserDetails;
      console.log("====================================");
      console.log({ result });
      console.log("====================================");
      if (result && result.userStatus === 0) {
        this.onPayment();
      } else {
        AsyncStorage.removeItem("token");
        AsyncStorage.removeItem("userId");
        AsyncStorage.removeItem("access_token");
        this.props.navigation.navigate("Login");
      }
    }
    if (
      loggedInUserError &&
      prevProps.loggedInUserError !== loggedInUserError
    ) {
      AsyncStorage.removeItem("token");
      AsyncStorage.removeItem("userId");
      AsyncStorage.removeItem("access_token");
      this.props.navigation.navigate("Login");
    }
    if (
      prevProps.parkingStatusSuccess !== parkingStatusSuccess &&
      parkingStatusSuccess &&
      parkingStatusSuccess.result
    ) {
      this.setState({ selectedOwner: null });
      this.props.getOwnersInRangeAction({
        lat: currentLocation.latitude,
        long: currentLocation.longitude,
        date: moment().format("YYYY-MM-DD"),
      });
      this.props.navigation.navigate("Payment", {
        payment_transaction_id: parkingStatusSuccess.result,
        getParkingData: this.props.getDriversLatestParkingAction,
        parkingId: this.props.latestParkingSuccess.result._id,
      });
    }
  };

  setLocation = async () => {
    try {
      //await this.requestLocationPermission();
      if (Platform.OS === "android") {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          this.getUserLocation("android");
        } else {
          console.log("Location permission denied");
        }
      } else {
        this.getUserLocation();
      }
    } catch (error) {
      console.log("setLocation", error);
    }
  };

  getUserLocation = (platform) => {
    console.log(navigator);
    Geolocation.getCurrentPosition(
      async (position) => {
        this.setState({ isLoading: false });
        let location = (({ latitude, longitude }) => ({ latitude, longitude }))(
          position.coords
        );
        // let address = await this.getLocationDetails(location.latitude, location.longitude)
        await this.setState(
          () => {
            return {
              currentLocation: {
                address: "",
                latitude: location.latitude,
                longitude: location.longitude,
              },
            };
          },
          () => {
            this.mapRef.animateToRegion({
              latitude: location.latitude,
              longitude: location.longitude,
              latitudeDelta: LATITUDE_DELTA,
              longitudeDelta: LONGITUDE_DELTA,
            });
          }
        );
        await this.props.getOwnersInRangeAction({
          lat: location.latitude,
          long: location.longitude,
          date: moment().format("YYYY-MM-DD"),
        });
      },
      (error) => {
        this.setState({ isLoading: false });
        console.log("error", error);
        if (error.code === 2 && platform === "android") {
          this.setState({ isLoading: true });
          Alert.alert(
            "Location",
            "Turn On Location Services to Allow Maps to Determine Your Location.",
            [
              {
                text: "Go to settings",
                onPress: () => {
                  AndroidOpenSettings.locationSourceSettings();
                  AppState.addEventListener(
                    "change",
                    this._handleAppStateChange
                  );
                },
              },
            ],
            { cancelable: false }
          );
        }
      },
      { enableHighAccuracy: false, timeout: 20000, maximumAge: 1000 }
    );
  };
  getMapRegion = () => {
    const { currentLocation } = this.state;
    return {
      latitude: currentLocation.latitude,
      longitude: currentLocation.longitude,
      latitudeDelta: LATITUDE_DELTA,
      longitudeDelta: LONGITUDE_DELTA,
    };
  };

  // getDirections = async (startLoc, destinationLoc) => {
  //   try {
  //     let resp = await fetch(
  //       `https://maps.googleapis.com/maps/api/directions/json?origin=${startLoc}&destination=${destinationLoc}&key=AIzaSyAyUsn2lnzc8jdelw5BHn1ntqYLnR46tiw`
  //     );
  //     let respJson = await resp.json();
  //     console.log("respJson", respJson);

  //     if (respJson.status !== "OVER_QUERY_LIMIT") {
  //       let points = Polyline.decode(
  //         respJson.routes[0].overview_polyline.points
  //       );
  //       let coords = points.map((point, index) => {
  //         return {
  //           latitude: point[0],
  //           longitude: point[1]
  //         };
  //       });
  //       this.mapRef.fitToCoordinates(coords, DEFAULT_PADDING);
  //       this.setState({ coords: coords, x: "true" });
  //       return coords;
  //     } else {
  //       alert(respJson.error_message);
  //     }
  //   } catch (error) {
  //     this.setState({ x: "error" });
  //     return error;
  //   }
  // };

  getDistance = async (startLoc, destinationLoc) => {
    try {
      let resp = await fetch(
        `https://maps.googleapis.com/maps/api/distancematrix/json?units=imperial&origins=${startLoc}&destinations=${destinationLoc}&key=${Constants.GOOGLEAPIKEY}`
      );
      let respJson = await resp.json();
      if (respJson.status !== "OVER_QUERY_LIMIT") {
        this.setState({
          distanceLocation: respJson,
        });
      } else {
        alert(respJson.error_message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  getLocationDetails = (latitude, longitude) =>
    new Promise((resolve, reject) => {
      try {
        Geocoder.from({
          latitude,
          longitude,
        }).then((json) => {
          if (json.results[0]) {
            var addressComponent = json.results[0].address_components[0];
            resolve(addressComponent.short_name);
          } else {
            reject("error fetching address");
          }
        });
      } catch (error) {
        console.log("getLocationDetails", error);
      }
    });

  setCurrentLocation = (latitude, longitude) => {
    this.setState(
      () => {
        return {
          currentLocation: {
            address: this.state.currentLocation.address,
            latitude: latitude,
            longitude: longitude,
          },
        };
      },
      async () => {
        await this.props.getOwnersInRangeAction({
          lat: latitude,
          long: longitude,
          date: moment().format("YYYY-MM-DD"),
        });
      }
    );
  };

  onMarkerPress = async (ownerData) => {
    this.setState({ selectedOwner: ownerData }, () => {
      const { currentLocation, selectedOwner } = this.state;
      const startLoc = `${selectedOwner.location[0]},${selectedOwner.location[1]}`;
      const endLoc = `${currentLocation.latitude},${currentLocation.longitude}`;
      this.getDistance(startLoc, endLoc);
      this.setState({
        markerCoordinates: {
          latitude: selectedOwner.location[0],
          longitude: selectedOwner.location[1],
        },
        currentLocation: {
          address: "",
          latitude: selectedOwner.location[0],
          longitude: selectedOwner.location[1],
        },
      });
    });
  };

  ownerProfileHandler = (visible) => {
    let { selectedOwner } = this.state;
    this.props.navigation.navigate("OwnerProfile", {
      selectedOwner,
    });
    // this.setState({ ownerProfileVisible: visible });
  };

  openDrawer = () => {
    this.props.navigation.openDrawer();
  };

  onAutoCompletePress = (data, details = null) => {
    let lat = details.geometry.location.lat;
    let lng = details.geometry.location.lng;
    setTimeout(() => {
      this.mapRef.fitToCoordinates(
        [{ latitude: lat, longitude: lng }],
        DEFAULT_PADDING
      );
      this.setCurrentLocation(lat, lng);
      this.setState({
        searchText: data.description,
        listViewDisplayed: false,
      });
    }, 200);
  };

  onClearText = () => {
    this.googleCompRef.setAddressText("");
    this.setState({
      searchText: "",
    });
  };

  onDirectionClick = async () => {
    const { markerCoordinates } = this.state;
    if (
      markerCoordinates &&
      markerCoordinates.latitude &&
      markerCoordinates.longitude
    ) {
      let navApps = {
        waze: {
          ...Platform.select({
            ios: {
              appDeepLinkUri: "waze://",
              appDeepLinkUriToUse: "waze://?",
            },
            android: {
              appDeepLinkUri: "waze://",
              appDeepLinkUriToUse: "waze://?",
            },
          }),
          navigateByAddress: ({ addressToNavigate }) =>
            encodeURI(
              navApps.waze.appDeepLinkUriToUse +
                `q=${addressToNavigate}&navigate=yes`
            ),
          navigateByLatAndLon: ({ lat, lon }) =>
            encodeURI(
              navApps.waze.appDeepLinkUriToUse + `ll=${lat},${lon}&navigate=yes`
            ),
        },
        googleMaps: {
          ...Platform.select({
            ios: {
              appDeepLinkUri: "comgooglemaps://",
              appDeepLinkUriToUse: "comgooglemaps://?",
              navigateByAddress: ({ addressToNavigate, travelMode }) =>
                navApps.googleMaps.appDeepLinkUriToUse +
                `daddr=${addressToNavigate}&directionsmode=${travelMode}`,
              navigateByLatAndLon: ({
                addressToNavigate,
                travelMode,
                lat,
                lon,
              }) =>
                encodeURI(
                  navApps.googleMaps.appDeepLinkUriToUse +
                    `q=${addressToNavigate}&center=${lat},${lon}`
                ),
            },
            android: {
              appDeepLinkUri: "https://www.google.com/maps/",
              appDeepLinkUriToUse: "https://www.google.com/maps/",
              navigateByAddress: ({ addressToNavigate, travelMode }) =>
                navApps.googleMaps.appDeepLinkUriToUse +
                `dir/?api=1&destination=${addressToNavigate}&travelmode=${travelMode}`,
              navigateByLatAndLon: ({
                addressToNavigate,
                travelMode,
                lat,
                lon,
              }) =>
                encodeURI(
                  navApps.googleMaps.appDeepLinkUriToUse +
                    `search/?api=1&query=${lat},${lon}`
                ),
            },
          }),
        },
      };

      const wazeItem = navApps["waze"];
      const googleMapsItem = navApps["googleMaps"];

      const lat = markerCoordinates.latitude ? markerCoordinates.latitude : "";
      const lon = markerCoordinates.longitude
        ? markerCoordinates.longitude
        : "";

      const wazeAppUri = wazeItem["navigateByAddress"]({
        addressToNavigate: this.state.selectedOwner.address,
        lat,
        lon,
        travelMode: "driving",
      });
      const googleMapsAppUri = googleMapsItem["navigateByAddress"]({
        addressToNavigate: this.state.selectedOwner.address,
        lat,
        lon,
        travelMode: "driving",
      });

      try {
        const wazeSupported = await Linking.canOpenURL(wazeItem.appDeepLinkUri);
        const googleMapsSupported = await Linking.canOpenURL(
          googleMapsItem.appDeepLinkUri
        );

        if (wazeSupported) {
          return await Linking.openURL(wazeAppUri);
        } else if (googleMapsSupported) {
          return await Linking.openURL(googleMapsAppUri);
        } else {
          alert("No navigation app available.");
        }
      } catch (e) {
        alert(e);
      }
    }
  };

  onCheckInAndCheckoutClick = async (data) => {
    let { selectedOwner, bookingId } = this.state;
    const { latestParkingSuccess, advancedPaymentSuccess } = this.props;
    const isCheckIn =
      latestParkingSuccess &&
      latestParkingSuccess.result &&
      latestParkingSuccess.result.status &&
      latestParkingSuccess.result.status === "CheckIn";
    const isPaymentRemaining =
      latestParkingSuccess &&
      latestParkingSuccess.result &&
      latestParkingSuccess.result.status &&
      latestParkingSuccess.result.status === "CheckOut" &&
      latestParkingSuccess.result.paymentStatus !== 0;
    if (isCheckIn) {
      const parkingId = latestParkingSuccess.result._id;

      await this.props.checkOutAction(parkingId);
    } else if (isPaymentRemaining) {
      // this.props.getClientTokenAction(
      //   latestParkingSuccess.result._id
      // );
    } else {
      this.advancePaymentModalVisible(true);

      // bookingId = data;
      // if (bookingId && bookingId !== null) {
      //   AsyncStorage.setItem('bookingId', JSON.stringify(bookingId));

      //   if (bookingId.available && bookingId.available === false) {
      //     this.toast.show('Please select another time slots');
      //   } else {
      //     await this.props.checkInAction({
      //       ownerId: selectedOwner._id,
      //       timezone: moment_tz.tz.guess().replace('/', '-'),
      //       bookingId: bookingId.id,
      //     });
      //   }
      // } else {
      //   this.toast.show('Please select time slots');
      // }
    }
  };
  onSelectTimeSlots = (timeSlot) => {
    let { hours } = this.state;
    // if (this.validateTimeSlot(timeSlot,hours)) {
    //   this.toastModal.show(
    //     'Requested hours are more than allowed in the time slot. Please select another time slot',
    //   );
    //   this.setState({
    //     bookingId: null,
    //   });
    // } else {
    if (timeSlot.available && timeSlot.available === false) {
      this.toastModal.show(
        "Time slot is not available Please select another time slots"
      );
    } else {
      this.setState({
        bookingId: timeSlot,
      });
    }
    //}
  };

  onPaymentClick = () => {
    let { hours, bookingId, addMoreHours, selectedParkingSpace } = this.state;
    const { result } = this.props.latestParkingSuccess;
    const { settingInfo } = this.props;
    let totalHours = hours;
    if (
      !bookingId &&
      this.props.latestParkingSuccess &&
      result &&
      result.payments
    ) {
      let serviceCharge = settingInfo.serviceCharge
        ? Number(settingInfo.serviceCharge)
        : Number(Constants.SERVICE_CHARGE);
      result.payments.map((each, i) => {
        if (i === 0) {
          totalHours =
            Number(totalHours) +
            Number(
              (each.amount / 100 - serviceCharge) / Number(result.hourlyRate)
            );
        } else {
          totalHours =
            Number(totalHours) +
            Number(each.amount / 100 / Number(result.hourlyRate));
        }
      });
    }

    if (
      (hours &&
        bookingId &&
        this.validateTimeSlot(bookingId, totalHours) &&
        !addMoreHours) ||
      (addMoreHours &&
        hours &&
        result.timeSlot &&
        this.validateTimeSlot(result.timeSlot, totalHours))
    ) {
      this.toastModal.show(
        "Requested hours are more than allowed in the time slot. Please select another time slot"
      );
    } else if (hours && hours > 0 && !addMoreHours && !bookingId) {
      this.toastModal.show("Please select time slot.");
    } else if (hours && hours > 0 && !selectedParkingSpace && !addMoreHours) {
      this.toastModal.show("Please select parking space.");
    } else {
      this.setState(
        {
          openAdvancedPaymentModal: false,
        },
        () => {
          setTimeout(() => {
            this.props.getLoggedInUserAction();
          }, 300);
        }
      );
    }
  };
  validateTimeSlot = (timeSlot, hours) => {
    let currentTime = moment(),
      startTime = null,
      endDate = null;
    if (timeSlot.isNextDay && timeSlot.isNextDay == true) {
      startTime = moment().set({
        hours: timeSlot.start ? timeSlot.start.hour : timeSlot.startHour,
        minutes: timeSlot.start ? timeSlot.start.min : timeSlot.startMin,
      });
      endDate = moment()
        .add(1, "days")
        .set({
          hours: timeSlot.end ? timeSlot.end.hour : timeSlot.endHour,
          minutes: timeSlot.end ? timeSlot.end.hour : timeSlot.endMin,
        });
    } else {
      endDate = moment().set({
        hours: timeSlot.end ? timeSlot.end.hour : timeSlot.endHour,
        minutes: timeSlot.end ? timeSlot.end.hour : timeSlot.endMin,
      });
      startTime = moment().set({
        hours: timeSlot.start ? timeSlot.start.hour : timeSlot.startHour,
        minutes: timeSlot.start ? timeSlot.start.min : timeSlot.startMin,
      });
    }
    let difFromCurrentTime = moment
        .duration(endDate.diff(currentTime))
        .asHours(),
      difFromStartTime = moment.duration(endDate.diff(startTime)).asHours();

    if (
      (hours && hours > difFromCurrentTime) ||
      (hours && hours > difFromStartTime)
    ) {
      return true;
    } else {
      return false;
    }
  };

  closeCardModal = () => {
    this.setState({
      isModalVisible: false,
    });
  };

  onPaymentMethodClick = (card) => {
    this.setState({ card, isModalVisible: false }, () => {
      this.paymentAction({ cardId: card.id });
    });
  };

  addNewCard = () => {
    const { latestParkingSuccess, loggedInUserDetails } = this.props;
    this.setState(
      {
        isModalVisible: false,
        openAdvancedPaymentModal: false,
      },
      () => {
        setTimeout(() => {
          stripe
            .paymentRequestWithCardForm()
            .then(async (result) => {
              // this.closeCardModal();
              if (
                (result && result.tokenId) ||
                (result.sourceId &&
                  latestParkingSuccess &&
                  latestParkingSuccess.result)
              ) {
                this.paymentAction({
                  paymentToken: result.tokenId
                    ? result.tokenId
                    : result.sourceId,
                });
              } else {
                this.paymentAction({
                  paymentToken: result.tokenId
                    ? result.tokenId
                    : result.sourceId,
                });
              }
            })
            .catch((error) => {
              this.toast.show(error.message, 5000);
              console.log(error);
            });
        }, 300);
      }
    );
  };
  paymentAction = (data) => {
    const { latestParkingSuccess, loggedInUserDetails, settingInfo } =
      this.props;
    const {
      hours,
      selectedOwner,
      bookingId,
      addMoreHours,
      selectedParkingSpace,
    } = this.state;
    let serviceCharge = settingInfo.serviceCharge
        ? settingInfo.serviceCharge
        : Constants.SERVICE_CHARGE,
      lateFees = settingInfo.latePaymentFees
        ? settingInfo.latePaymentFees
        : Constants.LATE_FEE;
    let paymentData = null;
    let lateFeesData = {};
    if (
      latestParkingSuccess.result &&
      latestParkingSuccess.result._id &&
      latestParkingSuccess.result.paymentStatus === 1
    ) {
      // after checkout case
      if (!addMoreHours) {
        let parkingCharge = 0,
          amount = 0,
          advancedPayment = 0,
          additionalTimeCharge = 0,
          lessThenHourCharge = 0;
        if (
          latestParkingSuccess.result.payments &&
          latestParkingSuccess.result.payments.length > 0
        ) {
          latestParkingSuccess.result.payments.map((each) => {
            advancedPayment = advancedPayment + each.amount / 100;
          });
        }
        serviceCharge = latestParkingSuccess.result?.deduction?.serviceCharge
          ? latestParkingSuccess.result.deduction.serviceCharge
          : serviceCharge;

        advancedPayment = advancedPayment - serviceCharge;
        let min =
          (advancedPayment * 60) / latestParkingSuccess.result.hourlyRate;
        if (min < 60) {
          let min2 = 60 - min;
          lessThenHourCharge =
            (min2 * latestParkingSuccess.result.hourlyRate) / 60;
        }
        parkingCharge =
          (moment(latestParkingSuccess.result.checkout_at).diff(
            moment(latestParkingSuccess.result.checkin_at),
            "minutes"
          ) *
            latestParkingSuccess.result.hourlyRate) /
          60;
        if (parkingCharge > advancedPayment) {
          additionalTimeCharge = parkingCharge - advancedPayment;
          amount = (Number(amount) + lateFees).toFixed(2);
          lateFeesData["lateFees"] = lateFees;
        }
        if (lessThenHourCharge) {
          additionalTimeCharge = lessThenHourCharge;
        }

        if (Number(additionalTimeCharge) > 0) {
          lateFeesData["additionalTimeCharge"] = additionalTimeCharge;
        }
        amount = (Number(amount) + Number(additionalTimeCharge)).toFixed(2);
        paymentData = {
          parkingId: latestParkingSuccess.result._id,
          customerId: loggedInUserDetails.result.StripeCustomerId,
          tipAmount: this.state.tip ? this.state.tip : 0,
          amount: this.state.tip
            ? Number(this.state.tip) + Number(amount)
            : Number(amount),
          paymentIntentId: latestParkingSuccess.result.payments[0].id,
          ...lateFeesData,
        };
      } else {
        // case of add extra hours to park before checkout
        paymentData = {
          parkingId: latestParkingSuccess.result._id,
          customerId: loggedInUserDetails.result.StripeCustomerId,
          amount: Number(hours) * Number(selectedOwner.hourlyRate),
          paymentIntentId: latestParkingSuccess.result.payments[0].id,
          moreHours: true,
          hours: hours,
        };
      }
    } else {
      // at the time of check in
      paymentData = {
        amount:
          Number(
            settingInfo.serviceCharge
              ? settingInfo.serviceCharge
              : Constants.SERVICE_CHARGE
          ) +
          Number(hours) * Number(selectedOwner.hourlyRate),
        // paymentToken: result.tokenId ? result.tokenId : result.sourceId,
        email: loggedInUserDetails.result.email,
        customerId: loggedInUserDetails.result.StripeCustomerId,
        ownerId: selectedOwner._id,
        timezone: moment_tz.tz.guess().replace("/", "-"),
        bookingId: bookingId,
        parkingSpace: selectedParkingSpace.value,
        hours: hours,
      };
    }
    if (paymentData) {
      if (data.cardId) {
        paymentData["cardId"] = data.cardId;
      } else {
        paymentData["paymentToken"] = data.paymentToken;
      }
      this.props.advancedPaymentAction(paymentData);
    }
  };
  onPayment = async () => {
    const { paymentMethodList } = this.props;

    if (paymentMethodList && paymentMethodList.result.length > 0) {
      this.setState({
        isModalVisible: true,
      });
    } else {
      this.addNewCard();
    }
  };

  onTipChange = (text) => {
    this.setState({ tip: text });
  };

  onAddTip = (amount) => {
    const { tip } = this.state;
    if (!tip) {
      this.toast.show("Please Enter tip amount");
    } else {
      this.setState({
        isTipAdded: true,
      });
    }
  };

  advancePaymentModalVisible = (visible) => {
    this.setState({
      openAdvancedPaymentModal: visible,
      hours: "",
      bookingId: null,
      selectedParkingSpace: null,
    });
  };

  onChangeHours = (text) => {
    this.setState({
      hours: text,
    });
  };

  onMoreHoursClick = () => {
    this.setState({
      openAdvancedPaymentModal: true,
      addMoreHours: true,
    });
  };

  onPaymentDoneClick = () => {
    const { latestParkingSuccess } = this.props;
    this.props.updateParkingStatusAction({
      parkingId: latestParkingSuccess.result._id,
    });
  };

  onSelectParkinSpace = (selectedParkingSpace) => {
    this.setState({
      selectedParkingSpace,
    });
  };

  onPaymentMethodDeleteClick = (deleteCardId) => {
    this.setState(
      {
        isModalVisible: false,
      },
      () => {
        setTimeout(() => {
          this.setState({
            deleteCardId,
            isDeleteCardVisible: true,
          });
        }, 500);
      }
    );
  };

  deleteDriverCard = () => {
    let data = { cardId: this.state.deleteCardId };
    this.setState({ isDeleteCardVisible: false, deleteCardId: "" }, () => {
      this.props.deleteDriverCardAction(data);
    });
  };

  render() {
    let parkingLocations = this.props.ownersListSuccess;
    let {
      searchText,
      currentLocation,
      listViewDisplayed,
      distanceLocation,
      ownerProfileVisible,
      selectedOwner,
      bookingId,
      isTipAdded,
      tip,
      isLoading,
      isModalVisible,
      openAdvancedPaymentModal,
      hours,
      addMoreHours,
      selectedParkingSpace,
      isDeleteCardVisible,
    } = this.state;
    const {
      latestParkingSuccess,
      paymentClientTokenSuccess,
      loading,
      paymentMethodList,
      advancedPaymentSuccess,
      settingInfo,
    } = this.props;
    const isCheckIn =
      latestParkingSuccess &&
      latestParkingSuccess.result &&
      latestParkingSuccess.result.status &&
      latestParkingSuccess.result.status === "CheckIn";
    const isPaymentRemaining =
      latestParkingSuccess &&
      latestParkingSuccess.result &&
      latestParkingSuccess.result.status &&
      latestParkingSuccess.result.status === "CheckOut" &&
      latestParkingSuccess.result.paymentStatus !== 0;
    return (
      <KeyboardAvoidingView
        behavior={Platform.OS === "android" ? "" : "padding"}
        style={{ flex: 1 }}
      >
        <View style={styles.container}>
          <Toast
            ref={(toast) => {
              this.toast = toast;
            }}
            position={"top"}
            style={{ height: "auto", zIndex: 99999 }}
            textStyle={{
              color: theme.colors.white,
              fontFamily: theme.fontFamily.regular,
              fontSize: theme.fontSize.verySmall,
            }}
          />
          <SafeAreaView>
            <MapComponent
              mapRef={(ref) => (this.mapRef = ref)}
              data={this.state}
              getMapRegion={this.getMapRegion}
              onMarkerPress={this.onMarkerPress}
              parkingLocations={parkingLocations}
              setCurrentLocation={this.setCurrentLocation}
              latestParkingSuccess={latestParkingSuccess}
              selectedOwner={selectedOwner}
            />
          </SafeAreaView>
          <SearchBar
            googleCompRef={(comp) => (this.googleCompRef = comp)}
            listViewDisplayed={listViewDisplayed}
            searchText={searchText}
            onAutoCompletePress={this.onAutoCompletePress}
            onClearText={this.onClearText}
            openDrawer={this.openDrawer}
          />
          <BottomContainer style={{ zIndex: 1 }}>
            <RowContainer
              style={{ justifyContent: "space-between", marginBottom: 0 }}
            >
              <RefreshButton
                onPress={() =>
                  this.props.getOwnersInRangeAction({
                    lat: currentLocation.latitude,
                    long: currentLocation.longitude,
                    date: moment().format("YYYY-MM-DD"),
                  })
                }
              >
                <CustomIcon name="refresh" height={20} width={20} />
              </RefreshButton>
              <NavigatorButton
                onPress={() => this.setLocation()}
                marginBottom={ownerProfileVisible ? 15 : 0}
              >
                <CustomIcon name="gps" height={20} width={20} />
              </NavigatorButton>
            </RowContainer>
            {isPaymentRemaining && (
              <PaymentContainer
                amount={latestParkingSuccess.result.amount}
                onPaymentClick={this.onPaymentClick}
                isTipAdded={isTipAdded}
                tip={tip}
                onAddTip={this.onAddTip}
                onTipChange={this.onTipChange}
                parkingData={latestParkingSuccess.result}
                onPaymentDoneClick={this.onPaymentDoneClick}
                settingInfo={settingInfo}
              ></PaymentContainer>
            )}
            {selectedOwner ? (
              <MarkerDetailsView
                selectedOwner={selectedOwner}
                currentLocation={currentLocation}
                distanceLocation={distanceLocation}
                onDirectionClick={this.onDirectionClick}
                ownerProfileHandler={this.ownerProfileHandler}
                isCheckIn={isCheckIn}
                isPaymentRemaining={isPaymentRemaining}
                onCheckInAndCheckoutClick={this.onCheckInAndCheckoutClick}
                onSelectTimeSlots={this.onSelectTimeSlots}
                bookingId={bookingId}
                onMoreHoursClick={this.onMoreHoursClick}
              />
            ) : null}
          </BottomContainer>
          <Modal
            isVisible={isModalVisible}
            onRequestClose={() => {
              this.setState({
                isModalVisible: false,
              });
            }}
            style={{ zIndex: 1 }}
          >
            <Toast
              ref={(toast) => {
                this.toastCardModal = toast;
              }}
              position={"top"}
              style={{ height: "auto", zIndex: 99999 }}
              textStyle={{
                color: theme.colors.white,
                fontFamily: theme.fontFamily.regular,
                fontSize: theme.fontSize.verySmall,
              }}
            />

            <View style={{ height: 250 }}>
              <View
                style={{
                  flex: 1,
                  backgroundColor: theme.colors.white,
                  borderRadius: 10,
                  padding: 10,
                  zIndex: 1,
                }}
              >
                <TouchableOpacity
                  style={{
                    width: 40,
                    height: 40,
                    position: "absolute",
                    top: -15,
                    right: -18,
                    alignSelf: "flex-end",
                    zIndex: 999,
                  }}
                  onPress={() => {
                    this.setState({
                      isModalVisible: false,
                    });
                  }}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 15 }}
                >
                  <View
                    style={{
                      height: 28,
                      width: 28,
                      borderRadius: 15,
                      elevation: 5,
                      justifyContent: "center",
                      alignItems: "center",
                      backgroundColor: theme.colors.white,
                      padding: 8,
                    }}
                  >
                    <CustomIcon name="close" height={12} width={12} />
                  </View>
                </TouchableOpacity>

                <CardModal
                  isModalVisible={isModalVisible}
                  showHeader={true}
                  closeCardModal={this.closeCardModal}
                  paymentMethodList={paymentMethodList}
                  addNewCard={this.addNewCard}
                  onPaymentMethodClick={this.onPaymentMethodClick}
                  onPaymentMethodDeleteClick={this.onPaymentMethodDeleteClick}
                />
              </View>
            </View>
          </Modal>
          {/* delete card confirmation modal */}
          <Modal
            isVisible={isDeleteCardVisible}
            onRequestClose={() => {
              this.setState(
                {
                  isDeleteCardVisible: false,
                  deleteCardId: "",
                },
                () => {
                  setTimeout(() => {
                    this.setState({
                      isModalVisible: true,
                    });
                  }, 500);
                }
              );
            }}
            style={{ zIndex: 4 }}
          >
            <View style={{ height: 100 }}>
              <View
                style={{
                  flex: 1,
                  backgroundColor: theme.colors.white,
                  borderRadius: 10,
                  padding: 10,
                  zIndex: 1,
                }}
              >
                <TouchableOpacity
                  style={{
                    width: 40,
                    height: 40,
                    position: "absolute",
                    top: -15,
                    right: -18,
                    alignSelf: "flex-end",
                    zIndex: 999,
                  }}
                  onPress={() => {
                    this.setState(
                      {
                        isDeleteCardVisible: false,
                        deleteCardId: "",
                      },
                      () => {
                        setTimeout(() => {
                          this.setState({
                            isModalVisible: true,
                          });
                        }, 500);
                      }
                    );
                  }}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 15 }}
                >
                  <View
                    style={{
                      height: 28,
                      width: 28,
                      borderRadius: 15,
                      elevation: 5,
                      justifyContent: "center",
                      alignItems: "center",
                      backgroundColor: theme.colors.white,
                      padding: 8,
                    }}
                  >
                    <CustomIcon name="close" height={12} width={12} />
                  </View>
                </TouchableOpacity>

                <View>
                  <Label
                    color={theme.colors.textBlackColor}
                    text="Are you sure you want to delete this card?"
                    fontSize={16}
                    fontFamily={theme.fontFamily.bold}
                  />
                  <View
                    style={{
                      alignItems: "center",
                      justifyContent: "center",
                      paddingTop: 10,
                      borderTopColor: theme.colors.lightGrey,
                      borderTopWidth: 1,
                      marginTop: 5,
                      flexDirection: "row",
                    }}
                  >
                    <Button
                      text={`Yes`}
                      height={30}
                      width={60}
                      fontSize={theme.fontSize.normalSmall}
                      clicked={() => this.deleteDriverCard()}
                    />
                    <Button
                      text={`No`}
                      height={30}
                      width={60}
                      style={{ marginLeft: 5 }}
                      border="#ED1C24"
                      color="#ED1C24"
                      fontSize={theme.fontSize.normalSmall}
                      clicked={() => {
                        this.setState(
                          {
                            isDeleteCardVisible: false,
                            deleteCardId: "",
                          },
                          () => {
                            setTimeout(() => {
                              this.setState({
                                isModalVisible: true,
                              });
                            }, 500);
                          }
                        );
                      }}
                    />
                  </View>
                </View>
              </View>
            </View>
          </Modal>

          <Modal
            isVisible={openAdvancedPaymentModal}
            onRequestClose={() => this.advancePaymentModalVisible(false)}
            style={{ margin: 0, padding: 0 }}
          >
            <Toast
              ref={(toast) => {
                this.toastModal = toast;
              }}
              position={"top"}
              style={{ height: "auto", zIndex: 99999 }}
              textStyle={{
                color: theme.colors.white,
                fontFamily: theme.fontFamily.regular,
                fontSize: theme.fontSize.verySmall,
              }}
            />

            <KeyboardAvoidingView
              behavior={Platform.OS === "android" ? "" : "padding"}
            >
              <ScrollView
                contentContainerStyle={{
                  flexGrow: 1,
                  paddingBottom: 50,
                }}
                keyboardShouldPersistTaps="always"
                showsVerticalScrollIndicator={false}
              >
                <TouchableOpacity
                  style={{
                    position: "relative",
                    bottom: -15,
                    alignSelf: "flex-end",
                    zIndex: 999,
                    height: 25,
                    width: 25,
                    justifyContent: "center",
                    alignItems: "center",
                    backgroundColor: "white",
                    borderRadius: 50,
                    shadowColor: "#000",
                    shadowOffset: {
                      width: 0,
                      height: 2,
                    },
                    shadowOpacity: 0.25,
                    shadowRadius: 3.84,
                    elevation: 5,
                  }}
                  onPress={() => this.advancePaymentModalVisible(false)}
                  hitSlop={{ top: 25, bottom: 25, left: 25, right: 15 }}
                >
                  <CustomIcon name="close" height={12} width={12} />
                </TouchableOpacity>
                <AdvancePaymentModal
                  closeModal={this.advancePaymentModalVisible}
                  hours={hours}
                  onChangeHours={this.onChangeHours}
                  selectedOwner={selectedOwner}
                  onSelectTimeSlots={this.onSelectTimeSlots}
                  bookingId={bookingId}
                  onPaymentClick={this.onPaymentClick}
                  addMoreHours={addMoreHours}
                  selectedParkingSpace={selectedParkingSpace}
                  onSelectParkinSpace={this.onSelectParkinSpace}
                  isCheckIn={isCheckIn}
                  settingInfo={settingInfo}
                />
              </ScrollView>
            </KeyboardAvoidingView>
          </Modal>
          <Loading loading={loading || isLoading} />
        </View>
      </KeyboardAvoidingView>
    );
  }
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
});

function mapDispatchToProps(dispatch) {
  return bindActionCreators(
    {
      getOwnersInRangeAction,
      checkInAction,
      checkOutAction,
      getDriversLatestParkingAction,
      getClientTokenAction,
      paymentAction,
      getLoggedInUserAction,
      getPaymentMethodAction,
      advancedPaymentAction,
      updateParkingStatusAction,
      getSettings,
      getLoggedInDriverAction,
      deleteDriverCardAction,
    },
    dispatch
  );
}

const mapStateToProps = (state) => {
  return {
    loading: state.mapReducer.loading,
    error: state.mapReducer.error,
    ownersListSuccess: state.mapReducer.ownersListSuccess,
    checkInSuccess: state.mapReducer.checkInSuccess,
    checkOutSuccess: state.mapReducer.checkOutSuccess,
    latestParkingSuccess: state.mapReducer.latestParkingSuccess,
    paymentSuccess: state.mapReducer.paymentSuccess,
    paymentClientTokenSuccess: state.mapReducer.paymentClientTokenSuccess,
    loggedInUserDetails: state.mapReducer.loggedInUserDetails,
    loggedInUserError: state.mapReducer.loggedInUserError,
    paymentMethodList: state.mapReducer.paymentMethodList,
    paymentMethodError: state.mapReducer.paymentMethodError,
    advancedPaymentSuccess: state.mapReducer.advancedPaymentSuccess,
    advancedPaymentError: state.mapReducer.advancedPaymentError,
    parkingStatusSuccess: state.mapReducer.parkingStatusSuccess,
    parkingStatusError: state.mapReducer.parkingStatusError,
    settingInfo: state.mapReducer.settingInfo,
    deleteDriverCardSuccess: state.mapReducer.deleteDriverCardSuccess,
    deleteDriverCardError: state.mapReducer.deleteDriverCardError,
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(MapScreen);
