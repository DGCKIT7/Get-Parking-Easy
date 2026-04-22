import styled from "styled-components/native";
import theme from "../../theme";

export const StyledButtonContainer = styled.TouchableOpacity`
  background: ${(props) =>
    props.background ? props.background : theme.colors.buttonBlueColor};
  border: ${(props) =>
    props.border ? props.border : theme.colors.buttonBlueColor};
  align-items: center;
  justify-content: center;
  height: ${(props) => (props.height ? props.height : 45)};
  width: ${(props) => (props.width ? props.width : `100%`)};
  border-radius: ${(props) => (props.borderRadius ? props.borderRadius : 0)};
  display: flex;
  flex-direction: row;
`;

export const StyledText = styled.Text`
  font-size: ${(props) =>
    props.fontSize ? props.fontSize : theme.fontSize.normal};
  color: ${(props) => (props.color ? props.color : theme.colors.white)};
  font-family: ${(props) =>
    props.fontFamily ? props.fontFamily : theme.fontFamily.regular};
  font-weight: 400;
`;
