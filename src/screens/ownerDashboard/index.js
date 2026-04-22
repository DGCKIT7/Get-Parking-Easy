import React, { useEffect, useState } from "react";
import {
  Image,
  StyleSheet,
  Text,
  View,
  ImageBackground,
  Dimensions,
  TouchableOpacity,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import Toast, { DURATION } from "react-native-easy-toast";
import { NavigationEvents } from "react-navigation";

import {
  useActionSheet,
  connectActionSheet,
} from "@expo/react-native-action-sheet";

import { BarChart, XAxis, YAxis, Grid } from "react-native-svg-charts";
import moment from "moment";
import _ from "lodash";

import {
  DashboardQuickLink,
  CustomIcon,
  DatePicker,
  Modal,
  Loading,
  Label,
} from "../../components";

import {
  StyledImageContainer,
  StyledMainContainer,
  StyledContentContainer,
  StyledBodyContainer,
  StyledGraphCard,
  QuickLinksContainer,
  StyledDatesContainer,
  StyledHeaderContent,
  StyledHeaderLabelContainer,
  StyledFilterBox,
  StyledMenuContainer,
} from "./style";
import theme from "../../theme";
import NavigationService from "../../lib/navigationService";
import { getParkingsAction, getReferralTransactionsAction } from "./action";
import { getLoggedInOwnerAction } from "../ownerLogin/action";

const { width } = Dimensions.get("window");
const options = ["Day", "Week", "Month", "Year"];

const OwnerDashboard = (props) => {
  let dispatch = useDispatch();
  const { showActionSheetWithOptions } = useActionSheet();

  let [selectedOption, setSelectedOption] = useState("Day");
  let [startDate, setStartDate] = useState("");
  let [endDate, setEndDate] = useState("");
  let [startDateModalOpen, setStartDateModalOpen] = useState(false);
  let [endDateModalOpen, setEndDateModalOpen] = useState(false);
  let [chartData, setChartData] = useState([]);
  let [totalDrivers, setTotalDrivers] = useState(0);
  // let [chartDates, setChartDates] = useState([]);

  const { loading, parkingList, error, ownerLoading, referralList } =
    useSelector((state) => ({
      loading: state.dashboardReducer.loading,
      parkingList: state.dashboardReducer.parkingList,
      error: state.dashboardReducer.error,
      ownerLoading: state.ownerReducer.loading,
      referralList: state.dashboardReducer.referralList,
    }));

  useEffect(() => {
    if (error !== "") {
      this.toast.show(error.toString(), 2000);
    }
  }, [error]);

  useEffect(() => {
    findRevenue(selectedOption);
    setTotalDrivers(parkingList.length > 0 ? parkingList.length : 0);
  }, [parkingList, referralList]);

  useEffect(() => {
    if (
      startDate !== "" &&
      endDate !== "" &&
      moment(endDate).isAfter(startDate)
    ) {
      let searchObject = {
        startDate: new Date(startDate).toISOString(),
        endDate: new Date(endDate).toISOString(),
        selectedOwner: "",
      };
      dispatch(getParkingsAction({ from: "home", ...searchObject }));
      dispatch(getReferralTransactionsAction(searchObject));
    }
  }, [startDate, endDate]);

  const handleDashboardScreenFocus = () => {
    onScreenLoadApiCalls();
  };

  const onScreenLoadApiCalls = () => {
    setSelectedOption("Day");
    setStartDate("");
    setEndDate("");
    dispatch(getParkingsAction({ from: "home" }));
    dispatch(getReferralTransactionsAction());
    dispatch(getLoggedInOwnerAction());
  };

  const findRevenue = (value) => {
    let combineList = [...parkingList, ...referralList];
    let tempDates = [];
    if (value === "Day") {
      let data = _.groupBy(combineList, function (each) {
        if (each.modifiedDate)
          return moment(each.modifiedDate).format("DD MMM YY");
        else return moment(each.lastTransactionDate).format("DD MMM YY");
      });
      data = _.map(_.toPairs(data), (d) => _.fromPairs([d]));
      if (data && data.length > 0) {
        data.map((each, i) => {
          const nameOfObject = Object.keys(each);
          let dayWiseRevenue = each[nameOfObject[0]].map((item) => {
            if (item.amountAfterDeduction) return item.amountAfterDeduction;
            else return item.totalBonusAmount;
          });
          if (each[nameOfObject[0]][0].modifiedDate) {
            each.date = moment(each[nameOfObject[0]][0].modifiedDate).format(
              "YYYYMMDD"
            );
          } else {
            each.date = moment(each[nameOfObject][0].lastDate).format(
              "YYYYMMDD"
            );
          }
          each.name = nameOfObject[0];
          each.Revenue = _.sumBy(dayWiseRevenue, function (o) {
            return o;
          });
          //  return 0;
        });
      }

      data = _.orderBy(data, function (o) {
        return new moment(o.date).format("YYYYMMDD");
      });
      _.map(data, (each) => {
        tempDates.push(each.name);
      });
      // setChartDates(tempDates);
      setChartData(data);
    } else if (value === "Week") {
      let data = _.groupBy(combineList, function (each) {
        if (each.modifiedDate)
          return moment(each.modifiedDate).format("W YYYY");
        else return moment(each.lastTransactionDate).format("W YYYY");
      });

      data = _.map(_.toPairs(data), (d) => _.fromPairs([d]));
      if (data && data.length > 0) {
        data.map((each, i) => {
          const nameOfObject = Object.keys(each);
          let weekWiseRevenue = each[nameOfObject[0]].map((item) => {
            if (item.amountAfterDeduction) return item.amountAfterDeduction;
            else return item.totalBonusAmount;
          });
          if (each[nameOfObject[0]][0].modifiedDate) {
            each.date = moment(each[nameOfObject[0]][0].modifiedDate).format(
              "YYYYMMDD"
            );
          } else {
            each.date = moment(each[nameOfObject][0].lastDate).format(
              "YYYYMMDD"
            );
          }
          each.name = nameOfObject[0];
          each.Revenue = _.sumBy(weekWiseRevenue, function (o) {
            return o;
          });
          // return 0;
        });
      }
      data = _.orderBy(data, function (o) {
        return new moment(o.date).format("YYYYMMDD");
      });
      _.map(data, (each) => {
        tempDates.push(each.name);
      });
      // setChartDates(tempDates);
      setChartData(data);
    } else if (value === "Month") {
      let monthdata = _.groupBy(combineList, function (each) {
        if (each.modifiedDate)
          return moment(each.modifiedDate).format("MMMYYYY");
        else return moment(each.lastTransactionDate).format("MMMYYYY");
      });
      monthdata = _.map(_.toPairs(monthdata), (d) => _.fromPairs([d]));
      if (monthdata && monthdata.length > 0) {
        monthdata.map((each, i) => {
          const nameOfObject = Object.keys(each);
          let monthWiseRevenue = each[nameOfObject[0]].map((item) => {
            if (item.amountAfterDeduction) return item.amountAfterDeduction;
            else return item.totalBonusAmount;
          });
          if (each[nameOfObject[0]][0].modifiedDate) {
            each.date = moment(each[nameOfObject[0]][0].modifiedDate).format(
              "YYYYMMDD"
            );
          } else {
            each.date = moment(each[nameOfObject][0].lastDate).format(
              "YYYYMMDD"
            );
          }
          if (nameOfObject[0][0].modifiedDate) {
            each.name = `${moment()
              .month(nameOfObject[0])
              .format("MMMM")} ${moment(
              each[nameOfObject[0]][0].modifiedDate
            ).format("YYYY")}`;
          } else {
            each.name = `${moment()
              .month(nameOfObject[0])
              .format("MMMM")} ${moment(each[nameOfObject][0].lastDate).format(
              "YYYY"
            )}`;
          }

          each.Revenue = _.sumBy(monthWiseRevenue, function (o) {
            return o;
          });
          // return 0;
        });
      }
      monthdata = _.orderBy(monthdata, function (o) {
        return new moment(o.date).format("YYYYMMDD");
      });
      _.map(monthdata, (each) => {
        tempDates.push(each.name);
      });
      // setChartDates(tempDates);
      setChartData(monthdata);
    } else if (value === "Year") {
      let data = _.groupBy(combineList, function (each) {
        if (each.modifiedDate) return moment(each.modifiedDate).get("year");
        else return moment(each.lastTransactionDate).get("year");
      });
      data = _.map(_.toPairs(data), (d) => _.fromPairs([d]));
      if (data && data.length > 0) {
        data.map((each, i) => {
          const nameOfObject = Object.keys(each);
          let yearWiseRevenue = each[nameOfObject[0]].map((item) => {
            if (item.amountAfterDeduction) return item.amountAfterDeduction;
            else return item.totalBonusAmount;
          });
          each.name = nameOfObject[0];
          each.Revenue = _.sumBy(yearWiseRevenue, function (o) {
            return o;
          });
          //  return 0;
        });
      }
      _.map(data, (each) => {
        tempDates.push(each.name);
      });
      // setChartDates(tempDates);
      setChartData(data);
    }
  };

  const calculateTotalRevenue = () => {
    let total = 0;
    if (parkingList && parkingList.length > 0) {
      parkingList.map((each) => {
        if (each.status === "CheckOut") {
          total += each.amountAfterDeduction;
        }
      });
    }
    if (referralList && referralList.length > 0) {
      for (const item of referralList) {
        total += item.totalBonusAmount;
      }
    }
    return total.toFixed(2);
  };

  const onFilterChange = () => {
    showActionSheetWithOptions({ options: options }, (buttonIndex) => {
      let tempOption = options[buttonIndex];
      setSelectedOption(tempOption);
      findRevenue(tempOption);
    });
  };

  const onStartDateChange = (day) => {
    let date = moment(day.dateString).format("MM/DD/YYYY");
    setStartDate(date);
    setStartDateModalOpen(false);
  };

  const onEndDateChange = (day) => {
    let date = moment(day.dateString).format("MM/DD/YYYY");
    setEndDate(date);
    setEndDateModalOpen(false);
  };

  return (
    <StyledMainContainer>
      <NavigationEvents
        onDidFocus={(payload) => handleDashboardScreenFocus()}
      />
      <Toast
        ref={(toast) => {
          this.toast = toast;
        }}
        position={"top"}
        style={{ height: "auto" }}
        textStyle={{
          color: theme.colors.white,
          fontFamily: theme.fontFamily.regular,
          fontSize: theme.fontSize.verySmall,
        }}
      />

      <ImageBackground
        source={require("../../../assets/dashboard-bg.png")}
        style={styles.backgroundImage}
      >
        <StyledContentContainer>
          {/* header image and menu */}
          <StyledImageContainer>
            <ImageBackground
              source={require("../../../assets/dashboard-header.png")}
              style={styles.backgroundImage}
            >
              <StyledHeaderContent>
                <StyledMenuContainer
                  onPress={() => props.navigation.openDrawer()}
                >
                  <Image
                    source={require("../../../assets/menu.png")}
                    style={styles.menuImage}
                  />
                </StyledMenuContainer>
                <StyledHeaderLabelContainer>
                  <Label
                    text="Total Revenue "
                    color={theme.colors.white}
                    fontSize={theme.fontSize.normalSmall}
                    fontFamily={theme.fontFamily.regular}
                    top="0"
                  />
                  <Label
                    text={`$${calculateTotalRevenue()}`}
                    color={theme.colors.white}
                    fontSize={theme.fontSize.normal}
                    fontFamily={theme.fontFamily.bold}
                    top="0"
                  />
                </StyledHeaderLabelContainer>
              </StyledHeaderContent>
            </ImageBackground>
          </StyledImageContainer>

          <StyledBodyContainer>
            {/* graph card */}
            <StyledGraphCard style={styles.graphCard}>
              <StyledFilterBox onPress={onFilterChange}>
                <Text style={{ marginTop: -3 }}>{selectedOption}</Text>
                <CustomIcon name="dropdown" />
              </StyledFilterBox>

              <View
                style={{
                  height: 200,
                  flexDirection: "row",
                  flex: 0.92,
                  // borderColor: "red",
                  // borderWidth: 1,
                }}
              >
                <YAxis
                  style={{ flex: 0.08 }}
                  data={chartData}
                  yAccessor={({ item }) => item.Revenue}
                  contentInset={{ top: 30, bottom: 5 }}
                  svg={{
                    fill: "#484848",
                    fontSize: 10,
                  }}
                />
                <BarChart
                  style={{ flex: 0.9 }}
                  data={chartData}
                  svg={{ fill: theme.colors.skyBlue }}
                  contentInset={{ top: 30, bottom: 5 }}
                  yAccessor={({ item }) => item.Revenue}
                >
                  <Grid />
                </BarChart>
              </View>
              <View
                style={{
                  flexDirection: "row",
                  flex: 0.3,
                  height: 30,
                  paddingTop: 5,
                  // borderColor: "red",
                  // borderWidth: 1,
                }}
              >
                <View style={{ flex: 0.08 }}></View>
                <XAxis
                  style={{
                    flex: 0.9,
                    // borderColor: "red",
                    // borderWidth: 1,
                  }}
                  data={chartData}
                  formatLabel={(index) => chartData[index].name}
                  contentInset={{ left: 15, right: 10 }}
                  svg={{
                    fontSize: 10,
                    fill: "#484848",
                    // rotate: -90,
                    textAnchor: "middle",
                    dx: 30,
                    rotation: 90,
                    originY: 0,
                  }}
                />
              </View>
            </StyledGraphCard>

            {/* start date and end date */}
            <StyledDatesContainer>
              <TouchableOpacity
                onPress={() => setStartDateModalOpen(true)}
                style={styles.dateBox}
              >
                <Label
                  text={startDate ? startDate : "Start Date"}
                  color="#939595"
                  fontSize={theme.fontSize.normalSmall}
                  fontFamily={theme.fontFamily.regular}
                  top="0"
                />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setEndDateModalOpen(true)}
                style={styles.dateBox}
              >
                <Label
                  text={endDate ? endDate : "End Date"}
                  color="#939595"
                  fontSize={theme.fontSize.normalSmall}
                  fontFamily={theme.fontFamily.regular}
                  top="0"
                />
              </TouchableOpacity>
            </StyledDatesContainer>

            {/* links */}
            <QuickLinksContainer>
              <DashboardQuickLink
                firstLabel={totalDrivers.toString()}
                secondLabel="Drivers"
                onPress={() => NavigationService.navigate("Drivers")}
              />
              <DashboardQuickLink
                secondLabel="Withdraw Funds"
                onPress={() => NavigationService.navigate("WithdrawFunds")}
              />
              <DashboardQuickLink
                secondLabel="Add Bank Detail"
                onPress={() => NavigationService.navigate("AddBankDetails")}
              />
            </QuickLinksContainer>
          </StyledBodyContainer>

          {/* date picker modals */}
          <Modal
            setModalOpen={setStartDateModalOpen}
            modalOpen={startDateModalOpen}
          >
            <DatePicker onDaySelect={onStartDateChange} />
          </Modal>

          <Modal
            setModalOpen={setEndDateModalOpen}
            modalOpen={endDateModalOpen}
          >
            <DatePicker onDaySelect={onEndDateChange} minDate={startDate} />
          </Modal>
        </StyledContentContainer>
      </ImageBackground>
      {/* <Loading loading={loading || ownerLoading} /> */}
    </StyledMainContainer>
  );
};

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    resizeMode: "cover",
  },
  headerImage: {
    height: "100%",
    width: "100%",
  },
  menuImage: {
    height: 25,
    width: 25,
  },
  lineImage: {
    height: 180,
    width: "100%",
  },
  graphCard: {
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
    height: 280,
    borderWidth: 1,
    borderColor: "#ebebeb",
    backgroundColor: theme.colors.white,
    paddingHorizontal: 5,
    paddingTop: 10,
  },
  dateBox: {
    borderWidth: 1,
    borderColor: "#d7d7d7",
    width: (width - 50) / 2,
    marginRight: 10,
    height: 45,
    justifyContent: "center",
    paddingLeft: 10,
  },
});

export default connectActionSheet(OwnerDashboard);
