import styled from "styled-components/native";
import theme from "../../theme";

export const StyledMainContainer = styled.View`
  display: flex;
  flex-direction: row;
  padding-horizontal: 3px;
  border-bottom-color: ${theme.colors.white};
  border-bottom-width: 1px;
  align-items: center;
  width: 100%;
  height: 60px;
`;
