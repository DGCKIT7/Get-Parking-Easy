import moment from "moment";
import React from "react";
import { ImageBackground, View } from "react-native";
import CalendarStrip from "react-native-calendar-strip";

const CalendarStripComponent = ({ onDateChange, selectedDate }) => {
  return (
    <View style={{ height: 100, width: "100%" }}>
      <ImageBackground
        style={{ flex: 1 }}
        source={require("../../../assets/calendar_bg.png")}
      >
        <CalendarStrip
          scrollable
          style={{ height: "100%", paddingTop: 20, paddingBottom: 10 }}
          calendarHeaderStyle={{ color: "white" }}
          dateNumberStyle={{ color: "white" }}
          dateNameStyle={{ color: "white" }}
          iconContainer={{ flex: 0.1 }}
          iconLeftStyle={{ tintColor: "white" }}
          iconRightStyle={{ tintColor: "white" }}
          //   highlightDateNameStyle={{ color: "red" }}
          //   highlightDateNumberStyle={{ color: "red" }}
          onDateSelected={onDateChange}
          selectedDate={selectedDate ? moment(selectedDate) : moment()}
        />
      </ImageBackground>
    </View>
  );
};

export default CalendarStripComponent;
