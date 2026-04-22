import React from "react";
import { Label } from "..";
import theme from "../../theme";
import { StyledBox } from "./style";

const DashboardQuickLink = ({ firstLabel, secondLabel, onPress, disabled }) => {
  return (
    <StyledBox onPress={onPress} disabled={disabled}>
      {firstLabel ? (
        <Label
          text={`${firstLabel} `}
          color={theme.colors.white}
          fontSize={theme.fontSize.normalSmall}
          fontFamily={theme.fontFamily.regular}
          top="0"
        />
      ) : null}
      <Label
        text={secondLabel}
        color={theme.colors.white}
        fontSize={theme.fontSize.normalSmall}
        fontFamily={theme.fontFamily.regular}
        top="1"
      />
    </StyledBox>
  );
};

export default DashboardQuickLink;
