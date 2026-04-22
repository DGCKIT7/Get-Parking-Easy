import React from "react";
import { Image } from "react-native";
import { StyledButtonContainer, StyledText } from "./style";

const NewButton = (props) => {
  const { buttonText, containerStyle, onPress, icon, disabled } = props;
  return (
    <StyledButtonContainer
      {...props}
      style={containerStyle}
      onPress={onPress}
      disabled={disabled}
    >
      {icon && (
        <Image
          source={icon}
          style={{ height: 30, width: 30, marginRight: 10 }}
          resizeMode="contain"
        />
      )}
      <StyledText {...props}>{buttonText}</StyledText>
    </StyledButtonContainer>
  );
};

export default NewButton;
