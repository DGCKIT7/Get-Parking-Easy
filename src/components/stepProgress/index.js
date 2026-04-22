import React from "react";
import StepIndicator from "react-native-step-indicator";
import { CustomIcon } from "../../components";

const StepProgress = ({ currentPosition, onPress }) => {
  const labels = ["Personal Info", "Address", "Car Size"];
  const customStyles = {
    stepIndicatorSize: 50,
    currentStepIndicatorSize: 50,
    separatorStrokeWidth: 3,
    currentStepStrokeWidth: 3,
    stepStrokeCurrentColor: "#1A95DF",
    stepStrokeWidth: 3,
    stepStrokeFinishedColor: "#1A95DF",
    stepStrokeUnFinishedColor: "#D7D7D7",
    separatorFinishedColor: "#1A95DF",
    separatorUnFinishedColor: "#D7D7D7",
    stepIndicatorFinishedColor: "#1A95DF",
    stepIndicatorUnFinishedColor: "#ffffff",
    stepIndicatorCurrentColor: "#ffffff",
    stepIndicatorLabelFontSize: 13,
    currentStepIndicatorLabelFontSize: 13,
    stepIndicatorLabelCurrentColor: "#1A95DF",
    stepIndicatorLabelFinishedColor: "#1A95DF",
    stepIndicatorLabelUnFinishedColor: "#D7D7D7",
    labelColor: "#BDBCBC",
    labelSize: 13,
    // finishedStepLabelColor: "#1A95Df",
    // unfinishedStepLabelColor: "#BDBCBC",
    currentStepLabelColor: "#1A95DF",
  };

  const getStepIndicatorIconConfig = ({ position, stepStatus }) => {
    const iconConfig = {
      height: 25,
      width: 25,
      name: "",
      color:
        stepStatus === "finished"
          ? "#ffffff"
          : stepStatus === "current"
          ? "#1A95DF"
          : "#D7D7D7",
    };
    switch (position) {
      case 0: {
        iconConfig.name = "profile";
        break;
      }
      case 1: {
        iconConfig.name = "place";
        break;
      }
      case 2: {
        iconConfig.name = "car-size";
        break;
      }
      default: {
        break;
      }
    }
    return iconConfig;
  };

  const renderStepIndicator = (params) => (
    <CustomIcon {...getStepIndicatorIconConfig(params)} />
  );

  return (
    <StepIndicator
      customStyles={customStyles}
      currentPosition={currentPosition}
      labels={labels}
      renderStepIndicator={renderStepIndicator}
      stepCount={3}
      onPress={onPress}
    />
  );
};

export default StepProgress;
