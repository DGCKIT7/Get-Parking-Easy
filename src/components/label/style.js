import styled from "styled-components/native";
import theme from "../../theme";

export const StyledText = styled.Text`
  color: ${(props) => (props.color ? props.color : theme.colors.labelColor)};
  font-size: ${(props) =>
    props.fontSize ? props.fontSize : theme.fontSize.small};
  font-family: ${(props) =>
    props.fontFamily ? props.fontFamily : theme.fontFamily.regular};
  margin-top: ${(props) => (props.top ? props.top : "5px")};
`;
