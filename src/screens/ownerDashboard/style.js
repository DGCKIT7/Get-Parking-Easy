import styled from "styled-components/native";
import theme from "../../theme";
import { Dimensions } from "react-native";

const { width } = Dimensions.get("window");

export const StyledMainContainer = styled.SafeAreaView`
  flex: 1;
`;

export const StyledContentContainer = styled.ScrollView`
  height: 100%;
  position: relative;
`;

export const StyledImageContainer = styled.View`
  height: 180px;
`;
// background-color: ${theme.colors.dashboardBackground};

export const StyledMenuContainer = styled.TouchableOpacity`
  z-index: 1;
`;

export const StyledBodyContainer = styled.View`
  padding-horizontal: 20px;
  margin-top: -22px;
`;

export const StyledGraphCard = styled.View``;

export const StyledFilterBox = styled.TouchableOpacity`
  border: 1px solid #d7d7d7;
  width: 80px;
  height: 25px;
  padding-horizontal: 5px;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-left: 4px;
`;

export const QuickLinksContainer = styled.View`
  width: ${width - 40}px;
`;

export const StyledDatesContainer = styled.View`
  display: flex;
  flex-direction: row;
  width: ${width - 40}px;
  padding-top: 20px;
  padding-bottom: 30px;
`;

export const StyledDateBox = styled.TouchableOpacity`
  border: 1px solid #d7d7d7;
  width: ${(width - 50) / 2}px;
  margin-right: 10px;
`;

export const StyledInput = styled.TextInput`
  padding-left: 10px;
  padding-vertical: 8px;
`;

export const StyledHeaderContent = styled.View`
  flex-direction: row;
  justify-content: space-between;
  padding-horizontal: 20px;
  align-items: center;
  margin-top: 10px;
`;
export const StyledHeaderLabelContainer = styled.View`
  flex-direction: row;
`;
