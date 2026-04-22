import React from "react";
import { Text, View } from "react-native";
import DatePicker from "react-native-date-picker";
import { Label } from "..";
import theme from "../../theme";

const TimePicker = ({ value, setValue, mode = "time", error }) => {
  return (
    <View style={{ backgroundColor: "#fff", alignItems: "center" }}>
      <DatePicker
        date={value ? new Date(value) : new Date()}
        onDateChange={setValue}
        mode={mode}
        minuteInterval={30}
        style={{ backgroundColor: "#fff" }}
      />
      {error ? (
        <Label
          text={error}
          color={theme.colors.errorRedColor}
          fontSize={theme.fontSize.verySmall}
          fontFamily={theme.fontFamily.regular}
          // top="0"
          style={{ marginBottom: 5 }}
        />
      ) : null}
    </View>
  );
};

export default TimePicker;
