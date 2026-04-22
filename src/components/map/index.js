import React, { Component } from "react";
import { Dimensions, Text, StyleSheet } from "react-native";
import MapView, { PROVIDER_GOOGLE, Marker, Polyline } from "react-native-maps";
import moment from "moment";

import theme from "../../theme";
import {
  Container,
  MarkerContainer,
  MarkerTextContainer,
  ToolTipContainer,
  ToolTipView,
  ImageContainer,
} from "./style.js";
const { height, width } = Dimensions.get("window");
import CustomIcon from "../icon";
export default class MapComponent extends Component {
  render() {
    let {
      data,
      getMapRegion,
      onMarkerPress,
      parkingLocations,
      mapRef,
      setCurrentLocation,
      latestParkingSuccess,
      selectedOwner,
    } = this.props;
    const { coords, currentLocation } = data;
    let ownersList = [],
      todaysAllocation = [];
    if (
      parkingLocations &&
      parkingLocations.result &&
      parkingLocations.result.length > 0
    ) {
      parkingLocations.result.map((each) => {
        if (each.allocation && each.allocation.length > 0) {
          todaysAllocation = each.allocation.find((each) => {
            return each.date === moment().format("YYYY-MM-DD");
          });
          if (todaysAllocation && todaysAllocation.timeSlots.length > 0) {
            todaysAllocation = todaysAllocation.timeSlots.filter((slot) => {
              let startTime = moment().set({
                  hour: slot.start.hour,
                  minute: slot.start.min,
                }),
                endTime = moment().set({
                  hour: slot.end.hour,
                  minute: slot.end.min,
                });
              if (slot.isNextDay && slot.isNextDay === true) {
                endTime = moment().add(1, "days").set({
                  hour: slot.end.hour,
                  minute: slot.end.min,
                });
              }
              if (
                moment().isBetween(startTime, endTime, "minute") ||
                moment(startTime).format("HH:mm") >= moment().format("HH:mm")
              ) {
                const dataExist = ownersList.find((d) => d._id === each._id);
                if (dataExist) {
                  return 0;
                } else {
                  return ownersList.push(each);
                }
              }
            });
          }
        }
      });
    }
    // console.log("ownersList", ownersList);
    return (
      <Container>
        <MapView
          mapType="standard"
          provider={PROVIDER_GOOGLE}
          ref={(ref) => (ref ? mapRef(ref) : null)}
          style={{
            height: height,
          }}
          showsUserLocation={true}
          showsMyLocationButton={false}
          showsCompass={true}
          followsUserLocation={true}
          loadingEnabled={true}
          toolbarEnabled={false}
          cacheEnabled={false}
          region={getMapRegion()}
          initialRegion={getMapRegion()}
        >
          <Marker
            pinColor={"blue"}
            draggable={true}
            coordinate={{
              latitude: currentLocation.latitude,
              longitude: currentLocation.longitude,
            }}
            onDragEnd={(e) => {
              const { coordinate } = e.nativeEvent;
              console.log("coordinate", coordinate);
              setCurrentLocation(coordinate.latitude, coordinate.longitude);
            }}
          >
            <CustomIcon name="marker" color={"blue"} />
          </Marker>

          {ownersList && ownersList.length > 0
            ? ownersList.map((ownerData, i) => {
                const latitude = ownerData["location"][0];
                const longitude = ownerData["location"][1];
                return (
                  <Marker
                    key={latitude + longitude + i}
                    pinColor={
                      selectedOwner && selectedOwner._id === ownerData._id
                        ? "red"
                        : "green"
                    }
                    coordinate={{ latitude, longitude }}
                    onPress={(e) => {
                      if (
                        latestParkingSuccess &&
                        (!latestParkingSuccess.result ||
                          (latestParkingSuccess.result &&
                            latestParkingSuccess.result.status &&
                            latestParkingSuccess.result.status !== "CheckIn"))
                      ) {
                        onMarkerPress(ownerData);
                      }
                      // const { coordinate } = e.nativeEvent;
                    }}
                  >
                    <MarkerContainer>
                      <MarkerTextContainer>
                        <Text
                          style={{
                            color: "white",
                            fontSize: 14,
                            fontFamily: theme.fontFamily.regular,
                          }}
                        >
                          ${ownerData.hourlyRate}/hr
                          {ownerData.distance &&
                          ownerData.distance.rows &&
                          ownerData.distance.rows.length > 0 &&
                          ownerData.distance.rows[0] &&
                          ownerData.distance.rows[0].elements &&
                          ownerData.distance.rows[0].elements.length > 0 &&
                          ownerData.distance.rows[0].elements[0] &&
                          ownerData.distance.rows[0].elements[0].duration
                            ? ` - ${ownerData.distance.rows[0].elements[0].duration.text}`
                            : null}
                        </Text>
                      </MarkerTextContainer>
                      <ToolTipContainer>
                        <ToolTipView />
                      </ToolTipContainer>
                      <ImageContainer>
                        <CustomIcon
                          name="marker"
                          color={
                            selectedOwner && selectedOwner._id === ownerData._id
                              ? "red"
                              : "green"
                          }
                        />
                      </ImageContainer>
                    </MarkerContainer>
                  </Marker>
                );
              })
            : null}
          {coords && coords.length > 0 ? (
            <Polyline coordinates={coords} strokeWidth={4} strokeColor="blue" />
          ) : null}
        </MapView>
      </Container>
    );
  }
}
