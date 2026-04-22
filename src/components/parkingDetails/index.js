import React from "react";
import { ParkingDetailsContainer, RowContainer } from "./style";
import { Label } from "../../components";
import theme from "../../theme";
import moment from "moment";

const ParkingDetails = (props) => {
  const { item } = props;
  let amount = 0;
  if (item && item.payments && item.payments.length > 0) {
    item.payments.map((each) => {
      amount = amount + Number(each.amount / 100);
    });
  }

  return (
    <ParkingDetailsContainer>
      <RowContainer
        style={{
          borderBottomColor: theme.colors.addPhotoSection,
          borderBottomWidth: 1,
          paddingBottom: 5,
        }}
      >
        <Label
          text={moment(item.createdDate).format("MMMM Do YYYY, h:mm A")}
          fontSize={theme.fontSize.normal}
          fontFamily={theme.fontFamily.regular}
          color={theme.colors.textBlueColor}
          style={{ flex: 1, flexWrap: "wrap" }}
        />
      </RowContainer>
      <RowContainer>
        {item.location ? (
          <Label
            text={item.location}
            fontSize={theme.fontSize.normal}
            fontFamily={theme.fontFamily.bold}
            style={{ flex: 1, flexWrap: "wrap" }}
            color={theme.colors.textBlackColor}
          />
        ) : null}
      </RowContainer>
      <RowContainer>
        <Label
          text="Time"
          fontSize={theme.fontSize.normalSmall}
          fontFamily={theme.fontFamily.bold}
          color={theme.colors.textBlackColor}
        />
        <Label
          color={theme.colors.textBlueColor}
          text={`${
            item.timeSlot.startHour &&
            item.timeSlot.startMin >= 0 &&
            moment()
              .set({
                hours: item.timeSlot.startHour,
                minutes: item.timeSlot.startMin,
              })
              .format("hh:mm a")
          } - ${
            item.timeSlot.endHour &&
            item.timeSlot.endMin >= 0 &&
            moment()
              .set({
                hours: item.timeSlot.endHour,
                minutes: item.timeSlot.endMin,
              })
              .format("hh:mm a")
          }`}
          fontSize={theme.fontSize.normalSmall}
          fontFamily={theme.fontFamily.regular}
          style={{ flex: 1, flexWrap: "wrap", marginLeft: 4 }}
        />
      </RowContainer>
      <RowContainer>
        <Label
          text="Amount"
          fontSize={theme.fontSize.normalSmall}
          fontFamily={theme.fontFamily.bold}
          color={theme.colors.textBlackColor}
        />
        {amount ? (
          <Label
            text={amount ? `$${amount}` : `$${item.amount}`}
            color={theme.colors.textBlueColor}
            fontSize={theme.fontSize.normalSmall}
            fontFamily={theme.fontFamily.regular}
            style={{ flex: 1, flexWrap: "wrap", marginLeft: 5 }}
          />
        ) : null}
      </RowContainer>
    </ParkingDetailsContainer>
  );
};

export default ParkingDetails;
