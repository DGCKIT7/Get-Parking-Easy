import styled from "styled-components/native";
import theme from "../../theme";
import { Platform } from "react-native";
import { isIphoneX } from "react-native-iphone-x-helper";

export const MainContainer = styled.View`
  flex: 1;
  background-color: ${theme.colors.white};
`;
export const SearchBarContainer = styled.View`
  position: absolute;
  width: 100%;
  top: ${isIphoneX() ? 50 : Platform.OS === "ios" ? 30 : 10};
  min-height: 50px;
  elevation: 5;
`;
export const TextInputContainer = styled.View`
  width: 230;
`;
export const DirectionContainer = styled.View`
  background-color: ${theme.colors.white};
  height: auto;
  border-radius: 10;
  elevation: 5;
  width: 100%;
  padding: 10px 0px;
  flex-wrap: wrap;
  margin-top: 10px;
`;
export const LocationTextView = styled.View``;
export const RowContainer = styled.View`
  margin-bottom: 8px;
  flex-direction: row;
  align-items: center;
  padding: 0px 10px;
  width: 100%;
`;
  // flex-wrap: nowrap;
export const ButtonContainer = styled.View`
  margin: 5px 5px 5px 0px;
  flex-wrap: wrap;
`;

export const RowContainerLast = styled.View`
  flex-direction: row;
  align-items: center;
  padding: 0px 10px;
  flex-wrap: wrap;
  width: 100%;
`;

export const Notification = styled.View`
  background-color: #e21b25;
  height: 10px;
  width: 10px;
  border-radius: 5px;
  position: absolute;
  top: -3px;
  right: -5px;
`;

export const NavigatorButton = styled.TouchableOpacity`
  text-align: right;
  background-color: ${theme.colors.white};
  height: auto;
  border-radius: 30;
  elevation: 5;
  width: 45;
  height: 45;
  align-items: center;
  justify-content: center;
  align-self: flex-end;
  margin-bottom: ${(props) => (props.marginBottom ? props.marginBottom : 0)}px;
`;
export const BottomContainer = styled.View`
  position: absolute;
  bottom: 10;
  left: 10;
  right: 10;
  

`;

export const RefreshButton = styled.TouchableOpacity`
  background-color: ${theme.colors.white};
  height: auto;
  border-radius: 30;
  elevation: 5;
  width: 45;
  height: 45;
  align-items: center;
  justify-content: center;
  align-self: flex-start;
  margin-bottom: ${(props) => (props.marginBottom ? props.marginBottom : 0)}px;
`;