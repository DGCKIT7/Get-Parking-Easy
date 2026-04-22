import styled from "styled-components/native";
import theme from "../../theme";
import { Dimensions } from "react-native";
const { width } = Dimensions.get("window");

export const StyledBox = styled.TouchableOpacity`
  background-color: ${theme.colors.skyBlueThree};
  align-items: center;
  width: ${width - 40}px;
  justify-content: center;
  margin-bottom: 10px;
  height: 50px;
  flex-direction: row;
`;
