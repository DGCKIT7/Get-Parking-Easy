import styled from "styled-components/native";
import theme from "../../theme";

export const ContainContainer = styled.View`
 padding:8px 15px;
`;

export const StyledText = styled.Text`
  font-size: ${props =>
    props.fontSize ? props.fontSize : theme.fontSize.medium};
  color: ${props => (props.color ? props.color : theme.colors.skyBlue)};
  font-family: ${props =>
    props.fontFamily ? props.fontFamily : theme.fontFamily.regular};
`;
export const TimeSlotContainer = styled.View`
padding:3px 0px 5px 0px;
`;
export const ButtonContainer = styled.View`
align-items:center;
justify-content:center;

`;
export const RowContainer = styled.View`
  flex-direction: row;
  justify-content: space-between;
  padding: 0px 5px 0px 0px;
  flex-wrap: nowrap;
  width: 100%;
`;