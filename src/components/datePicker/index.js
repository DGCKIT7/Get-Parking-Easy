import React from "react";
import moment from "moment";
import { Calendar } from "react-native-calendars";

const DatePicker = ({ onDaySelect, minDate }) => {
  return (
    <Calendar
      onDayPress={(day) => {
        onDaySelect(day);
      }}
      minDate={minDate ? moment(minDate).add(1, "day").format() : null}
      enableSwipeMonths={true}
    />
  );
};

export default DatePicker;
