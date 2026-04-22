import styled from "styled-components/native";

export const StyledView = styled.View`
  align-items: ${(props) => (props.align ? props.align : "stretch")};
`;

export const StyledCloseButton = styled.TouchableOpacity`
  position: relative;
  bottom: -13px;
  right: ${(props) => (props.right ? props.right : -12)}px;
  align-self: flex-end;
  z-index: 999;
  height: 25px;
  width: 25px;
  justify-content: center;
  align-items: center;
  background-color: white;
  border-radius: 50;
  shadow-color: #000;
`;
