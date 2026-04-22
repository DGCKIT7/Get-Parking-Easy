import React from "react";
import { Image, TouchableOpacity } from "react-native";
import TextInputMask from "react-native-text-input-mask";

import { Label } from "../";
import theme from "../../theme";
import {
  StyledMainContainer,
  StyledInput,
  StyledLabelContainer,
  StyledInputButton,
} from "./style";

const OwnerProfileInput = ({
  secureTextEntry,
  onChangeText,
  keyboardType = "default",
  label,
  required,
  disabled,
  value,
  maskValue,
  onBlur,
  onFocus,
  code,
  placeholder,
  onCodePress,
}) => {
  return (
    <StyledMainContainer>
      <StyledLabelContainer>
        <Label
          color="#141414"
          text={label}
          fontSize={theme.fontSize.normalSmall}
          top="0"
        />
        {required && (
          <Label
            color="#49b3f3"
            text="*"
            fontSize={theme.fontSize.normal}
            top="0"
          />
        )}
      </StyledLabelContainer>
      {!code ? (
        <>
          {!maskValue ? (
            <StyledInput
              secureTextEntry={secureTextEntry}
              onChangeText={onChangeText}
              keyboardType={keyboardType}
              editable={!disabled}
              color={disabled ? "#c1c1c1" : theme.colors.black}
              value={value}
              placeholder={placeholder}
            />
          ) : (
            <TextInputMask
              refInput={(ref) => {
                this.input = ref;
              }}
              onChangeText={onChangeText}
              placeholder={placeholder}
              mask={maskValue}
              value={value}
              keyboardType={keyboardType}
              style={{
                borderWidth: 1,
                borderColor: "#d7d7d7",
                marginTop: 5,
                paddingHorizontal: 10,
                height: 50,
              }}
              onFocus={onFocus}
              onBlur={onBlur}
            />
          )}
        </>
      ) : (
        <StyledInputButton>
          <Label
            color="#141414"
            text={value}
            fontSize={theme.fontSize.normalSmall}
            top="0"
          />
          <TouchableOpacity onPress={onCodePress}>
            <Image
              source={require("../../../assets/copy.png")}
              style={{
                height: 22,
                width: 22,
              }}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </StyledInputButton>
      )}
    </StyledMainContainer>
  );
};

export default OwnerProfileInput;
