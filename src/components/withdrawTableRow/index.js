import React from "react";
import { View, Text, StyleSheet, Dimensions } from "react-native";
import moment from "moment";
import theme from "../../theme";

let width = Dimensions.get("window").width;

const WithdrawTableRow = ({ row, index }) => {
  return (
    <View
      style={[
        styles.tableRow,
        {
          backgroundColor: index % 2 === 0 ? "#fff" : "#f2f2f2",
          borderBottomColor: index % 2 === 0 ? "#fff" : "#d4d4d4",
          borderBottomWidth: index % 2 === 0 ? 0 : 1,
        },
      ]}
      key={index}
    >
      <View style={styles.firstColumn}>
        <Text style={styles.tableHeaderText}>
          {row?.receivableAmount?.toFixed(2)}
        </Text>
        <Text style={styles.tableDateText}>
          Date- {moment(row.createdDate).format("MMM DD, YYYY")}
        </Text>
      </View>
      <View style={styles.secondColumn}>
        <Text style={styles.tableHeaderText}>{row?.charges?.toFixed(2)}</Text>
      </View>
      <View style={styles.thirdColumn}>
        <Text
          style={[
            styles.tableHeaderText,
            { textAlign: "center", alignSelf: "center" },
          ]}
        >
          {row?.transferAmount?.toFixed(2)}
        </Text>
      </View>
      <View style={styles.fourthColumn}>
        <Text
          style={[
            styles.tableHeaderText,
            {
              color:
                row?.stripeResponse?.status === "paid"
                  ? theme.colors.greenColor
                  : "#E90303",
            },
          ]}
        >
          {row?.stripeResponse?.status}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  tableRow: {
    flexDirection: "row",
    borderTopColor: theme.colors.lightGrey,
    borderTopWidth: 1,
    paddingVertical: 10,
  },
  tableHeaderText: {
    fontSize: theme.fontSize.small,
    color: "#484848",
  },
  tableDateText: {
    color: "#4779B8",
    fontSize: theme.fontSize.extraSmall,
    marginTop: 2,
  },
  firstColumn: {
    width: width / 4,
    justifyContent: "center",
    alignItems: "center",
    color: "#484848",
  },
  secondColumn: {
    width: width / 4 - 20,
    justifyContent: "center",
    alignItems: "center",
    color: "#484848",
  },
  thirdColumn: {
    width: width / 4 + 3,
    justifyContent: "center",
    alignItems: "center",
    color: "#484848",
  },
  fourthColumn: {
    width: width / 4 - 5,
    justifyContent: "center",
    alignItems: "center",
    color: "#484848",
  },
});

export default WithdrawTableRow;
