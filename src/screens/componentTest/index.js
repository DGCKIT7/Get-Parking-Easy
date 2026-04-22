import React, { useState } from "react";
import { View } from "react-native";
import {
  Label,
  NewButton,
  OwnerProfileInput,
  TimePicker,
} from "../../components";
import theme from "../../theme";

const ComponentTest = () => {
  const [expiry, setExpiry] = useState("");

  return (
    <View
      style={{ flex: 1, paddingHorizontal: 20, paddingVertical: 30 }}
    ></View>
  );
};

export default ComponentTest;
