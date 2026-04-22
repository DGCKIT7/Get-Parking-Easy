import styled from "styled-components/native";

export const CarsContainer = styled.View`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  margin-top: ${(props) => (props.fromSignup ? "-5px" : "20px")};
  margin-bottom: 20px;
`;
