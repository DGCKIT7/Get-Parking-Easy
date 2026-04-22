import React from "react";
import { View, Dimensions, Text, StyleSheet, FlatList } from "react-native";
import { WithdrawTableRow, Label } from "..";
import theme from "../../theme";

let width = Dimensions.get("window").width;

const WithdrawTable = ({ withdrawList, loading }) => {
  return (
    <FlatList
      data={withdrawList}
      showsVerticalScrollIndicator={false}
      scrollEnabled={true}
      keyExtractor={(row) => row._id}
      renderItem={({ item, index }) => (
        <WithdrawTableRow key={index} row={item} index={index} />
      )}
      ListHeaderComponent={() => {
        return withdrawList.length > 0 ? (
          <View style={styles.tableHeader}>
            <View style={styles.firstColumn}>
              <Text style={styles.tableHeaderText}>Transfer Amount</Text>
            </View>
            <View style={styles.secondColumn}>
              <Text style={styles.tableHeaderText}>Charges</Text>
            </View>
            <View style={styles.thirdColumn}>
              <Text style={styles.tableHeaderText}>Receivable Amount</Text>
            </View>
            <View style={styles.fourthColumn}>
              <Text style={styles.tableHeaderText}>Status</Text>
            </View>
          </View>
        ) : null;
      }}
      ListEmptyComponent={() => {
        return !loading && withdrawList && withdrawList.length === 0 ? (
          <Label
            text="No data found"
            color={theme.colors.black}
            fontSize={theme.fontSize.normalSmall}
            style={{ textAlign: "center" }}
          />
        ) : null;
      }}
    />
  );
};

const styles = StyleSheet.create({
  tableHeader: {
    flexDirection: "row",
    paddingBottom: 10,
  },
  tableHeaderText: {
    fontSize: theme.fontSize.small,
    color: "#484848",
    textAlign: "center",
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
  tableBody: {
    marginTop: 10,
  },
  tableRow: {
    flexDirection: "row",
    borderTopColor: theme.colors.lightGrey,
    borderTopWidth: 1,
    paddingVertical: 10,
  },
});

export default WithdrawTable;
