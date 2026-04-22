import React from "react";
import { Image, View } from "react-native";
import TextInputMask from "react-native-text-input-mask";

import { Label } from "..";
import theme from "../../theme";
import {
  StyledInput,
  StyledInputBox,
  StyledUploadBox,
  StyledMainContainer,
  StyledLabelContainer,
} from "./style";
import { CustomIcon } from "../";

const OwnerInput = ({
  placeholder,
  file,
  onPress,
  onChangeText,
  keyboardType = "default",
  error,
  value,
  label,
  maskValue,
  border,
  required,
  height,
}) => {
  return (
    <StyledMainContainer>
      {!file ? (
        <StyledInputBox
          border={
            error
              ? "#ED1C24"
              : value
              ? theme.colors.skyBlue
              : theme.colors.ownerInputBorderColor
          }
        >
          {!maskValue ? (
            <StyledInput
              placeholder={placeholder}
              style={{ flex: 0.9 }}
              onChangeText={onChangeText}
              keyboardType={keyboardType}
              value={value}
            />
          ) : (
            <TextInputMask
              refInput={(ref) => {
                this.input = ref;
              }}
              onChangeText={onChangeText}
              mask={maskValue}
              placeholder={placeholder}
              value={value}
              style={{
                flex: 0.9,
              }}
              keyboardType={keyboardType}
            />
          )}
          <View
            style={{
              flex: 0.1,
              alignItems: "flex-end",
            }}
          >
            {error ? (
              <CustomIcon name="danger" color="#ED1C24" />
            ) : value ? (
              <CustomIcon name="right-mark" color="#299DE3" />
            ) : null}
          </View>
        </StyledInputBox>
      ) : (
        <>
          {label && (
            <StyledLabelContainer>
              <Label
                text={label}
                color="#070707"
                fontSize={theme.fontSize.normalSmall}
                fontFamily={theme.fontFamily.regular}
                top="0"
                style={{ marginBottom: 5 }}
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
          )}

          <StyledUploadBox onPress={onPress} border={border} height={height}>
            <Image
              source={require("../../../assets/paper-clip.png")}
              style={{
                height: 18,
                width: 18,
                marginRight: 3,
              }}
            />
            <Label
              text="Attach File"
              color={theme.colors.textBlueColor}
              fontSize={theme.fontSize.normalSmall}
              fontFamily={theme.fontFamily.regular}
              top="0"
            />
          </StyledUploadBox>
        </>
      )}
      {error && (
        <Label
          text={error}
          color={theme.colors.errorRedColor}
          fontSize={theme.fontSize.verySmall}
          fontFamily={theme.fontFamily.regular}
          style={{ marginTop: -1 }}
        />
      )}
    </StyledMainContainer>
  );
};

export default OwnerInput;
