import React from "react";
import {
  Container,
  IconContainer,
  InputContainer,
  TextInputView,
  RoundContainer,
} from "./style";
import { CustomIcon, Label } from "../index";
import theme from "../../theme";
import { TouchableOpacity } from "react-native";
const TextInput = (props) => {
  const {
    placeholder,
    secureTextEntry,
    placeholderTextColor,
    onChangeText,
    value,
    keyboardType,
    fontSize,
    iconName,
    iconColor,
    marginLeft,
    width,
    showPassClick,
    showPassButton,
    iconContainerStyle,
    inputStyle,
  } = props;
  return (
    <Container width={width} marginLeft={marginLeft}>
      {iconName ? (
        <IconContainer style={iconContainerStyle}>
          <RoundContainer>
            <CustomIcon name={iconName} color={iconColor} />
          </RoundContainer>
        </IconContainer>
      ) : null}
      <InputContainer flex={iconName ? 0.8 : 1} style={iconContainerStyle}>
        <TextInputView
          {...props}
          fontSize={fontSize}
          placeholder={placeholder}
          placeholderTextColor={placeholderTextColor}
          secureTextEntry={secureTextEntry ? secureTextEntry : false}
          onChangeText={onChangeText}
          value={value}
          keyboardType={keyboardType}
          style={inputStyle}
        />
        {showPassButton ? (
          <TouchableOpacity
            onPress={() => showPassClick()}
            style={{ paddingTop: 10 }}
          >
            <CustomIcon
              name={secureTextEntry ? "invisible" : "visible"}
              color={theme.colors.buttonBlueColor}
            />
          </TouchableOpacity>
        ) : //   <Label
        //   text={secureTextEntry ? "Show" : "Hide"}
        //   color={theme.colors.skyBlue}
        //   style={{ textAlign: 'center' }}
        //   fontSize={theme.fontSize.verySmall}
        //   fontFamily={theme.fontFamily.regular}
        //   onPress={()=>showPassClick()}
        // />
        null}
      </InputContainer>
    </Container>
  );
};

export default TextInput;
