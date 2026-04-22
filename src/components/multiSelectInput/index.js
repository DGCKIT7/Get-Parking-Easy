import React, { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { Label, MultiSelectOptions } from "..";
import theme from "../../theme";
import { StyledInput, StyledChip, StyledLabelContainer } from "./style";

const MultiSelectInput = ({
  required,
  label,
  options,
  onOptionChange,
  value,
  fromSignup,
  error,
}) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedOptions, setSelectedOptions] = useState([]);

  const selectedOptionsHandler = (options) => {
    setSelectedOptions(options);
    onOptionChange(options);
  };

  useEffect(() => {
    let tempArray = [];
    value.map((item) => {
      tempArray.push(item.value);
    });
    setSelectedOptions(tempArray);
  }, [value]);

  return (
    <View>
      {!fromSignup && (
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
      )}
      <View style={{ marginBottom: error ? 10 : 0 }}>
        <StyledInput
          error={error}
          fromSignup={fromSignup}
          success={selectedOptions.length > 0}
          onPress={() => setModalOpen(true)}
        >
          {!fromSignup || selectedOptions.length > 0 ? (
            selectedOptions.map((option, index) => {
              return (
                <StyledChip key={index}>
                  <Text>{option}</Text>
                </StyledChip>
              );
            })
          ) : (
            <Text style={{ color: "#9e9e9e", marginLeft: 5 }}>
              Select Place
            </Text>
          )}
        </StyledInput>
        {error && (
          <Label
            text={error}
            color={theme.colors.errorRedColor}
            fontSize={theme.fontSize.verySmall}
            fontFamily={theme.fontFamily.regular}
            style={{ marginTop: -10 }}
          />
        )}
      </View>
      <MultiSelectOptions
        modalOpen={modalOpen}
        setModalOpen={setModalOpen}
        options={options}
        setSelectedItems={selectedOptionsHandler}
        value={selectedOptions}
      />
    </View>
  );
};

export default MultiSelectInput;
