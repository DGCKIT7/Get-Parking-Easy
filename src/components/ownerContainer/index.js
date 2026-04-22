import React, { Component } from "react";
import {
  View,
  TouchableOpacity,
  Text,
  Image,
  Dimensions,
  Linking,
} from "react-native";
import moment from "moment";
import { OwnerContainer, RowContainer } from "./style";
import theme from "../../theme";

const { height, width } = Dimensions.get("window");
export default class ownerContainer extends Component {
  onCall = (phoneNumber) => {
    Linking.openURL(`tel:${phoneNumber.toString()}`);
  };
  render() {
    const { selectedOwner } = this.props;
    let todaysAllocation = [];
    if (selectedOwner.allocation && selectedOwner.allocation.length > 0) {
      todaysAllocation = selectedOwner.allocation.find((each) => {
        return each.date === moment().format("YYYY-MM-DD");
      });
    }

    const cars = [
      { src: require("../../assets/hatch.jpg"), value: "hatch" },
      {
        src: require("../../assets/convertible.jpg"),
        value: "convertible",
      },
      { src: require("../../assets/coupe.jpg"), value: "coupe" },
      { src: require("../../assets/saloon.jpg"), value: "saloon" },
      { src: require("../../assets/mpv.jpg"), value: "mpv" },
      { src: require("../../assets/micro.jpg"), value: "micro" },
      { src: require("../../assets/small-suv.jpg"), value: "smallSuv" },
      { src: require("../../assets/large-suv.jpg"), value: "largeSuv" },
      { src: require("../../assets/small-van.jpg"), value: "smallVan" },
      { src: require("../../assets/large-van.jpg"), value: "largeVan" },
      { src: require("../../assets/truck-cab.jpg"), value: "truckCab" },
      { src: require("../../assets/pick-up-truck.jpg"), value: "truckPicup" },
    ];
    const driverCar = cars.find((d) => d.value === selectedOwner.carSize);
    let parkingSpace = [];
    if (selectedOwner.parkingSpace && selectedOwner.parkingSpace.length > 0) {
      parkingSpace = selectedOwner.parkingSpace.sort((a, b) => {
        let comparison = 0;
        if (a.value > b.value) {
          comparison = 1;
        } else if (a.value < b.value) {
          comparison = -1;
        }
        return comparison;
      });
    }

    return (
      <OwnerContainer showsVerticalScrollIndicator={false}>
        <RowContainer>
          <Label
            color={theme.colors.textBlueColor}
            text="Name: "
            fontSize={theme.fontSize.normal}
            fontFamily={theme.fontFamily.bold}
            style={{ flex: 0.4, flexWrap: "wrap" }}
          />
          <Label
            text={
              selectedOwner.name
                ? selectedOwner.name
                : selectedOwner.fname && selectedOwner.lname
                ? `${selectedOwner.fname} ${selectedOwner.lname}`
                : selectedOwner.fname
            }
            fontSize={theme.fontSize.medium}
            fontFamily={theme.fontFamily.bold}
            style={{ flex: 0.6, flexWrap: "wrap" }}
            color={theme.colors.textBlackColor}
          />
        </RowContainer>
        <RowContainer>
          <Label
            color={theme.colors.textBlueColor}
            text="Phone Number: "
            fontSize={theme.fontSize.normal}
            fontFamily={theme.fontFamily.bold}
            style={{ flex: 0.4, flexWrap: "wrap" }}
          />
          <TouchableOpacity
            style={{ flex: 0.6, flexWrap: "wrap" }}
            onPress={() => this.onCall(selectedOwner.phoneNumber)}
          >
            <Label
              text={`${
                selectedOwner.phoneNumber.toString().substring(0, 3) +
                `-` +
                selectedOwner.phoneNumber.toString().substring(3, 6) +
                `-` +
                selectedOwner.phoneNumber.toString().substring(6, 10)
              }`}
              fontSize={theme.fontSize.medium}
              fontFamily={theme.fontFamily.bold}
              color={theme.colors.textBlueColor}
              style={{ textDecorationLine: "underline" }}
            />
          </TouchableOpacity>
        </RowContainer>
        <RowContainer>
          <Label
            color={theme.colors.textBlueColor}
            text="Car Type: "
            fontSize={theme.fontSize.normal}
            fontFamily={theme.fontFamily.bold}
            style={{ flex: 0.4, flexWrap: "wrap" }}
          />
          <View style={{ flex: 0.6, flexWrap: "wrap" }}>
            <Image
              style={{
                height: 135,
                width: 135,
                marginTop: -10,
              }}
              resizeMode={"contain"}
              source={driverCar.src}
            />
          </View>
          {/* <Label
            color={theme.colors.darkgrey}
            text={selectedOwner.carSize}
            fontSize={theme.fontSize.medium}
            fontFamily={theme.fontFamily.bold}
            style={{ flex: 1, flexWrap: "wrap" }}
          /> */}
        </RowContainer>

        <RowContainer style={{ flexDirection: "column" }}>
          <Label
            color={theme.colors.textBlueColor}
            text="Address"
            fontSize={theme.fontSize.normal}
            fontFamily={theme.fontFamily.bold}
          />
          <Label
            text={`${selectedOwner.address}${
              selectedOwner.landMark ? ` , ${selectedOwner.landMark}` : ""
            }, ${selectedOwner.zipCode}`}
            fontSize={theme.fontSize.medium}
            fontFamily={theme.fontFamily.bold}
            color={theme.colors.textBlackColor}
          />
        </RowContainer>
        <View
          style={{
            width: "100%",
            borderWidth: 0.5,
            marginVertical: 10,
            borderColor: "gray",
          }}
        />
        <RowContainer>
          <Label
            color={theme.colors.textBlueColor}
            text="Available Time: "
            fontSize={theme.fontSize.normal}
            fontFamily={theme.fontFamily.bold}
            style={{ flex: 0.4, flexWrap: "wrap" }}
          />
          <View style={{ flex: 0.6, flexWrap: "wrap" }}>
            {todaysAllocation && todaysAllocation.timeSlots.length > 0
              ? todaysAllocation.timeSlots.map((each, i) => {
                  return (
                    <Label
                      key={i}
                      text={`${
                        each.start.hour &&
                        each.start.min >= 0 &&
                        moment()
                          .set({
                            hours: each.start.hour,
                            minutes: each.start.min,
                          })
                          .format("hh:mm a")
                      } - ${
                        each.end.hour &&
                        each.start.min >= 0 &&
                        moment()
                          .set({
                            hours: each.end.hour,
                            minutes: each.start.min,
                          })
                          .format("hh:mm a")
                      }${
                        todaysAllocation.timeSlots.length - 1 === i ? "" : ""
                      }`}
                      fontSize={theme.fontSize.medium}
                      fontFamily={theme.fontFamily.bold}
                      style={{ marginTop: 5 }}
                      color={theme.colors.textBlackColor}
                    />
                  );
                })
              : null}
          </View>
        </RowContainer>
        <View
          style={{
            width: "100%",
            borderWidth: 0.5,
            marginVertical: 10,
            borderColor: "gray",
          }}
        />
        <RowContainer style={{ flexDirection: "column" }}>
          {selectedOwner.parkingSpace &&
          selectedOwner.parkingSpace.length > 0 ? (
            <Label
              color={theme.colors.textBlueColor}
              text="Parking Space"
              fontSize={theme.fontSize.normal}
              fontFamily={theme.fontFamily.bold}
            />
          ) : null}
          {selectedOwner.parkingSpace && selectedOwner.parkingSpace.length > 0
            ? parkingSpace.map((each) => {
                return (
                  <Label
                    key={each.value}
                    text={`${each.value}`}
                    fontSize={theme.fontSize.medium}
                    fontFamily={theme.fontFamily.bold}
                    color={theme.colors.textBlackColor}
                  />
                );
              })
            : null}
        </RowContainer>
        <View
          style={{
            width: "100%",
            borderWidth: 0.5,
            marginVertical: 10,
            borderColor: "gray",
          }}
        />
        <View style={{ marginLeft: 10 }}>
          <Label
            text={`Attention!!! `}
            fontSize={theme.fontSize.medium}
            fontFamily={theme.fontFamily.bold}
            color={theme.colors.textBlueColor}
          />
          <Label
            text={`Picture is a example of a standard parking space and not selected homeowner driveway.`}
            fontSize={theme.fontSize.medium}
            fontFamily={theme.fontFamily.bold}
            color={theme.colors.textBlackColor}
          />
          <View
            style={{
              width: 260,
              height: 450,
              marginTop: 15,
              marginBottom: 30,
              overflow: "hidden",
              borderRadius: 5,
            }}
          >
            <Image
              style={{
                width: `100%`,
                top: 0,
                height: `100%`,
              }}
              resizeMode="cover"
              source={require("../../assets/parkingSpace.jpeg")}
            />
          </View>
        </View>
        {/* <View
          style={{
            width: "85%",
              height:400,
            marginVertical:30
          }}
        >
          <Image
            style={{
              width: "85%",
              height:400,
              borderRadius:5,
            }}
            resizeMode="contain"
            source={require('../../assets/parkingSpace.jpeg')}
          />
        </View> */}
      </OwnerContainer>
    );
  }
}
