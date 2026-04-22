import styled from "styled-components/native";
import theme from "../../theme";

export const StyledMainContainer = styled.View`
  margin-bottom: 15px;
`;

export const StyledInputBox = styled.View`
    border-width: 1px;
    border-color: ${(props) =>
      props.border ? props.border : theme.colors.ownerInputBorderColor}
    padding-horizontal: 10px;
    padding-vertical: 2px;
    width: 100%
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    height: 58px;
`;
export const StyledInput = styled.TextInput``;

export const StyledUploadBox = styled.TouchableOpacity`
    border-width: 1px;
    border-color: ${(props) =>
      props.border ? props.border : theme.colors.ownerInputBorderColor}
          padding-vertical: 16px;
    width: 100%
    flex-direction: row;
    align-items: center;
    justify-content: center
    height: ${(props) => (props.height ? props.height : 58)}px;

`;
export const StyledLabelContainer = styled.View`
  flex-direction: row;
`;
