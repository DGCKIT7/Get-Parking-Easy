import styled from "styled-components/native";
import theme from "../../theme";

export const MainContainer = styled.View`
  flex: 1;
`;

export const ContentContainer = styled.View`
  flex: 1;
  padding: 10px 20px;
`;

export const LabelContainerExpand = styled.View`
  padding: 0px 20px;
  display: flex;
  flex-direction: row;
  align-items: center;
`;

export const LabelContainer = styled.TouchableOpacity`
  padding: 10px 20px;
  display: flex;
  flex-direction: row;
  align-items: center;
`;

export const IconContainer = styled.View`
  padding: 10px 0px 40px 0px;
`;

export const UserInfoContainer = styled.View`
  padding-left: 20px;
  flex-direction: row;
  justify-content: space-between;
`;

export const ChildLabelContainer = styled.TouchableOpacity`
  padding-horizontal: 60px;
  padding-vertical: 5px;
`;

export const CloseContainer = styled.TouchableOpacity`
  height: 30px;
  width: 30px;
  align-items: flex-end;
  justify-content: center;
`;
