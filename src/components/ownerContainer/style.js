import styled from "styled-components/native";
import theme from "../../theme";

export const OwnerContainer = styled.ScrollView`
  background-color: ${theme.colors.white};
  border-radius: 10;
  width: 100%;
  padding: 10px 10px;
`;
export const RowContainer = styled.View`
  flex-direction: row;
  align-items: flex-start;
  padding: 0px 10px;
  flex-wrap: nowrap;
  width: 100%;
`;
