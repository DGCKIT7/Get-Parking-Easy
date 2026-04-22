import styled from "styled-components/native";
import theme from "../../theme";

export const Container = styled.View`
  flex: 1;
`;

export const Header = styled.View`
  height: 50px;
`;

export const HeaderContent = styled.View`
  height: 100%;
  flex-direction: row;
  align-items: center;
`;

export const BackButtonContainer = styled.TouchableOpacity`
  flex: 0.1;
  padding-left: 20px;
`;

export const ScreenNameContainer = styled.View`
  flex: 0.75;
  align-items: center;
  margin-top: -5px;
`;
export const ContainContainer = styled.View`
  flex: 1;
  margin: 50px 30px;
`;

export const ReviewSection = styled.TextInput`
  background-color: ${theme.colors.white};
  padding: 15px;
  width: 100%;
  height: 100px;
  margin: 20px 0px 30px;
  border: 1px solid ${theme.colors.addPhotoSection};
`;
