import React, { Component } from "react";
import { CustomIcon, Button, Label } from "../index";
import {
  DirectionContainer,
  RowContainer,
  LocationTextView,
  ButtonContainer,
} from "../../screens/map/style";
import theme from "../../theme";
import moment from "moment";
import { ScrollView, View, Text } from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";

const MarkerDetailsView = (props) => {
  let {
    selectedOwner,
    currentLocation,
    distanceLocation,
    onDirectionClick,
    ownerProfileHandler,
    isCheckIn,
    isPaymentRemaining,
    onCheckInAndCheckoutClick,
    onSelectTimeSlots,
    bookingId,
    onMoreHoursClick,
  } = props;
  let todaysAllocation = null,
    isAvailableCheckIn = [],
    disabledCheckIn = false;

  if (selectedOwner.allocation && selectedOwner.allocation.length > 0) {
    todaysAllocation = selectedOwner.allocation.find((each) => {
      return each.date === moment().format("YYYY-MM-DD");
    });
  }

  if (todaysAllocation && todaysAllocation.timeSlots.length > 0) {
    todaysAllocation = todaysAllocation.timeSlots.filter((each) => {
      let startTime = moment().set({
          hour: each.start.hour,
          minute: each.start.min,
        }),
        endTime = moment().set({
          hour: each.end.hour,
          minute: each.end.min,
        });
      if (each.isNextDay && each.isNextDay === true) {
        endTime = moment().add(1, "days").set({
          hour: each.end.hour,
          minute: each.end.min,
        });
      }

      if (
        moment().isBetween(startTime, endTime, "minute") ||
        moment(startTime).format("HH:mm") >= moment().format("HH:mm")
      ) {
        return each;
      }
    });
  }
  if (todaysAllocation && todaysAllocation.length > 0) {
    isAvailableCheckIn = todaysAllocation.filter((each) => {
      return each.available === false;
    });
    disabledCheckIn = isAvailableCheckIn.length === todaysAllocation.length;
  }
  if (todaysAllocation && todaysAllocation.length === 1) {
    bookingId = todaysAllocation[0];
  }
  return (
    <DirectionContainer>
      <View
        style={{
          flexDirection: "row",
          paddingBottom: 5,
          paddingTop: 3,
          paddingHorizontal: 10,
        }}
      >
        <Label
          color={theme.colors.textBlueColor}
          text={
            selectedOwner.address
              ? `${selectedOwner.address}${
                  selectedOwner.landMark ? ` , ${selectedOwner.landMark}` : ""
                }`
              : currentLocation.address.substring(0, 24) + "... "
          }
          fontSize={theme.fontSize.normalSmall}
          fontFamily={theme.fontFamily.bold}
          style={{ flex: 0.95, flexWrap: "wrap" }}
        />
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <Label
            color={theme.colors.textBlackColor}
            text={". "}
            fontSize={theme.fontSize.midSmall}
            style={{
              paddingLeft: 0,
              marginBottom: 5,
              marginTop: 0,
              position: "relative",
              bottom: 2,
            }}
            fontFamily={theme.fontFamily.bold}
          />
          <CustomIcon name="car" color={theme.colors.textBlackColor} />
          <Label
            color={theme.colors.textBlackColor}
            text={
              selectedOwner &&
              distanceLocation &&
              distanceLocation.rows &&
              distanceLocation.rows.length > 0 &&
              distanceLocation.rows[0] &&
              distanceLocation.rows[0].elements &&
              distanceLocation.rows[0].elements.length > 0 &&
              distanceLocation.rows[0].elements[0] &&
              distanceLocation.rows[0].elements[0].duration
                ? distanceLocation.rows[0].elements[0].duration.text
                : " 3 min"
            }
            fontSize={theme.fontSize.midSmall}
            style={{
              paddingLeft: 3,
              marginBottom: 5,
              marginTop: 0,
              position: "relative",
              top: 2,
            }}
            fontFamily={theme.fontFamily.bold}
          />
        </View>
      </View>
      {/* <RowContainer>
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
          {todaysAllocation && todaysAllocation.length > 0
            ? todaysAllocation.map((each, i) => {
              return (
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={{
                    justifyContent: 'center',
                    height: 35,
                    paddingHorizontal: 15,
                    paddingVertical: 0,
                    backgroundColor:
                      bookingId && bookingId.id && bookingId.id === each.id && bookingId.available === true
                        ? theme.colors.skyBlue
                        : todaysAllocation.length === 1 && bookingId && bookingId.available === true
                          ? theme.colors.skyBlue
                          : '#e0e0e0',
                    borderRadius: 40,
                    marginRight: 5,
                    flex: 0.4,
                  }}
                  key={i}
                  onPress={() => {
                    if (each.available && !isCheckIn) {
                      onSelectTimeSlots(each);
                    }
                  }}
                >
                  <Label
                    color={
                      bookingId && bookingId.id && bookingId.id === each.id && bookingId.available === true
                        ? theme.colors.white
                        : todaysAllocation.length === 1 && bookingId && bookingId.available === true
                          ? theme.colors.white
                          : theme.colors.darkgrey
                    }
                    fontSize={theme.fontSize.verySmall}
                    text={`${each.start.hour &&
                      each.start.min >= 0 &&
                      moment()
                        .set({
                          hours: each.start.hour,
                          minutes: each.start.min,
                        })
                        .format('hh:mm a')} - ${each.end.hour &&
                        each.end.min >= 0 &&
                        moment()
                          .set({
                            hours: each.end.hour,
                            minutes: each.end.min,
                          })
                          .format('hh:mm a')}`}
                    fontFamily={theme.fontFamily.regular}
                    style={{ marginTop: 0, }}
                  />
                </TouchableOpacity>
              );
            })
            : null}
        </ScrollView>
      </RowContainer> */}
      <RowContainer style={{ flexWrap: "wrap" }}>
        <ButtonContainer>
          <Button
            text={"Directions"}
            height={30}
            width={95}
            background={theme.colors.buttonBlueColor}
            color={theme.colors.white}
            fontSize={theme.fontSize.normalSmall}
            clicked={onDirectionClick}
          />
        </ButtonContainer>
        <ButtonContainer>
          <Button
            text={"Owner's Profile"}
            height={30}
            width={120}
            background={theme.colors.buttonBlueColor}
            color={theme.colors.white}
            fontSize={theme.fontSize.normalSmall}
            clicked={() => ownerProfileHandler(true)}
          />
        </ButtonContainer>
        <ButtonContainer>
          <Button
            text={isCheckIn ? "Check Out" : "Check In"}
            height={30}
            width={90}
            border={
              isPaymentRemaining || (!isCheckIn && disabledCheckIn)
                ? theme.colors.darkGrey
                : theme.colors.buttonBlueColor
            }
            color={
              isPaymentRemaining || (!isCheckIn && disabledCheckIn)
                ? theme.colors.darkGrey
                : "#fff"
            }
            fontSize={theme.fontSize.normalSmall}
            disabled={(!isCheckIn && disabledCheckIn) || isPaymentRemaining}
            background={
              (!isCheckIn && disabledCheckIn) || isPaymentRemaining
                ? "#fff"
                : theme.colors.buttonBlueColor
            }
            clicked={() => onCheckInAndCheckoutClick(bookingId)}
          />
        </ButtonContainer>
      </RowContainer>
      {isCheckIn ? (
        <RowContainer>
          <ButtonContainer>
            <Button
              text={"Add More Hours"}
              height={30}
              width={140}
              background={theme.colors.buttonBlueColor}
              color={theme.colors.white}
              fontSize={theme.fontSize.normalSmall}
              clicked={() => onMoreHoursClick()}
            />
          </ButtonContainer>
        </RowContainer>
      ) : null}
    </DirectionContainer>
  );
};

export default MarkerDetailsView;
