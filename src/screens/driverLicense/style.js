import styled from "styled-components/native";
import theme from "../../theme";

export const MainContainer = styled.View`
  flex: 1;
`;

export const ScreenNameContainer = styled.View`
  margin: 0px 0px 30px;
  align-items: center;
  justify-content: center;
  height: 100%;
`;

export const InfoContainer = styled.View`
  margin-bottom: 30px;
  padding-top: 20px;
`;

export const TextInputContainer = styled.View`
  margin: 5px 0px;
`;

export const ButtonContainer = styled.View`
  margin-bottom: 5px;
`;

export const FormContainer = styled.ScrollView`
  flex: 0.7;
  margin: 0px 30px;
`;

export const ImageContainer = styled.View`
  border-radius: 5px;
  background-color: ${theme.colors.addPhotoSection};
  margin-bottom: 30px;
`;
