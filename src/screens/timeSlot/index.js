import React, { useState, useEffect } from "react";
import { StyleSheet, View, SafeAreaView, ScrollView } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import moment from "moment";
import Toast, { DURATION } from "react-native-easy-toast";
import { Switch } from "react-native-switch";

import theme from "../../theme";

import {
  CalendarStrip,
  TimeSlotRow,
  NewButton,
  LogoHeader,
  Loading,
} from "../../components";
import {
  setOwnerDataAction,
  ownerUpdateAction,
  getLoggedInOwnerAction,
} from "../ownerLogin/action";
import { removeDuplicates, validateTimeInfo } from "../../lib/helperFunctions";
import NavigationService from "../../lib/navigationService";

const timeSlotsOptions = [
  {
    start: {
      hour: "00",
      min: "00",
    },
    end: {
      hour: "01",
      min: "00",
    },
    isActive: false,
    isRepeat: false,
  },
  {
    start: {
      hour: "01",
      min: "00",
    },
    end: {
      hour: "02",
      min: "00",
    },
    isActive: false,
    isRepeat: false,
  },
  {
    start: {
      hour: "02",
      min: "00",
    },
    end: {
      hour: "03",
      min: "00",
    },
    isActive: false,
    isRepeat: false,
  },
  {
    start: {
      hour: "03",
      min: "00",
    },
    end: {
      hour: "04",
      min: "00",
    },
    isActive: false,
    isRepeat: false,
  },
  {
    start: {
      hour: "04",
      min: "00",
    },
    end: {
      hour: "05",
      min: "00",
    },
    isActive: false,
    isRepeat: false,
  },
  {
    start: {
      hour: "05",
      min: "00",
    },
    end: {
      hour: "06",
      min: "00",
    },
    isActive: false,
    isRepeat: false,
  },
  {
    start: {
      hour: "06",
      min: "00",
    },
    end: {
      hour: "07",
      min: "00",
    },
    isActive: false,
    isRepeat: false,
  },
  {
    start: {
      hour: "07",
      min: "00",
    },
    end: {
      hour: "08",
      min: "00",
    },
    isActive: false,
    isRepeat: false,
  },
  {
    start: {
      hour: "08",
      min: "00",
    },
    end: {
      hour: "09",
      min: "00",
    },
    isActive: false,
    isRepeat: false,
  },
  {
    start: {
      hour: "09",
      min: "00",
    },
    end: {
      hour: "10",
      min: "00",
    },
    isActive: false,
    isRepeat: false,
  },
  {
    start: {
      hour: "10",
      min: "00",
    },
    end: {
      hour: "11",
      min: "00",
    },
    isActive: false,
    isRepeat: false,
  },
  {
    start: {
      hour: "11",
      min: "00",
    },
    end: {
      hour: "12",
      min: "00",
    },
    isActive: false,
    isRepeat: false,
  },
  {
    start: {
      hour: "12",
      min: "00",
    },
    end: {
      hour: "13",
      min: "00",
    },
    isActive: false,
    isRepeat: false,
  },
  {
    start: {
      hour: "13",
      min: "00",
    },
    end: {
      hour: "14",
      min: "00",
    },
    isActive: false,
    isRepeat: false,
  },
  {
    start: {
      hour: "14",
      min: "00",
    },
    end: {
      hour: "15",
      min: "00",
    },
    isActive: false,
    isRepeat: false,
  },
  {
    start: {
      hour: "15",
      min: "00",
    },
    end: {
      hour: "16",
      min: "00",
    },
    isActive: false,
    isRepeat: false,
  },
  {
    start: {
      hour: "16",
      min: "00",
    },
    end: {
      hour: "17",
      min: "00",
    },
    isActive: false,
    isRepeat: false,
  },
  {
    start: {
      hour: "17",
      min: "00",
    },
    end: {
      hour: "18",
      min: "00",
    },
    isActive: false,
    isRepeat: false,
  },
  {
    start: {
      hour: "18",
      min: "00",
    },
    end: {
      hour: "19",
      min: "00",
    },
    isActive: false,
    isRepeat: false,
  },
  {
    start: {
      hour: "19",
      min: "00",
    },
    end: {
      hour: "20",
      min: "00",
    },
    isActive: false,
    isRepeat: false,
  },
  {
    start: {
      hour: "20",
      min: "00",
    },
    end: {
      hour: "21",
      min: "00",
    },
    isActive: false,
    isRepeat: false,
  },
  {
    start: {
      hour: "21",
      min: "00",
    },
    end: {
      hour: "22",
      min: "00",
    },
    isActive: false,
    isRepeat: false,
  },
  {
    start: {
      hour: "22",
      min: "00",
    },
    end: {
      hour: "23",
      min: "00",
    },
    isActive: false,
    isRepeat: false,
  },
  {
    start: {
      hour: "23",
      min: "00",
    },
    end: {
      hour: "00",
      min: "00",
    },
    isActive: false,
    isRepeat: false,
  },
];

