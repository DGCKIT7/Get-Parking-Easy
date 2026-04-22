import React from "react";
import { CustomIcon } from "../index";
import { Button } from "./style";
import theme from "../../theme";

const RoundButton = props => {
  const { onClick, iconName } = props;
  return (
    <Button {...props} onPress={onClick}>
      <CustomIcon
        name={iconName}
        color={props.background ? theme.colors.white : theme.colors.skyBlue}
      />
    </Button>
  );
};

export default RoundButton;
