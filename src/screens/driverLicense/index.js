import React, { Component } from "react";
import {
  TouchableOpacity,
  Dimensions,
  View,
  Text,
  Image,
  ImageBackground,
} from "react-native";
import Toast, { DURATION } from "react-native-easy-toast";
import { Button, Label, Loading } from "../../components";
import {
  MainContainer,
  ScreenNameContainer,
  InfoContainer,
  ButtonContainer,
  FormContainer,
  ImageContainer,
} from "./style";
import theme from "../../theme";
import ImagePicker from "react-native-image-picker";
import { bindActionCreators } from "redux";
import { connect } from "react-redux";
import { licenseUploadAction } from "./action";
const { width } = Dimensions.get("window");
class DriverLicenseScreen extends Component {
  state = {
    imageSource: "",
  };

  static navigationOptions = {
    header: null,
  };

  selectLicensePhoto = () => {
    const options = {
      quality: 1.0,
      maxWidth: 500,
      maxHeight: 500,
      storageOptions: {
        skipBackup: true,
      },
    };

    ImagePicker.showImagePicker(options, (response) => {
      if (response.didCancel) {
        this.toast.show("User cancelled photo picker");
      } else if (response.error) {
        this.toast.show("ImagePicker Error: ", response.error);
      } else if (response.customButton) {
        this.toast.show("User tapped custom button: ", response.customButton);
      } else {
        this.setState({
          imageSource: response,
        });
      }
    });
  };

  onLicenseUploadHandler = async () => {
    const { imageSource } = this.state;

    if (imageSource === "" || imageSource === null) {
      this.toast.show("Driver's License image is required");
    } else {
      const { uri, fileName, type } = imageSource;
      const file = {
        uri,
        name: uri.substring(uri.lastIndexOf("/") + 1),
        type,
      };
      this.props.licenseUploadAction(file);
    }
  };

  componentWillReceiveProps = () => {
    const { error } = this.props;
    if (error !== "") {
      this.toast.show(error.message, 5000);
    }
  };

  render() {
    let { imageSource } = this.state;
    const { loading } = this.props;
    return (
      <MainContainer>
        <Toast
          ref={(toast) => {
            this.toast = toast;
          }}
          position={"top"}
          style={{ height: "auto" }}
          textStyle={{
            color: theme.colors.white,
            fontFamily: theme.fontFamily.regular,
            fontSize: theme.fontSize.verySmall,
          }}
        />
        <ImageBackground
          source={require("../../../assets/header_bg.png")}
          style={{ flex: 0.3 }}
          resizeMode="cover"
        >
          <ScreenNameContainer>
            <Label
              text="Driver's License"
              fontSize="30"
              color={theme.colors.white}
              fontFamily={theme.fontFamily.thin}
            />
          </ScreenNameContainer>
        </ImageBackground>
        <FormContainer>
          <InfoContainer>
            <Label
              text="Please add your Driver's License to proceed."
              color={theme.colors.inputTextColor}
              fontSize={theme.fontSize.normalSmall}
            />
          </InfoContainer>
          <ImageContainer>
            <TouchableOpacity onPress={this.selectLicensePhoto}>
              <View>
                {imageSource === "" ? (
                  <View
                    style={{
                      paddingVertical: 100,
                      alignItems: "center",
                    }}
                  >
                    <Label
                      text="Add license photo"
                      color={theme.colors.textBlueColor}
                      fontSize={theme.fontSize.normal}
                    />
                  </View>
                ) : (
                  <View
                    style={{
                      alignItems: "center",
                    }}
                  >
                    <Image
                      style={{
                        width: width - 60,
                        height: 227,
                        borderRadius: 5,
                      }}
                      source={imageSource}
                    />
                  </View>
                )}
              </View>
            </TouchableOpacity>
          </ImageContainer>
          <ButtonContainer>
            <Button
              text="Next"
              background={theme.colors.buttonBlueColor}
              color={theme.colors.white}
              clicked={this.onLicenseUploadHandler}
            />
          </ButtonContainer>
        </FormContainer>
        <Loading loading={loading} />
      </MainContainer>
    );
  }
}

const mapDispatchToProps = (dispatch) => {
  return bindActionCreators({ licenseUploadAction }, dispatch);
};

const mapStateToProps = (state) => {
  return {
    loading: state.licenseUploadReducer.loading,
    error: state.licenseUploadReducer.error,
  };
};

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(DriverLicenseScreen);
