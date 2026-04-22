import React from "react";
import {
  View,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import moment from "moment";
import theme from "../../theme";
import { CustomIcon, Label, TextInput } from "../index";
import {
  ContainContainer,
  TimeSlotContainer,
  ButtonContainer,
  RowContainer,
} from "./style.js";
import { Constants } from "../../lib/constants";

const AdvancePaymentModal = (props) => {
  const {
    closeModal,
    hours,
    onChangeHours,
    selectedOwner,
    bookingId,
    onSelectTimeSlots,
    onPaymentClick,
    addMoreHours,
    selectedParkingSpace,
    onSelectParkinSpace,
    settingInfo,
  } = props;
  let timeSlots = null;
  let total =
    selectedOwner && hours && hours > 0
      ? selectedOwner.hourlyRate * hours +
        (addMoreHours
          ? 0
          : Number(
              settingInfo.serviceCharge
                ? settingInfo.serviceCharge
                : Constants.SERVICE_CHARGE
            ))
      : 0;
  if (
    selectedOwner &&
    selectedOwner.allocation &&
    selectedOwner.allocation.length > 0
  ) {
    timeSlots = selectedOwner.allocation.find((each) => {
      return each.date === moment().format("YYYY-MM-DD");
    });
  }

  if (timeSlots && timeSlots.timeSlots.length > 0) {
    timeSlots = timeSlots.timeSlots.filter((each) => {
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

  return (
    <View
      style={{
        backgroundColor: theme.colors.white,
        borderRadius: 10,
        padding: 10,
        marginHorizontal: 10,
        zIndex: 1,
      }}
    >
      <ContainContainer style={{ justifyContent: "center" }}>
        {!addMoreHours ? (
          <TimeSlotContainer>
            <Label
              text={"Select time slot"}
              fontSize={theme.fontSize.normal}
              color={theme.colors.textBlueColor}
            />
            <View
              style={{
                paddingTop: 4,
                height:
                  timeSlots && timeSlots.length > 2
                    ? 120
                    : timeSlots && timeSlots.length === 1
                    ? 50
                    : 90,
              }}
            >
              <ScrollView showsVerticalScrollIndicator={false}>
                {timeSlots && timeSlots.length > 0
                  ? timeSlots.map((each, i) => {
                      return (
                        <TouchableOpacity
                          activeOpacity={0.8}
                          style={{
                            justifyContent: "center",
                            height: 35,
                            paddingHorizontal: 15,
                            paddingVertical: 0,
                            marginVertical: 5,
                            backgroundColor:
                              bookingId &&
                              bookingId.id &&
                              bookingId.id === each.id &&
                              bookingId.available === true
                                ? theme.colors.buttonBlueColor
                                : "#e0e0e0",
                            borderRadius: 40,
                            marginRight: 5,
                            flex: 0.4,
                          }}
                          key={i}
                          onPress={() => {
                            if (each.available) {
                              onSelectTimeSlots(each);
                            }
                          }}
                        >
                          <Label
                            color={
                              bookingId &&
                              bookingId.id &&
                              bookingId.id === each.id &&
                              bookingId.available === true
                                ? theme.colors.white
                                : theme.colors.darkgrey
                            }
                            fontSize={theme.fontSize.verySmall}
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
                              each.end.min >= 0 &&
                              moment()
                                .set({
                                  hours: each.end.hour,
                                  minutes: each.end.min,
                                })
                                .format("hh:mm a")
                            }`}
                            fontFamily={theme.fontFamily.regular}
                            style={{ marginTop: 0 }}
                          />
                        </TouchableOpacity>
                      );
                    })
                  : null}
              </ScrollView>
            </View>
          </TimeSlotContainer>
        ) : null}
        <View style={{ paddingTop: 3 }}>
          <Label
            text={
              addMoreHours
                ? "Enter the amount of hours you would like to park"
                : "Enter the amount of hours you would like to park"
            }
            fontSize={theme.fontSize.normal}
            color={theme.colors.textBlueColor}
          />

          <TextInput
            placeholder="Enter hours"
            onChangeText={(text) => {
              var isValid = /^[0-9.]+$/.test(text);
              if (text && isValid && text.length <= 5 && text <= 48) {
                onChangeHours(text);
              } else if (!isValid) {
                onChangeHours(text);
              }
            }}
            value={hours}
            keyboardType="numeric"
            style={{ paddingTop: 3 }}
          />
        </View>
        {!addMoreHours ? (
          <View style={{ paddingTop: 6 }}>
            <Label
              text={"Select parking space"}
              fontSize={theme.fontSize.normal}
              color={theme.colors.textBlueColor}
            />
            <View
              style={{
                height: 45,
                flexDirection: "row",
              }}
            >
              {selectedOwner.parkingSpace &&
              selectedOwner.parkingSpace.length > 0
                ? selectedOwner.parkingSpace.map((each, i) => {
                    return (
                      <TouchableOpacity
                        activeOpacity={0.8}
                        style={{
                          justifyContent: "center",
                          height: 35,
                          alignItems: "center",
                          marginVertical: 5,
                          backgroundColor:
                            selectedParkingSpace &&
                            selectedParkingSpace.value === each.value
                              ? theme.colors.buttonBlueColor
                              : "#e0e0e0",
                          borderRadius: 40,
                          marginRight: 5,
                          width: 90,
                        }}
                        key={i}
                        onPress={() => {
                          onSelectParkinSpace(each);
                        }}
                      >
                        <Label
                          color={
                            selectedParkingSpace &&
                            selectedParkingSpace.value === each.value
                              ? theme.colors.white
                              : theme.colors.darkgrey
                          }
                          fontSize={theme.fontSize.verySmall}
                          text={each.value}
                          fontFamily={theme.fontFamily.regular}
                          style={{ marginTop: 0 }}
                        />
                      </TouchableOpacity>
                    );
                  })
                : null}
            </View>
          </View>
        ) : null}
        <RowContainer style={{ paddingTop: 4 }}>
          <Label
            color={theme.colors.textBlackColor}
            text="Hourly Rate"
            fontSize={theme.fontSize.normalSmall}
            fontFamily={theme.fontFamily.bold}
          />
          <Label
            color={theme.colors.textBlackColor}
            text={`$${Number(
              selectedOwner ? selectedOwner.hourlyRate : 0
            ).toFixed(2)}`}
            fontSize={theme.fontSize.normalSmall}
            fontFamily={theme.fontFamily.bold}
          />
        </RowContainer>
        {!addMoreHours ? (
          <RowContainer style={{ paddingTop: 2 }}>
            <Label
              color={theme.colors.textBlackColor}
              text="Service Charges"
              fontSize={theme.fontSize.normalSmall}
              fontFamily={theme.fontFamily.bold}
            />
            <Label
              color={theme.colors.textBlackColor}
              text={`$${Number(
                settingInfo.serviceCharge
                  ? settingInfo.serviceCharge
                  : Constants.SERVICE_CHARGE
              ).toFixed(2)}`}
              fontSize={theme.fontSize.normalSmall}
              fontFamily={theme.fontFamily.bold}
            />
          </RowContainer>
        ) : null}
        <ButtonContainer
          style={{
            paddingVertical:
              hours && hours > 0 && !addMoreHours ? 15 : addMoreHours ? 30 : 15,
          }}
        >
          <Button
            style={{
              shadowColor: "#000",
              shadowOffset: {
                width: 0,
                height: 1,
              },
              shadowOpacity: 0.22,
              shadowRadius: 2.22,
            }}
            text={`Pay $${total.toFixed(2)}`}
            height={40}
            width={200}
            disabled={hours && hours > 0 ? false : true}
            background={theme.colors.buttonBlueColor}
            color={theme.colors.white}
            fontSize={theme.fontSize.normal}
            clicked={() => {
              onPaymentClick();
            }}
          />
        </ButtonContainer>
      </ContainContainer>
    </View>
  );
};

export default AdvancePaymentModal;
