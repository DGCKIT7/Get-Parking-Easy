import styled from 'styled-components/native';
import theme from '../../theme';

export const Button = styled.TouchableOpacity`
  background: ${props =>
    props.background ? props.background : theme.colors.white};
  border: ${props => (props.border ? props.border : theme.colors.skyBlue)};
  align-items: center;
  justify-content: center;
  height: 45;
  width: 45;
  border-radius: 25;
`;

export const Text = styled.Text`
  font-size: ${props =>
    props.fontSize ? props.fontSize : theme.fontSize.medium};
  color: ${props => (props.color ? props.color : theme.colors.skyBlue)};
`;