const TimeSlot = () => {
  let dispatch = useDispatch();

  const [toastRef, setToastRef] = useState("");
  const [selectedDate, setSelectedDate] = useState(moment().toDate());
  const [wholeDayLoading, setWholeDayLoading] = useState(false);
  const [isAllSlotSelected, setIsAllSlotSelected] = useState(false);

  const [data, setData] = useState({
    allocation: [],
  });

  const [renderTimeSlots, setRenderTimeSlots] = useState([]);

  const { ownerDetail, loading, error, success } = useSelector((state) => ({
    ownerDetail: state.ownerReducer.userDetail,
    loading: state.ownerReducer.loading,
    error: state.ownerReducer.error,
    success: state.ownerReducer.success,
  }));

  useEffect(() => {
    setRenderTimeSlots([...timeSlotsOptions]);
    dispatch(getLoggedInOwnerAction());
  }, []);

  useEffect(() => {
    setData({
      allocation: ownerDetail?.allocation ? ownerDetail.allocation : [],
    });
    // handleSelectedDateChange(moment());
    if (ownerDetail.allocation && ownerDetail.allocation.length > 0) {
      setActiveRepeatSlots(selectedDate);
    }
  }, [ownerDetail]);

  useEffect(() => {
    if (error !== "") {
      this.toast.show(error.toString(), 2000);
    }
  }, [error]);

  useEffect(() => {
    if (success !== "") {
      this.toast.show(success.toString(), 2000);
    }
  }, [success]);

  const handleSelectedDateChange = (date) => {
    setSelectedDate(date.toISOString());
    if (ownerDetail.allocation && ownerDetail.allocation.length > 0) {
      setActiveRepeatSlots(date.toISOString());
    }
  };

  const setActiveRepeatSlots = (date) => {
    let lastDayRecord;
    let currentDayRecord;
    if (ownerDetail?.allocation?.length > 0) {
      ownerDetail.allocation.sort((a, b) => {
        return moment(b.date).diff(a.date);
      });
    }

    let allocationCopy = ownerDetail.allocation
      ? JSON.parse(JSON.stringify(ownerDetail.allocation))
      : [];

    currentDayRecord = allocationCopy.find(
      (item) => item.date === moment(date).format("YYYY-MM-DD")
    );

    let selectedCurrentDate = moment(date).subtract(7, "days").toISOString();
    let lastItem = allocationCopy[allocationCopy.length - 1];

    while (
      moment(selectedCurrentDate).isAfter(lastItem.date) &&
      !lastDayRecord
    ) {
      //getting last day record

      lastDayRecord = allocationCopy.find(
        (item) => item.date === moment(selectedCurrentDate).format("YYYY-MM-DD")
      );
      selectedCurrentDate = moment(selectedCurrentDate)
        .subtract(7, "days")
        .toISOString();
    }
    // console.log("current", currentDayRecord);
    // console.log("previous", lastDayRecord);

    //selected day record time slots
    let tempArray = [...timeSlotsOptions];

    //if current record found then listing based on current record
    if (currentDayRecord && Object.keys(currentDayRecord).length > 0) {
      currentDayRecord.timeSlots.map((item) => {
        let tempIndex = tempArray.findIndex(
          (t) => t.start.hour === item.start.hour
        );
        if (tempIndex !== -1) {
          tempArray[tempIndex] = item;
        }
      });
      //if last record found and it has repeat record and that record doesn't exist in current record then listing those records too.
      if (lastDayRecord && Object.keys(lastDayRecord).length > 0) {
        lastDayRecord.timeSlots.map((item) => {
          let tempIndex = tempArray.findIndex(
            (t) =>
              !t.id &&
              t.start.hour === item.start.hour &&
              item.isRepeat === true
          );
          if (tempIndex !== -1) {
            item["isActive"] = true;
            tempArray[tempIndex] = item;
          }
        });
      }
    } else if (lastDayRecord && Object.keys(lastDayRecord).length > 0) {
      //if last record found then listing based on current record with repeat value only
      lastDayRecord.timeSlots.map((item) => {
        let tempIndex = tempArray.findIndex(
          (t) => t.start.hour === item.start.hour && item.isRepeat === true
        );
        if (tempIndex !== -1) {
          item["isActive"] = true;
          tempArray[tempIndex] = item;
        }
      });
    }

    console.log(tempArray);
    setRenderTimeSlots(tempArray);

    //checking if from current hour to end of day if all are active or not
    let activeSlotsCounter = 0;
    let totalHoursCounter = 0;
    let currentHour = Number(moment().format("HH")) + 1;
    while (currentHour !== 24) {
      let hour = currentHour < 10 ? `0${currentHour}` : currentHour.toString();
      if (
        tempArray.findIndex((t) => t.start.hour === hour && t.isActive) !== -1
      ) {
        activeSlotsCounter++;
      }
      totalHoursCounter++;
      currentHour++;
    }
    if (activeSlotsCounter === totalHoursCounter) {
      setIsAllSlotSelected(true);
    } else {
      setIsAllSlotSelected(false);
    }
  };

  const onTimeAllocationChange = (index, isActive, isRepeat) => {
    let existingAllocations = ownerDetail.allocation
      ? ownerDetail.allocation
      : [];

    if (existingAllocations.length > 0) {
      existingAllocations.sort((a, b) => {
        return moment(b.date).diff(a.date);
      });
    }

    //getting last day record
    let lastDayRecord = existingAllocations.find(
      (item) => item.date === moment(selectedDate).format("YYYY-MM-DD")
    );

    let tempRenderTimeSlotsArray = renderTimeSlots;
    let timeSlotTimings = tempRenderTimeSlotsArray[index];

    if (timeSlotTimings.start.hour === "23") {
      timeSlotTimings.end.hour = "23";
      timeSlotTimings.end.min = "59";
    }

    let tempTimeSlot = {
      available: true,
      isActive: isActive,
      isRepeat: isRepeat,
      id: -1,
      start: timeSlotTimings.start,
      end: timeSlotTimings.end,
    };
    tempRenderTimeSlotsArray[index] = tempTimeSlot;

    let submitTimeSlots = tempRenderTimeSlotsArray.filter((t) => t.id);

    if (lastDayRecord && Object.keys(lastDayRecord).length > 0) {
      lastDayRecord["timeSlots"] = submitTimeSlots;
    } else {
      existingAllocations.push({
        date: moment(selectedDate).format("YYYY-MM-DD"),
        timeSlots: submitTimeSlots,
      });
    }

    onChangeHandler("allocation", existingAllocations);
  };

  const onChangeHandler = (type, value) => {
    let tempData = data;

    tempData[type] = value;
    setData(tempData);
    dispatch(setOwnerDataAction({ ...ownerDetail, ...tempData }));
  };

  const onSubmit = () => {
    const { isValidTimeInfo, timeInfoErrorMessage } = validateTimeInfo(data);

    if (!isValidTimeInfo) {
      toast.show(timeInfoErrorMessage, 2000);
    } else if (!ownerDetail?.hourlyRate) {
      toast.show("Please add hourly rate from the profile screen.", 2000);
      onChangeHandler("allocation", []);
      setRenderTimeSlots([...timeSlotsOptions]);
    } else {
      let submitData = {
        _id: ownerDetail?._id,
        address: ownerDetail?.address,
        allocation: ownerDetail?.allocation,
        carSize: ownerDetail?.carSize,
        city: ownerDetail?.city,
        country: ownerDetail?.country,
        email: ownerDetail?.email,
        endTime: ownerDetail.endTime ? ownerDetail.endTime : "",
        fname: ownerDetail?.fname,
        hourlyRate: ownerDetail.hourlyRate
          ? Number(ownerDetail?.hourlyRate)
          : "",
        lname: ownerDetail?.lname,
        location: ownerDetail?.location,
        parkingSpace: ownerDetail?.parkingSpace,
        phoneNumber: ownerDetail?.phoneNumber,
        startTime: ownerDetail.startTime ? ownerDetail.startTime : "",
        state: ownerDetail?.state,
        username: ownerDetail?.username,
        zipCode: ownerDetail?.zipCode,
      };
      dispatch(ownerUpdateAction(submitData));
    }
  };

  const handleWholeDayChange = () => {
    setWholeDayLoading(true);
    setIsAllSlotSelected(!isAllSlotSelected);
    setTimeout(() => {
      renderTimeSlots.map((timeSlot, index) => {
        let customSelectedDate = moment(selectedDate)
          .set({ hour: Number(timeSlot.start.hour), minute: 0 })
          .toISOString();
        if (moment(customSelectedDate).isAfter(moment())) {
          onTimeAllocationChange(index, !isAllSlotSelected, timeSlot.isRepeat);
        }
        if (index === renderTimeSlots.length - 1) {
          setWholeDayLoading(false);
        }
      });
    }, 100);
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Toast
        ref={(toast) => {
          this.toast = toast;
          setToastRef(toast);
        }}
        position={"top"}
        textStyle={{
          color: theme.colors.white,
          fontFamily: theme.fontFamily.regular,
          fontSize: theme.fontSize.verySmall,
        }}
      />

      <LogoHeader
        label={"Time slot"}
        onBackPress={() => NavigationService.navigate("OwnerDashboard")}
      />

      <ScrollView>
        <View style={styles.calendarContainer}>
          <CalendarStrip
            onDateChange={handleSelectedDateChange}
            selectedDate={selectedDate}
          />
        </View>
        {moment(selectedDate).isSameOrAfter(moment().subtract(1, "days")) ? (
          <View style={{ paddingHorizontal: 20 }}>
            <View style={styles.noteView}>
              <Label
                text="Note: "
                color="#070707"
                fontSize={theme.fontSize.normalSmall}
                fontFamily={theme.fontFamily.regular}
              />
              <Label
                text="By using switch you can select time slot."
                color="#070707"
                fontSize={theme.fontSize.normalSmall}
                fontFamily={theme.fontFamily.regular}
              />
            </View>
            {moment(selectedDate).isSameOrAfter(
              moment().subtract(1, "days")
            ) ? (
              <View style={styles.wholeDayView}>
                <Switch
                  value={isAllSlotSelected}
                  onPress={() => handleWholeDayChange()}
                  renderActiveText={false}
                  renderInActiveText={false}
                  backgroundActive={"#35c75a"}
                  backgroundInactive={"#e8e9eb"}
                  circleActiveColor={"#fff"}
                  circleInActiveColor={"#fff"}
                  circleSize={20}
                  barHeight={28}
                  circleBorderWidth={0}
                  switchWidthMultiplier={2.3}
                />
                <Label
                  text="Whole day"
                  color={"#939595"}
                  fontSize={theme.fontSize.normalSmall}
                  fontFamily={theme.fontFamily.regular}
                  top="0"
                  style={styles.wholeDayLabel}
                />
              </View>
            ) : null}

            <View style={styles.timeSlotView}>
              {/* time slot row starts */}
              {renderTimeSlots.length > 0 &&
                renderTimeSlots.map((timeSlot, index) => {
                  let customSelectedDate = moment(selectedDate)
                    .set({ hour: Number(timeSlot.start.hour), minute: 0 })
                    .toISOString();
                  if (moment(customSelectedDate).isAfter(moment())) {
                    return (
                      <TimeSlotRow
                        key={index}
                        index={index}
                        timeSlot={timeSlot}
                        // activeTimeSlots={activeTimeSlots}
                        // repeatTimeSlots={repeatTimeSlots}
                        toast={toastRef}
                        selectedDate={selectedDate}
                        onTimeAllocationChange={onTimeAllocationChange}
                      />
                    );
                  }
                })}
              {/* time slot row ends */}
            </View>
          </View>
        ) : null}
        {moment(selectedDate).isSameOrAfter(moment().subtract(1, "days")) ? (
          <View style={{ paddingVertical: 10, paddingHorizontal: 20 }}>
            <NewButton buttonText="SUBMIT" onPress={() => onSubmit()} />
          </View>
        ) : null}
      </ScrollView>
      <Loading loading={loading || wholeDayLoading} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  calendarContainer: {
    paddingBottom: 5,
    alignItems: "center",
    marginTop: -2,
  },
  wholeDayView: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 20,
  },
  wholeDayLabel: {
    marginLeft: 15,
  },
  dateView: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 2,
  },
  leftArrow: {
    height: 15,
    width: 15,
    marginRight: 10,
  },
  rightArrow: {
    height: 15,
    width: 15,
    transform: [{ rotateX: "180deg" }, { rotateZ: "180deg" }],
    marginLeft: 10,
  },
  timeSlotView: {
    paddingVertical: 20,
    width: "100%",
  },
  timeText: {
    color: "#939595",
  },
  noteView: {
    flexDirection: "row",
  },
});

export default TimeSlot;
