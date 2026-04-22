import styled from "styled-components/native";
import theme from "../../theme";

export const Container = styled.View`
  flex-direction: row;
  width: ${(props) => (props.width ? props.width : `100%`)};
  height: 40px;
  background-color: ${(props) =>
    props.backgroundColor ? props.backgroundColor : "transparent"};
  margin-left: ${(props) => (props.marginLeft ? props.marginLeft : 0)}px;
`;
export const RoundContainer = styled.View`
  height: 35;
  width: 35;
  border-radius: 20;
  border-width: 1;
  align-items: center;
  justify-content: center;
  border-color: ${(props) => theme.colors.buttonBlueColor};
`;
export const IconContainer = styled.View`
  flex: 0.15;
  padding-top: 8;
`;
export const InputContainer = styled.View`
  flex: ${(props) => (props.flex ? props.flex : 0.1)};
  width: 100%;
  flex-direction: row;
  border-bottom-width: 1px;
  border-bottom-color: ${(props) =>
    props.border ? props.border : theme.colors.darkGrey};
  justify-content: space-between;
  padding: 5px 35px 0px 0px;
`;
export const TextInputView = styled.TextInput`
  width: 100%;
  font-size: ${(props) =>
    props.fontSize ? props.fontSize : theme.fontSize.normal};
  color: ${(props) =>
    props.placeholderTextColor
      ? props.placeholderTextColor
      : theme.colors.inputTextColor};
  padding: 5px 15px 5px 5px;
  padding-left: ${(props) => (props.paddingLeft ? props.paddingLeft : 5)};
  background-color: "rgba(0,0,0,0)";

  position: relative;
`;
