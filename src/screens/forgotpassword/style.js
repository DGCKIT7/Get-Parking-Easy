import styled from "styled-components/native";
import theme from "../../theme";

export const MainContainer = styled.View`
  flex: 1;
`;

export const Header = styled.View`
  flex: 0.3;
`;

export const BackButtonContainer = styled.TouchableOpacity`
  flex: 0.25;
  padding-left: 20px;
  padding-top: 20px;
`;

export const ScreenNameContainer = styled.View`
  flex: 0.75;
  align-self: center;
`;

export const FormContainer = styled.View`
  flex: 0.7;
  margin: 0px 30px;
  justify-content: center;
`;

export const TextInputContainer = styled.View`
  flex-direction: row;
`;

export const ButtonContainer = styled.View`
  margin-top: 35px;
  margin-bottom: 5px;
`;

export const CountConainer = styled.View`
  align-items: flex-end;
`;
