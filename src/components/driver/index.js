import React from "react";
import { Image, StyleSheet, View } from "react-native";
import { Label } from "..";
import theme from "../../theme";
import NewButton from "../newButton";
import {
  StyledMainContainer,
  StyledTimeView,
  StyledRatingsView,
} from "./style";
import NavigationService from "../../lib/navigationService";
import moment from "moment";

const Driver = ({ driver }) => {
  const getAmount = () => {
    let total = 0;

    driver.payments &&
      driver.payments.length > 0 &&
      driver.payments.map((payment) => {
        total += payment.amount / 100;
      });

    return total.toFixed(2);
  };

  const renderStars = () => {
    let stars = [];

    for (let i = 0; i < driver?.rating; i++) {
      stars.push(
        <Image
          key={i}
          source={require("../../../assets/star.png")}
          style={styles.ratingImage}
        />
      );
    }
    return stars;
  };

  return (
    <StyledMainContainer>
      <Image
        source={require("../../../assets/seatbelt.png")}
        style={styles.image}
      />
      <Label
        // color="#2098E0"
        color={theme.colors.textBlueColor}
        text={`${driver?.driver?.fname} ${driver?.driver?.lname}`}
        fontSize={theme.fontSize.normal}
      />

      <StyledTimeView>
        <Image
          source={require("../../../assets/clock_small.png")}
          style={styles.clockImage}
        />

        <Label
          color="#391924"
          text={moment(driver?.createdDate).format("DD MMM hh:mm a")}
          fontSize={theme.fontSize.verySmall}
          top="0"
        />
      </StyledTimeView>
      <Label
        color="#391924"
        text={`Amount paid - $${getAmount()}`}
        fontSize={theme.fontSize.normal}
      />

      {driver?.review ? (
        <Label
          color="#391924"
          text={driver?.review.trim()}
          fontSize={theme.fontSize.normalSmall}
        />
      ) : null}

      {driver?.rating ? (
        <StyledRatingsView>{renderStars()}</StyledRatingsView>
      ) : null}

      <Label
        // color="#2FA0E4"
        color={theme.colors.textBlueColor}
        text={driver?.status}
        fontSize={theme.fontSize.normal}
        style={styles.statusLabel}
        fontFamily={theme.fontFamily.bold}
      />

      <View style={{ width: "100%", paddingHorizontal: 20 }}>
        <NewButton
          buttonText="Report an issue"
          // background="#1D96E0"
          containerStyle={styles.reportButton}
          onPress={() =>
            NavigationService.navigate("ReportIssue", {
              driverId: driver.driverId,
            })
          }
        />
      </View>
    </StyledMainContainer>
  );
};

const styles = StyleSheet.create({
  image: {
    height: 60,
    width: 60,
  },
  clockImage: {
    height: 15,
    width: 15,
    marginRight: 5,
    tintColor: "#391924",
  },
  statusLabel: {
    textTransform: "uppercase",
    marginTop: 10,
  },
  reportButton: {
    marginTop: 15,
  },
  ratingImage: {
    height: 12,
    width: 12,
    marginRight: 2,
  },
});

export default Driver;
