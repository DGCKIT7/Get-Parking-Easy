import styled from "styled-components/native";
import theme from "../../theme";

export const StyledMainContainer = styled.View`
  width: 100%;
  padding-bottom: 10px;
`;

export const StyledLabelContainer = styled.View`
  flex-direction: row;
`;

export const StyledInput = styled.TextInput`
  border-width: 1px;
  border-color: #d7d7d7;
  margin-top: 5px;
  padding-horizontal: 10px;
  height: 50px;
  color: ${(props) => (props.color ? props.color : theme.colors.black)};
`;

export const StyledInputButton = styled.View`
  border-width: 1px;
  border-color: #d7d7d7;
  margin-top: 5px;
  padding-horizontal: 10px;
  height: 50px;
  align-items: center;
  justify-content: space-between;
  flex-direction: row;
  color: ${(props) => (props.color ? props.color : theme.colors.black)};
`;
