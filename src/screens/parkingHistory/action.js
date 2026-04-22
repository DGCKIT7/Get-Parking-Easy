import {
    DRIVER_PARKING_HISTORY_ACTION,
    
  } from "./types";
  
  export const getDriverParkingHistory = data => ({
    type: DRIVER_PARKING_HISTORY_ACTION,
    payload: data
  });
  