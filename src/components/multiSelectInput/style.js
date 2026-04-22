import styled from "styled-components/native";
import theme from "../../theme";

export const StyledMainContainer = styled.View`
  background-color: ${theme.colors.white};
`;

export const StyledInput = styled.TouchableOpacity`
  border-width: 1px;
  border-color: ${(props) =>
    props.fromSignup
      ? props.error
        ? theme.colors.errorRedColor
        : props.success
        ? theme.colors.skyBlue
        : theme.colors.ownerInputBorderColor
      : "#d7d7d7"}
  height: ${(props) => (props.fromSignup ? "58px" : "50px")}
  padding-horizontal: 10px;
  align-items: center;
  flex-direction: row;
  margin-top: ${(props) => (props.fromSignup ? "0px" : "5px")}
  margin-bottom: 15px;
`;

export const StyledChip = styled.View`
  padding-vertical: 3px;
  padding-horizontal: 8px;
  background-color: #ebebeb;
  margin-right: 10px;
`;

export const StyledLabelContainer = styled.View`
  flex-direction: row;
`;
