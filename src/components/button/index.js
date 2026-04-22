import React from "react";

import { StyledButton, StyledText } from "./style";

export default Button = props => {
  const { clicked, text,disabled } = props;
  return (
    <StyledButton {...props} onPress={clicked} disabled={disabled}>
      <StyledText {...props}>{text}</StyledText>
    </StyledButton>
  );
};
