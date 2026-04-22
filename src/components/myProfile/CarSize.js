import React, { useEffect, useState } from "react";
import { Image, StyleSheet, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { CarsContainer, Label, NewButton } from "../";
import theme from "../../theme";
import { setOwnerDataAction } from "../../screens/ownerLogin/action";
import { validateCarSizeInfo } from "../../lib/helperFunctions";
import { Constants } from "../../lib/constants";

const CarSize = ({ onNextPress, toast }) => {
  let dispatch = useDispatch();
  const [activeIndex, setActiveIndex] = useState("");
  const [data, setData] = useState({
    carSize: "",
  });

  const { ownerDetail } = useSelector((state) => ({
    ownerDetail: state.ownerReducer.userDetail,
  }));

  useEffect(() => {
    let tempIndex = Constants.CARS.findIndex(
      (car) => car.value === ownerDetail?.carSize
    );
    let carIndex = tempIndex > -1 ? tempIndex : "";

    setActiveIndex(carIndex);
    let selectedCar = tempIndex > -1 ? Constants.CARS[carIndex]?.value : "";
    setData({
      carSize: selectedCar,
    });
  }, [ownerDetail]);

  const onChangeHandler = (index) => {
    setActiveIndex(index);
    let selectedCar = {
      carSize: Constants.CARS[index]?.value,
    };
    setData(selectedCar);
    dispatch(setOwnerDataAction({ ...ownerDetail, ...selectedCar }));
  };

  const onSubmit = () => {
    const { isValidCarSizeInfo, carSizeErrorMessage } =
      validateCarSizeInfo(data);
    if (!isValidCarSizeInfo) {
      toast.show(carSizeErrorMessage, 2000);
    } else {
      onNextPress();
    }
  };

  return (
    <>
      <View style={styles.mainContainer}>
        <View style={styles.mainImageContainer}>
          <Image
            style={styles.mainImage}
            source={require("../../../assets/car-size-main.png")}
          />
          <Label
            color="#2A2B2B"
            text="Please select your car size"
            fontSize={theme.fontSize.normal}
            top="30"
          />
        </View>

        <CarsContainer
          activeIndex={activeIndex}
          onChangeHandler={onChangeHandler}
        />
      </View>
      <View style={{ paddingVertical: 10, paddingHorizontal: 20 }}>
        <NewButton buttonText="SUBMIT" onPress={() => onSubmit()} />
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    paddingHorizontal: 10,
  },
  mainImageContainer: {
    alignItems: "center",
    marginTop: -40,
  },
  mainImage: {
    height: 220,
    width: 220,
  },
});

export default CarSize;
