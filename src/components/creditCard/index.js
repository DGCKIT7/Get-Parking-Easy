import React from "react";
import { View, StyleSheet } from "react-native";
import { Label } from "..";
import { truncate } from "../../lib/helperFunctions";
import theme from "../../theme";

const strLength = 16;
const CreditCard = ({ card, isCVC }) => {
  const formateCardNumber = (cardNumber) => {
    const cardNumberArray = cardNumber.match(/.{1,4}/g);
    return cardNumberArray.join(" ");
  };

  return (
    <>
      {!isCVC ? (
        <View
          style={[
            styles.cardMain,
            {
              paddingHorizontal: 20,
            },
          ]}
        >
          <View style={{ paddingTop: 17 }}>
            <View>
              <Label
                text={
                  card.cardNumber
                    ? formateCardNumber(card.cardNumber)
                    : "0000 0000 0000 0000"
                }
                style={{ letterSpacing: 5 }}
                color={theme.colors.white}
                fontSize={theme.fontSize.medium}
                fontFamily={theme.fontFamily.bold}
              />
            </View>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                paddingTop: 20,
                alignItems: "center",
              }}
            >
              <Label
                text={
                  card.cardHolderName
                    ? card.cardHolderName.length > strLength
                      ? truncate(card.cardHolderName, strLength)
                      : card.cardHolderName
                    : "full name"
                }
                color={theme.colors.white}
                fontSize={theme.fontSize.medium}
                style={styles.cardHolderName}
              />
              <View>
                <Label
                  text={"MONTH/YEAR"}
                  color={theme.colors.white}
                  fontSize={theme.fontSize.small}
                  top="0"
                />
                <Label
                  text={card.cardExpiry ? card.cardExpiry : "--/----"}
                  color={theme.colors.white}
                  fontSize={theme.fontSize.medium}
                  top="2"
                  style={{ marginBottom: 10 }}
                />
              </View>
            </View>
          </View>
        </View>
      ) : (
        <View
          style={[
            styles.cardMain,
            {
              paddingVertical: 10,
              paddingHorizontal: 5,
            },
          ]}
        >
          <View style={{ paddingTop: 5 }}>
            <View style={{ backgroundColor: "#2e2e2e", height: 30 }}></View>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                paddingTop: 15,
                alignItems: "center",
              }}
            >
              <View
                style={{ backgroundColor: "#fff", height: 25, flex: 0.8 }}
              ></View>
              <View
                style={{
                  alignItems: "center",
                  justifyContent: "center",
                  height: 25,
                  flex: 0.2,
                }}
              >
                <Label
                  text={card.cardCVC ? card.cardCVC : "..."}
                  color={theme.colors.white}
                  fontSize={theme.fontSize.normal}
                  top="0"
                />
              </View>
            </View>
          </View>
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  cardMain: {
    height: 130,
    backgroundColor: theme.colors.buttonBlueColor,
    borderRadius: 20,
  },
  cardHolderName: {
    textTransform: "uppercase",
  },
});

export default CreditCard;
