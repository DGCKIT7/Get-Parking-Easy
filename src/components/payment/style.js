import styled from "styled-components/native";
import theme from "../../theme";

export const MainContainer = styled.View`
  background-color: ${theme.colors.white};
  height: auto;
  border-radius: 10;
  elevation: 5;
  width: 100%;
  position: relative;
  padding: 10px 0px;
  margin-top: 15px;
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
  width: 80px;
  background-color:#fff;
  border-bottom-width: 1px;
  border-bottom-color: ${theme.colors.darkGrey};
  flex-direction: row;
  align-items: center;
  padding-left: 3px;
  height: 30px;
  margin-top: 1px;
`;

export const TextInputView = styled.TextInput`
  flex:1;
  text-align:right;
  padding: 2px 5px 0px 0px;
  font-size: ${theme.fontSize.normalSmall};
  font-family: ${theme.fontFamily.bold};
  color: ${theme.colors.labelColor};
  height: 30px;
`;
