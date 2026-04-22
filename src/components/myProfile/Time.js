import React, { useState, useEffect } from "react";
import { StyleSheet, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import BouncyCheckbox from "react-native-bouncy-checkbox";
import moment from "moment";

import { CalendarStrip } from "../";
import { TimeSlotRow, NewButton } from "../";
import { setOwnerDataAction } from "../../screens/ownerLogin/action";
import { validateTimeInfo } from "../../lib/helperFunctions";

const timeSlotsOptions = [
  {
    id: 1,
    value: {
      start: {
        hour: "00",
        min: "00",
      },
      end: {
        hour: "01",
        min: "00",
      },
    },
  },
  {
    id: 2,
    value: {
      start: {
        hour: "01",
        min: "00",
      },
      end: {
        hour: "02",
        min: "00",
      },
    },
  },
  {
    id: 3,
    value: {
      start: {
        hour: "02",
        min: "00",
      },
      end: {
        hour: "03",
        min: "00",
      },
    },
  },
  {
    id: 4,
    value: {
      start: {
        hour: "03",
        min: "00",
      },
      end: {
        hour: "04",
        min: "00",
      },
    },
  },
  {
    id: 5,
    value: {
      start: {
        hour: "04",
        min: "00",
      },
      end: {
        hour: "05",
        min: "00",
      },
    },
  },
  {
    id: 6,
    value: {
      start: {
        hour: "05",
        min: "00",
      },
      end: {
        hour: "06",
        min: "00",
      },
    },
  },
  {
    id: 7,
    value: {
      start: {
        hour: "06",
        min: "00",
      },
      end: {
        hour: "07",
        min: "00",
      },
    },
  },
  {
    id: 8,
    value: {
      start: {
        hour: "07",
        min: "00",
      },
      end: {
        hour: "08",
        min: "00",
      },
    },
  },
  {
    id: 9,
    value: {
      start: {
        hour: "08",
        min: "00",
      },
      end: {
        hour: "09",
        min: "00",
      },
    },
  },
  {
    id: 10,
    value: {
      start: {
        hour: "09",
        min: "00",
      },
      end: {
        hour: "10",
        min: "00",
      },
    },
  },
  {
    id: 11,
    value: {
      start: {
        hour: "10",
        min: "00",
      },
      end: {
        hour: "11",
        min: "00",
      },
    },
  },
  {
    id: 12,
    value: {
      start: {
        hour: "11",
        min: "00",
      },
      end: {
        hour: "12",
        min: "00",
      },
    },
  },
  {
    id: 13,
    value: {
      start: {
        hour: "12",
        min: "00",
      },
      end: {
        hour: "13",
        min: "00",
      },
    },
  },
  {
    id: 14,
    value: {
      start: {
        hour: "13",
        min: "00",
      },
      end: {
        hour: "14",
        min: "00",
      },
    },
  },
  {
    id: 15,
    value: {
      start: {
        hour: "14",
        min: "00",
      },
      end: {
        hour: "15",
        min: "00",
      },
    },
  },
  {
    id: 16,
    value: {
      start: {
        hour: "15",
        min: "00",
      },
      end: {
        hour: "16",
        min: "00",
      },
    },
  },
  {
    id: 17,
    value: {
      start: {
        hour: "16",
        min: "00",
      },
      end: {
        hour: "17",
        min: "00",
      },
    },
  },
  {
    id: 18,
    value: {
      start: {
        hour: "17",
        min: "00",
      },
      end: {
        hour: "18",
        min: "00",
      },
    },
  },
  {
    id: 19,
    value: {
      start: {
        hour: "18",
        min: "00",
      },
      end: {
        hour: "19",
        min: "00",
      },
    },
  },
  {
    id: 20,
    value: {
      start: {
        hour: "19",
        min: "00",
      },
      end: {
        hour: "20",
        min: "00",
      },
    },
  },
  {
    id: 21,
    value: {
      start: {
        hour: "20",
        min: "00",
      },
      end: {
        hour: "21",
        min: "00",
      },
    },
  },
  {
    id: 22,
    value: {
      start: {
        hour: "21",
        min: "00",
      },
      end: {
        hour: "22",
        min: "00",
      },
    },
  },
  {
    id: 23,
    value: {
      start: {
        hour: "22",
        min: "00",
      },
      end: {
        hour: "23",
        min: "00",
      },
    },
  },
  {
    id: 24,
    value: {
      start: {
        hour: "23",
        min: "00",
      },
      end: {
        hour: "00",
        min: "00",
      },
    },
  },
];

const Time = ({ onNextPress, toast }) => {
  let dispatch = useDispatch();

  const [selectedDate, setSelectedDate] = useState(moment().toDate());
  const [activeTimeSlots, setActiveTimeSlots] = useState([]);
  const [repeatTimeSlots, setRepeatTimeSlots] = useState([]);

  const [isAllSlotSelected, setIsAllSlotSelected] = useState(false);

  const [data, setData] = useState({
    allocation: [],
  });

  const { ownerDetail } = useSelector((state) => ({
    ownerDetail: state.ownerReducer.userDetail,
  }));

  useEffect(() => {
    setData({
      allocation: ownerDetail?.allocation ? ownerDetail.allocation : [],
    });

    handleSelectedDateChange(moment());
    if (ownerDetail.allocation && ownerDetail.allocation.length > 0) {
      setActiveRepeatSlots(moment());
    }
  }, [ownerDetail]);

  const handleSelectedDateChange = (date) => {
    setSelectedDate(date.toISOString());
    if (ownerDetail.allocation && ownerDetail.allocation.length > 0) {
      setActiveRepeatSlots(date);
    }
  };

  const setActiveRepeatSlots = (date) => {
    let selectedRecord = ownerDetail.allocation.find(
      (item) => item.date === date.format("YYYY-MM-DD")
    );

    let tempActiveArray = [];
    let tempRepeatArray = [];
    selectedRecord.timeSlots.map((item) => {
      if (item.isActive) {
        tempActiveArray.push(item.start.hour);
      }
      if (item.isRepeat) {
        tempRepeatArray.push(item.start.hour);
      }
    });
    setActiveTimeSlots(tempActiveArray);
    setRepeatTimeSlots(tempRepeatArray);
  };

  const onTimeAllocationChange = (index, isActive, isRepeat) => {
    let tempTimeSlots = [];
    let existingAllocations = ownerDetail.allocation
      ? ownerDetail.allocation
      : [];

    let todayRecordIndex = existingAllocations.findIndex(
      (item) => item.date === moment(selectedDate).format("YYYY-MM-DD")
    );

    let tempTimeSlot = {
      available: true,
      isActive: isActive,
      isRepeat: isRepeat,
      id: -1,
      ...timeSlotsOptions[index].value,
    };

    console.log("temptimeslot", tempTimeSlot);

    if (todayRecordIndex !== -1) {
      let existingTimeSlotIndex = existingAllocations[
        todayRecordIndex
      ].timeSlots.findIndex(
        (item) => item.start.hour === timeSlotsOptions[index].value.start.hour
      );
      console.log("time slot index", existingTimeSlotIndex);

      if (existingTimeSlotIndex !== -1) {
        existingAllocations[todayRecordIndex].timeSlots[existingTimeSlotIndex] =
          tempTimeSlot;
        tempTimeSlots = [...existingAllocations[todayRecordIndex].timeSlots];
      } else {
        tempTimeSlots = [
          ...existingAllocations[todayRecordIndex].timeSlots,
          tempTimeSlot,
        ];
      }

      console.log("temp time slots", tempTimeSlots);
      existingAllocations[todayRecordIndex] = {
        date: moment(selectedDate).format("YYYY-MM-DD"),
        timeSlots: tempTimeSlots,
      };
    } else {
      tempTimeSlots = [tempTimeSlot];

      existingAllocations.push({
        date: moment(selectedDate).format("YYYY-MM-DD"),
        timeSlots: tempTimeSlots,
      });
    }
    console.log("existing allocations", existingAllocations);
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
    } else {
      onNextPress();
    }
  };

  return (
    <View>
      <View style={styles.calendarContainer}>
        <CalendarStrip
          onDateChange={handleSelectedDateChange}
          selectedDate={selectedDate}
        />
      </View>
      <View style={{ paddingHorizontal: 20 }}>
        <BouncyCheckbox
          size={25}
          fillColor="red"
          unfillColor="#FFFFFF"
          text="Whole day"
          iconStyle={{ borderColor: "red" }}
          onPress={(isChecked) => setIsAllSlotSelected(!isAllSlotSelected)}
        />

        <View style={styles.timeSlotView}>
          {/* time slot row starts */}
          {timeSlotsOptions.length > 0 &&
            timeSlotsOptions.map((timeSlot, index) => {
              return (
                <TimeSlotRow
                  key={index}
                  index={index}
                  timeSlot={timeSlot.value}
                  activeTimeSlots={activeTimeSlots}
                  repeatTimeSlots={repeatTimeSlots}
                  toast={toast}
                  selectedDate={selectedDate}
                  onTimeAllocationChange={onTimeAllocationChange}
                />
              );
            })}
          {/* time slot row ends */}
        </View>
      </View>
      <View style={{ paddingVertical: 10, paddingHorizontal: 20 }}>
        <NewButton buttonText="NEXT" onPress={() => onSubmit()} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  calendarContainer: {
    paddingBottom: 5,
    alignItems: "center",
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
    paddingTop: 20,
    paddingBottom: 40,
    width: "100%",
  },
  timeText: {
    color: "#939595",
  },
});

export default Time;
