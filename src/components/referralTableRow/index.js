import React from "react";
import { View, Text, StyleSheet, Dimensions } from "react-native";
import moment from "moment";
import theme from "../../theme";

let width = Dimensions.get("window").width;

const ReferralTableRow = ({ row, index }) => {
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
        <Text style={styles.tableHeaderText}>{index + 1}</Text>
      </View>
      <View style={styles.secondColumn}>
        <Text
          style={styles.tableHeaderText}
        >{`${row?.ownerDetail?.fname} ${row?.ownerDetail?.lname}`}</Text>
      </View>
      <View style={styles.thirdColumn}>
        <Text
          style={styles.tableHeaderText}
        >{`${row?.numberOfTransactionsReached}/${row?.totalNumberOfTransactionsForBonus}`}</Text>
        <Text style={styles.tableDateText}>
          as on {moment(row?.lastTransactionDate).format("MMM DD, YYYY")}
        </Text>
      </View>
      <View style={styles.fourthColumn}>
        <Text style={styles.tableHeaderText}>
          {row?.totalBonusAmount.toFixed(2)}
        </Text>
      </View>
      {/* <View style={styles.fifthColumn}>
        <Text
          style={[
            styles.tableHeaderText,
            {
              color:
                row?.status === "paid" ? theme.colors.greenColor : "#E90303",
            },
          ]}
        >
          {row?.status}
        </Text>
      </View> */}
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
    width: width / 4 - 50,
    justifyContent: "center",
    alignItems: "center",
    color: "#484848",
    // borderWidth: 1,
  },
  secondColumn: {
    width: width / 4 + 30,
    justifyContent: "center",
    alignItems: "center",
    color: "#484848",
    // borderWidth: 1,
  },
  thirdColumn: {
    width: width / 4 + 10,
    justifyContent: "center",
    alignItems: "center",
    color: "#484848",
    // borderWidth: 1,
  },
  fourthColumn: {
    width: width / 4,
    justifyContent: "center",
    alignItems: "center",
    color: "#484848",
    // borderWidth: 1,
  },
});

export default ReferralTableRow;
