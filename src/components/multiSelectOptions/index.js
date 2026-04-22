import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Modal, CustomIcon } from "../";
import theme from "../../theme";

const MultiSelectOptions = ({
  modalOpen,
  setModalOpen,
  options,
  setSelectedItems,
  value,
}) => {
  const [selectedOptions, setSelectedOptions] = useState([]);

  const onSelectedOptionChange = (selectedOption) => {
    let tempArray = [...selectedOptions];
    if (!selectedOptions.includes(selectedOption)) {
      tempArray.push(selectedOption);
    } else {
      let index = tempArray.indexOf(selectedOption);
      tempArray.splice(index, 1);
    }
    setSelectedOptions(tempArray);
    setSelectedItems(tempArray);
  };

  useEffect(() => {
    setSelectedOptions(value);
  }, [value]);

  return (
    <Modal setModalOpen={setModalOpen} modalOpen={modalOpen}>
      <View style={{ backgroundColor: theme.colors.white }}>
        <View style={styles.header}>
          <Text style={styles.headerText}>Select Place</Text>
        </View>
        {options.length > 0 &&
          options.map((option, index) => {
            let isSelected = selectedOptions.includes(option);
            let textStyle = {
              color: "#299DE3",
            };
            return (
              <TouchableOpacity
                key={index}
                activeOpacity={1}
                style={styles.dataRow}
                onPress={() => onSelectedOptionChange(option)}
              >
                <Text style={[styles.dataText, isSelected ? textStyle : {}]}>
                  {option}
                </Text>
                {isSelected && <CustomIcon name="right-mark" color="#299DE3" />}
              </TouchableOpacity>
            );
          })}
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  header: {
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 0.5,
    borderBottomColor: "rgba(0,0,0,0.2)",
  },
  headerText: {
    fontSize: 14,
  },
  dataRow: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.lightGrey,
    flexDirection: "row",
    alignItems: "center",
  },
  dataText: { fontSize: 14, color: theme.colors.black, flex: 1 },
});

export default MultiSelectOptions;
