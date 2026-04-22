import styled from "styled-components/native";
import theme from "../../theme";

export const StyledHR = styled.View`
  background: ${(props) =>
    props.background ? props.background : theme.colors.white};
  height: 1px;
`;
