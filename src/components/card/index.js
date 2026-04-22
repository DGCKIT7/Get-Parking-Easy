import React, { Component } from "react";
import { View, TouchableOpacity, ScrollView } from "react-native";
import { MainContainer, RowContainer, InputBox, TextInputView } from "./style";
import { Button, CustomIcon } from "../index";
import theme from "../../theme";

export default class PaymentContainer extends Component {
  render() {
    const {
      closeCardModal,
      addNewCard,
      paymentMethodList,
      onPaymentMethodClick,
      onPaymentMethodDeleteClick,
    } = this.props;
    let cardList = [];
    function removeDuplicates(array, key) {
      let lookup = {};
      return array.filter((obj) => {
        if (obj.card) {
          return !lookup[obj["card"][key]] && (lookup[obj["card"][key]] = true);
        } else {
          return !lookup[obj[key]] && (lookup[obj[key]] = true);
        }
      });
    }
    if (
      paymentMethodList &&
      paymentMethodList.result &&
      paymentMethodList.result.length > 0
    ) {
      cardList = removeDuplicates(paymentMethodList.result, "fingerprint");
    }

    return (
      <MainContainer>
        <RowContainer>
          <Label
            color={theme.colors.textBlackColor}
            text="Cards"
            fontSize={18}
            fontFamily={theme.fontFamily.bold}
          />
        </RowContainer>
        <View style={{ height: 130 }}>
          <ScrollView
            horizontal={true}
            contentContainerStyle={{
              flexDirection: "row",
              flexWrap: "wrap",
              paddingHorizontal: 15,
              paddingBottom: 20,
            }}
            showsHorizontalScrollIndicator={false}
          >
            {paymentMethodList && paymentMethodList.result.length > 0
              ? cardList.map((each, i) => {
                  return (
                    <View key={i}>
                      <TouchableOpacity
                        key={i}
                        onPress={() => onPaymentMethodClick(each)}
                        style={{
                          elevation: 5,
                          shadowColor: "#000",
                          shadowOffset: {
                            width: 0,
                            height: 2,
                          },
                          shadowOpacity: 0.25,
                          shadowRadius: 3.84,
                          // width: 80,
                          paddingVertical: 15,
                          backgroundColor: "white",
                          alignItems: "center",
                          justifyContent: "center",
                          marginTop: 15,
                          marginHorizontal: 8,
                          paddingHorizontal: 5,
                          minWidth: 80,
                        }}
                      >
                        <Label
                          color={theme.colors.textBlackColor}
                          text={
                            each.three_d_secure && each.three_d_secure.brand
                              ? each.three_d_secure.brand
                              : each.card && each.card.brand
                              ? each.card.brand
                              : each.brand && each.brand.length > 5
                              ? each.brand.substring(0, 6)
                              : each.brand
                          }
                          fontSize={theme.fontSize.normalSmall}
                          fontFamily={theme.fontFamily.bold}
                        />
                        <Label
                          color={theme.colors.textBlackColor}
                          text={
                            each.three_d_secure && each.three_d_secure.brand
                              ? each.three_d_secure.last4
                              : each.card && each.card.last4
                              ? each.card.last4
                              : each.last4
                          }
                          fontSize={theme.fontSize.normalSmall}
                          fontFamily={theme.fontFamily.bold}
                        />
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() => onPaymentMethodDeleteClick(each.id)}
                        style={{
                          height: 20,
                          backgroundColor: "#fff",
                          width: 20,
                          position: "absolute",
                          right: 0,
                          top: 3,
                          justifyContent: "center",
                          alignItems: "center",
                          borderWidth: 1,
                          borderRadius: 50,
                          elevation: 6,
                          shadowColor: "#000",
                          shadowOffset: {
                            width: 0,
                            height: 3,
                          },
                          shadowOpacity: 0.15,
                          shadowRadius: 3.84,
                          borderWidth: 1,
                          borderColor: "#fdfdfd",
                        }}
                      >
                        <CustomIcon name="close" height={10} width={10} />
                      </TouchableOpacity>
                    </View>
                  );
                })
              : null}
          </ScrollView>
        </View>
        <View
          style={{
            alignItems: "center",
            paddingTop: 23,
            borderTopColor: theme.colors.lightGrey,
            borderTopWidth: 1,
          }}
        >
          <Button
            text={`Add New Card`}
            height={30}
            width={130}
            fontSize={theme.fontSize.normalSmall}
            clicked={addNewCard}
          />
        </View>
      </MainContainer>
    );
  }
}
