import React from "react";
import { Dimensions, Text } from "react-native";
import ModalDropdown from "react-native-modal-dropdown";
import styled from "styled-components";
import theme from "../../theme";
const { width } = Dimensions.get("window");

const MainContainer = styled.View`
  width: auto;
  background-color: ${theme.colors.white};
  border-bottom-width: 1px;
  border-bottom-color: ${(props) =>
    props.border ? props.border : theme.colors.darkGrey};
  margin-top: 4;
`;
const RowContainer = styled.View`
  padding: 10px;
  border-bottom-width: 1px;
  border-color: ${theme.colors.darkGrey};
`;

const DropDown = (props) => {
  const { options, onSelect, defaultValue } = props;
  renderRow = (option, index, isSelected) => {
    return (
      <RowContainer key={index}>
        <Text style={{ color: theme.colors.black }}>{option.name}</Text>
      </RowContainer>
    );
  };

  renderButtonText = (option) => {
    return (
      <Text
        style={{
          color: theme.colors.black,
          fontFamily: theme.fontFamily.regular,
        }}
      >
        {option.countryCallingCodes.length > 0
          ? option.countryCallingCodes[0]
          : "00"}
      </Text>
    );
  };

  return (
    <MainContainer>
      <ModalDropdown
        options={options}
        defaultValue={defaultValue}
        dropdownStyle={{
          width: width - 60,
          elevation: 3,
          marginTop: -25,
          height: 40 * (options.length <= 4 ? options.length : 4),
        }}
        dropdownTextStyle={{
          color: "#000",
        }}
        textStyle={{
          padding: 5,
          fontSize: theme.fontSize.normal,
          fontFamily: theme.fontFamily.regular,
        }}
        animated={false}
        keyboardShoudPersistTaps="always"
        onSelect={onSelect}
        renderRow={this.renderRow}
        isFullWidth={false}
        renderButtonText={this.renderButtonText}
      />
    </MainContainer>
  );
};

export default DropDown;
