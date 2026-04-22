import React from "react";
import { View, Dimensions, Text, StyleSheet, FlatList } from "react-native";
import { ReferralTableRow, Label } from "..";
import theme from "../../theme";

let width = Dimensions.get("window").width;

const ReferralTable = ({ referralList, loading }) => {
  return (
    <FlatList
      data={referralList}
      showsVerticalScrollIndicator={false}
      scrollEnabled={true}
      keyExtractor={(row) => row?.ownerDetail?._id}
      renderItem={({ item, index }) => (
        <ReferralTableRow key={index} row={item} index={index} />
      )}
      ListHeaderComponent={() => {
        return referralList?.length > 0 ? (
          <View style={styles.tableHeader}>
            <View style={styles.firstColumn}>
              <Text style={styles.tableHeaderText}>#</Text>
            </View>
            <View style={styles.secondColumn}>
              <Text style={styles.tableHeaderText}>User name</Text>
            </View>
            <View style={styles.thirdColumn}>
              <Text style={styles.tableHeaderText}>No of transactions</Text>
            </View>
            <View style={styles.fourthColumn}>
              <Text style={styles.tableHeaderText}>Amount ($)</Text>
            </View>
          </View>
        ) : null;
      }}
      ListEmptyComponent={() => {
        return !loading && referralList && referralList?.length === 0 ? (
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
    width: width / 4 - 50,
    justifyContent: "center",
    alignItems: "center",
    color: "#484848",
  },
  secondColumn: {
    width: width / 4 + 30,
    justifyContent: "center",
    alignItems: "center",
    color: "#484848",
  },
  thirdColumn: {
    width: width / 4 + 10,
    justifyContent: "center",
    alignItems: "center",
    color: "#484848",
  },
  fourthColumn: {
    width: width / 4,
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

export default ReferralTable;
