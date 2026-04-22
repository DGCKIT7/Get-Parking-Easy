import React, { Component } from "react";
import { Button, Label, CustomIcon } from "../../components";
import {
  MainContainer,
  ScreenNameContainer,
  ButtonContainer,
  BackButtonContainer,
  Header,
} from "../forgotpassword/style";
import { ContentConatiner, IconConatiner, TextConatiner } from "./style";
import theme from "../../theme";
import NavigationService from "../../lib/navigationService";
import { ImageBackground } from "react-native";

class PaymentScreen extends Component {
  static navigationOptions = {
    header: null,
  };

  onBack = () => {
    NavigationService.reset("Map");
  };

  onSubmit = () => {
    const parkingId = this.props.navigation.getParam("parkingId");
    NavigationService.navigate("ReviewOwner", { parkingId });
  };

  componentWillUnmount() {
    let getParkingData = this.props.navigation.getParam("getParkingData");
    getParkingData();
  }

  render() {
    const payment_transaction_id = this.props.navigation.getParam(
      "payment_transaction_id"
    );
    return (
      <MainContainer>
        <Header>
          <ImageBackground
            source={require("../../../assets/header_bg.png")}
            style={{ flex: 1 }}
            resizeMode="cover"
          >
            <BackButtonContainer onPress={this.onBack}>
              <CustomIcon name="back" />
            </BackButtonContainer>
            <ScreenNameContainer>
              <Label
                text="Payment Success"
                fontSize="30"
                color={theme.colors.white}
                fontFamily={theme.fontFamily.thin}
              />
            </ScreenNameContainer>
          </ImageBackground>
        </Header>
        <ContentConatiner>
          <IconConatiner>
            <CustomIcon
              name="thumbup"
              color={theme.colors.textBlueColor}
              height={60}
              width={60}
            />
          </IconConatiner>
          <TextConatiner>
            <Label
              text="Your payment was successful."
              fontSize={theme.fontSize.normal}
              color={theme.colors.textBlueColor}
              fontFamily={theme.fontFamily.regular}
            />
            <Label
              text={`Your transaction id`}
              fontSize={theme.fontSize.normal}
              color={theme.colors.textBlueColor}
              fontFamily={theme.fontFamily.regular}
            />
            <Label
              text={payment_transaction_id}
              fontSize={theme.fontSize.normal}
              color={theme.colors.textBlueColor}
              fontFamily={theme.fontFamily.regular}
            />
          </TextConatiner>
          <ButtonContainer>
            <Button
              text="Done"
              background={theme.colors.buttonBlueColor}
              color={theme.colors.white}
              clicked={this.onSubmit}
            />
          </ButtonContainer>
        </ContentConatiner>
      </MainContainer>
    );
  }
}

export default PaymentScreen;
