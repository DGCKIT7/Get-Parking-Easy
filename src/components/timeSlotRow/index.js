import React from "react";
import { View, TouchableOpacity, StyleSheet, Dimensions } from "react-native";
import { Switch } from "react-native-switch";
import moment from "moment";

import { Label } from "../";
import theme from "../../theme";
import { convert24HourTo12Hour } from "../../lib/helperFunctions";

let width = Dimensions.get("window").width;

const TimeSlotRow = ({
  timeSlot,
  index,
  onTimeAllocationChange,
  toast,
  selectedDate,
}) => {
  const handleSwitchChange = () => {
    let customSelectedDate = moment(selectedDate)
      .set({ hour: Number(timeSlot.start.hour), minute: 0 })
      .toISOString();
    if (moment(customSelectedDate).isAfter(moment())) {
      if (
        timeSlot.isActive &&
        moment(customSelectedDate).diff(moment(), "minutes") < 30
      ) {
        toast.show(
          "You can only disable parking space available before 30 minutes from start time",
          2000
        );
        return;
      }
      onTimeAllocationChange(index, !timeSlot.isActive, timeSlot.isRepeat);
    } else {
      // toast.show("need to ask this text", 2000);
    }
  };

  const handleRepeatPress = () => {
    if (timeSlot.isActive || timeSlot.isRepeat) {
      onTimeAllocationChange(index, timeSlot.isActive, !timeSlot.isRepeat);
    } else {
      toast.show("Please select time slot", 2000);
    }
  };

  return (
    <View>
      <View style={styles.timeSlotRow}>
        <View style={styles.switchView}>
          <Switch
            value={timeSlot.isActive}
            onPress={() => handleSwitchChange()}
            // onValueChange={val => console.log(val)}
            renderActiveText={false}
            renderInActiveText={false}
            backgroundActive={"#35c75a"}
            backgroundInactive={"#e8e9eb"}
            circleActiveColor={"#fff"}
            circleInActiveColor={"#fff"}
            circleSize={20}
            barHeight={28}
            circleBorderWidth={0}
            switchWidthMultiplier={2.3}
          />
        </View>
        <View
          style={[
            styles.timeBox,
            {
              borderWidth: timeSlot.isActive ? 0 : 1,
              backgroundColor: timeSlot.isActive
                ? theme.colors.buttonBlueColor
                : "#fff",
            },
          ]}
        >
          <Label
            text={`${convert24HourTo12Hour(
              timeSlot.start.hour
            )} - ${convert24HourTo12Hour(
              timeSlot.end.hour,
              timeSlot.end.min
            )} `}
            color={timeSlot.isActive ? "#fff" : "#939595"}
            fontSize={theme.fontSize.normalSmall}
            fontFamily={theme.fontFamily.regular}
            top="0"
          />
        </View>
        <TouchableOpacity
          style={[
            styles.repeatButton,
            {
              borderWidth: timeSlot.isRepeat ? 0 : 1,
              backgroundColor: timeSlot.isRepeat
                ? theme.colors.buttonBlueColor
                : "#fff",
            },
          ]}
          onPress={() => handleRepeatPress()}
        >
          <Label
            text={!timeSlot.isRepeat ? "Repeat" : "Stop"}
            color={timeSlot.isRepeat ? "#fff" : "#939595"}
            fontSize={theme.fontSize.normalSmall}
            fontFamily={theme.fontFamily.regular}
            top="0"
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  timeSlotRow: {
    flexDirection: "row",
    width: "100%",
    marginBottom: 10,
  },
  timeBox: {
    borderColor: "#d7d7d7",
    borderWidth: 1,
    paddingHorizontal: 15,
    paddingVertical: 5,
    width: (width - 40) / 3 + 40,
    marginRight: 15,
    alignItems: "center",
  },
  switchView: {
    width: (width - 40) / 3 - 60,
    marginRight: 15,
  },
  repeatButton: {
    borderColor: "#d7d7d7",
    borderWidth: 1,
    paddingHorizontal: 25,
    paddingVertical: 5,
    width: (width - 40) / 3 - 5,
    alignItems: "center",
  },
  modalView: {
    backgroundColor: theme.colors.white,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 10,
  },
  modalFooter: {
    flexDirection: "row",
    paddingVertical: 10,
    // borderTopWidth: 0.5,
    // borderTopColor: "rgba(0,0,0,0.2)",
    width: "100%",
  },
  modalHeader: {
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    // borderBottomWidth: 0.5,
    // borderBottomColor: "rgba(0,0,0,0.2)",
    width: "100%",
  },
  modalBody: {
    paddingVertical: 10,
    alignItems: "center",
    justifyContent: "center",
  },
});

export default TimeSlotRow;
