import React from "react";
import { Image, View, TouchableOpacity, Dimensions } from "react-native";

import { Label } from "..";
import theme from "../../theme";
import { Constants } from "../../lib/constants";
import { CarsContainer } from "./style";

let width = Dimensions.get("window").width;

const CarsContainerComponent = ({
  activeIndex,
  onChangeHandler,
  fromSignup,
}) => {
  return (
    <CarsContainer fromSignup>
      {Constants.CARS.map((car, index) => {
        return (
          <TouchableOpacity
            key={index}
            style={{
              width: width / 2 - (fromSignup ? 32 : 25),
              marginVertical: 10,
              marginHorizontal: fromSignup ? 0 : 10,
              marginRight: fromSignup && index % 2 == 0 ? 20 : 0,
              elevation: activeIndex === index ? 5 : 0,
              backgroundColor: theme.colors.white,
            }}
            onPress={() => onChangeHandler(index)}
          >
            <Image
              style={{
                height: 120,
                width: "100%",
              }}
              source={car.src}
            />
            <View
              style={{
                borderColor: "#D7D7D7",
                borderWidth: 1,
                alignItems: "center",
                paddingVertical: 2,
                paddingHorizontal: 4,
                backgroundColor:
                  activeIndex === index
                    ? theme.colors.skyBlue
                    : theme.colors.white,
              }}
            >
              <Label
                color={activeIndex === index ? theme.colors.white : "#2A2B2B"}
                text={car.text}
                fontSize={theme.fontSize.normalSmall}
                fontFamily={theme.fontFamily.bold}
                top="0"
                style={{ textTransform: "uppercase" }}
              />
            </View>
          </TouchableOpacity>
        );
      })}
    </CarsContainer>
  );
};

export default CarsContainerComponent;
