import styled from "styled-components/native";
import theme from "../../theme";

export const MainContainer = styled.View`
  flex: 1;
  padding: 0px 25px;
  background-color: rgba(255, 255, 255, 0.9);
  position: relative;
`;
export const LogoContainer = styled.View`
  flex: 0.3;
  align-items: center;
  justify-content: center;
`;
export const FormContainer = styled.View`
  flex: 0.7;
`;

export const TextInputContainer = styled.View`
  padding-top: ${(props) => (props.paddingTop ? props.paddingTop : 10)}px;
  padding-bottom: ${(props) =>
    props.paddingBottom ? props.paddingBottom : 10}px;
`;

export const ButtonContainer = styled.View`
  padding-top: ${(props) => (props.paddingTop ? props.paddingTop : 30)}px;
  padding-bottom: ${(props) =>
    props.paddingBottom ? props.paddingBottom : 20}px;
`;

export const SocialConatiner = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  width: 100%;
`;

export const RoundButtonContainer = styled.View`
  /* margin-right:${(props) => (props.marginRight ? props.marginRight : 15)}; */
  text-align: center;
  margin: 5px;
`;
export const BackButtonContainer = styled.TouchableOpacity`
  height: 25px;
  width: 25px;
  position: absolute;
  top: 20px;
  left: 20px;
`;
