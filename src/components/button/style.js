import styled from "styled-components/native";
import theme from "../../theme";

export const StyledButton = styled.TouchableOpacity`
  background: ${(props) =>
    props.background ? props.background : theme.colors.white};
  border: ${(props) =>
    props.border ? props.border : theme.colors.buttonBlueColor};
  align-items: center;
  justify-content: center;
  height: ${(props) => (props.height ? props.height : 45)};
  width: ${(props) => (props.width ? props.width : `100%`)};
  border-radius: ${(props) => (props.borderRadius ? props.borderRadius : 50)};
`;

export const StyledText = styled.Text`
  font-size: ${(props) =>
    props.fontSize ? props.fontSize : theme.fontSize.medium};
  color: ${(props) => (props.color ? props.color : theme.colors.textBlueColor)};
  font-family: ${(props) =>
    props.fontFamily ? props.fontFamily : theme.fontFamily.regular};
`;
