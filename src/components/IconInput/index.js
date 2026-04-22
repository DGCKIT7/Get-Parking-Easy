import React from "react";
import {
  Image,
  StyleSheet,
  TextInput,
  View,
  TouchableOpacity,
} from "react-native";
import { CustomIcon } from "..";
import theme from "../../theme";
import { StyledMainContainer } from "./style";

const IconInput = ({
  icon,
  type = "text",
  onChangeText,
  placeholder,
  value,
  hidePassword,
  onToggleEye,
  showEye,
}) => {
  return (
    <StyledMainContainer>
      <View style={styles.imageView}>
        <Image style={styles.icon} source={icon} />
      </View>
      <View style={[styles.inputView, { flex: showEye ? 0.8 : 0.9 }]}>
        <TextInput
          style={styles.input}
          secureTextEntry={type === "password" ? true : false}
          onChangeText={onChangeText}
          placeholder={placeholder}
          value={value}
          placeholderTextColor={theme.colors.white}
        />
      </View>
      {showEye ? (
        <TouchableOpacity style={styles.imageView} onPress={onToggleEye}>
          <CustomIcon
            name={hidePassword ? "visible" : "invisible"}
            color={theme.colors.white}
          />
        </TouchableOpacity>
      ) : null}
    </StyledMainContainer>
  );
};

const styles = StyleSheet.create({
  icon: {
    height: 30,
    width: 30,
  },
  imageView: {
    flex: 0.1,
  },
  inputView: {
    paddingLeft: 10,
  },
  input: {
    fontSize: theme.fontSize.normal,
    color: theme.colors.white,
  },
});

export default IconInput;
