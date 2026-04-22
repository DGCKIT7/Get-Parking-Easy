import styled from "styled-components/native";
import theme from "../../theme";

export const ParkingDetailsContainer = styled.View`
  background-color: ${theme.colors.white};
  height: auto;
  border-radius: 10;
  elevation: 5;
  padding: 10px 10px 15px 10px;
  margin: 10px;
`;

export const RowContainer = styled.View`
  flex-direction: row;
  align-items: flex-start;
  flex-wrap: nowrap;
`;
