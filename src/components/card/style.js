import styled from "styled-components/native";
import theme from "../../theme";

export const MainContainer = styled.View`
 
  margin-top: 8px;
`;
export const RowContainer = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 2px 10px 0px 10px;
  flex-wrap: nowrap;
  width: 100%;
`;
export const InputBox = styled.View`
  width: 50px;
  border-width: 1px;
  border-color: ${theme.colors.darkGrey};
  flex-direction: row;
  align-items: center;
  padding-left: 3px;
  height: 24px;
  margin-top: 1px;
`;

export const TextInputView = styled.TextInput`
  width: 40px;
  padding: 0px 3px 0px 0px;
  font-size: ${theme.fontSize.normalSmall};
  font-family: ${theme.fontFamily.bold};
  color: ${theme.colors.labelColor};
  height: 24px;
`;
