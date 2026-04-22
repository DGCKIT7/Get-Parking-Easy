import React, { Component } from "react";
import AsyncStorage from "@react-native-community/async-storage";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import Toast, { DURATION } from "react-native-easy-toast";
import { forgotPasswordAction } from "./action";
import RadioForm, {
  RadioButton,
  RadioButtonInput,
  RadioButtonLabel
} from "react-native-simple-radio-button";

import { Button, Label, CustomIcon, Loading } from "../../components";
import {
  MainContainer,
  ScreenNameContainer,
  FormContainer,
  ButtonContainer,
  BackButtonContainer,
  Header
} from "./style";
import theme from "../../theme";
import PhoneInput from "react-native-phone-input";
import ModalPickerImage from "../../ModalPickerImage";

class ForgotPasswordScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      mobile: "+1",
      requestTypeValue: 0,
      countryCode: "1",
      pickerData: null
    };
  }

  static navigationOptions = {
    header: null
  };

  componentDidMount() {
    this.setState({
      pickerData: this.phone.getPickerData()
    });
  }

  componentDidUpdate = prevProps => {
    if (
      prevProps.forgotPasswordSuccess !== this.props.forgotPasswordSuccess &&
      this.props.forgotPasswordSuccess
    ) {
      this.props.navigation.navigate("OtpScreen");
    }
    if (
      prevProps.forgotPasswordError !== this.props.forgotPasswordError &&
      this.props.forgotPasswordError
    ) {
      this.toast.show(this.props.forgotPasswordError,5000);
    }
  };

  onSubmit = () => {
    const { mobile, requestTypeValue, countryCode } = this.state;

    if (mobile === "" || mobile === null) {
      this.toast.show("Please enter mobile number");
    } else if (!this.phone.isValidNumber()) {
      this.toast.show("Phone number is invalid");
    } else {
      AsyncStorage.setItem("countryCode", countryCode);
      AsyncStorage.setItem("mobile", mobile.replace(`+${countryCode}`, ""));
      AsyncStorage.setItem("requestType", requestTypeValue);
      this.props.forgotPasswordAction({
        countryCode,
        phoneNumber: mobile.replace(`+${countryCode}`, ""),
        requestType: requestTypeValue === 0 ? "sms" : "call"
      });
    }
  };

  onSelect = (index, value) => {
    this.setState({
      countryCode: value.countryCallingCodes[0]
    });
  };

  render() {
    const { mobile, requestTypeValue } = this.state;
    const radio_props = [
      { label: "SMS", value: 0 },
      { label: "Call", value: 1 }
    ];
    return (
      <MainContainer>
        <Toast
          ref={toast => {
            this.toast = toast;
          }}
          position={"top"}
          style={{ height: "auto" }}
          textStyle={{
            color: theme.colors.white,
            fontFamily: theme.fontFamily.regular,
            fontSize: theme.fontSize.verySmall
          }}
        />
        <Header>
          <BackButtonContainer
            onPress={() => this.props.navigation.navigate("Login")}
          >
            <CustomIcon name="back" />
          </BackButtonContainer>
          <ScreenNameContainer>
            <Label
              text="Forgot Password ?"
              fontSize="30"
              color={theme.colors.white}
              fontFamily={theme.fontFamily.thin}
            />
          </ScreenNameContainer>
        </Header>
        <FormContainer>
          <PhoneInput
            ref="phone"
            style={{
              paddingVertical: 5,
              borderBottomWidth: 1,
              borderBottomColor: theme.colors.darkGrey
            }}
            textStyle={{ fontSize: theme.fontSize.normal }}
            ref={ref => {
              this.phone = ref;
            }}
            onChangePhoneNumber={number => {
              this.setState({ mobile: number });
            }}
            onSelectCountry={iso2 => {
              this.setState({
                countryCode: this.phone.getCountryCode(iso2),
                mobile: this.phone.getDialCode(iso2)
              });
            }}
            value={mobile}
            autoFormat={true}
            onPressFlag={() => {
              // this.myCountryPicker.open();
            }}
          />
          <ModalPickerImage
            ref={ref => {
              this.myCountryPicker = ref;
            }}
            data={this.state.pickerData}
            onChange={country => {
              this.phone.selectCountry(country.iso2);
            }}
            cancelText="Cancel"
          />
          <RadioForm style={{ paddingTop: 12 }} formHorizontal={true}>
            {radio_props.map((obj, i) => {
              return (
                <RadioButton
                  wrapStyle={{
                    marginBottom: 10
                  }}
                  labelHorizontal={true}
                  key={i}
                >
                  <RadioButtonInput
                    obj={obj}
                    index={i}
                    isSelected={requestTypeValue === i}
                    onPress={e => this.setState({ requestTypeValue: e })}
                    borderWidth={1.5}
                    buttonInnerColor={theme.colors.darkGray}
                    buttonSize={6}
                    buttonOuterSize={14}
                    buttonWrapStyle={{
                      marginLeft: i === 1 ? 20 : 0,
                      marginTop: 3.5
                    }}
                  />
                  <RadioButtonLabel
                    obj={obj}
                    index={i}
                    labelHorizontal={true}
                    onPress={e => this.setState({ requestTypeValue: e })}
                    labelStyle={{
                      fontSize: theme.fontSize.midSmall,
                      fontFamily:
                        requestTypeValue === i
                          ? theme.fontFamily.bold
                          : theme.fontFamily.regular
                    }}
                  />
                </RadioButton>
              );
            })}
          </RadioForm>
          <ButtonContainer>
            <Button
              text="Submit"
              background={theme.colors.skyBlue}
              color={theme.colors.white}
              clicked={this.onSubmit}
            />
          </ButtonContainer>
        </FormContainer>
        <Loading loading={this.props.loading} />
      </MainContainer>
    );
  }
}

function mapDispatchToProps(dispatch) {
  return bindActionCreators(
    {
      forgotPasswordAction
    },
    dispatch
  );
}

const mapStateToProps = state => {
  return {
    loading: state.forgotPasswordReducer.loading,
    forgotPasswordSuccess: state.forgotPasswordReducer.forgotPasswordSuccess,
    forgotPasswordError: state.forgotPasswordReducer.forgotPasswordError
  };
};

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(ForgotPasswordScreen);
