import Config from "react-native-config";

export const Constants = {
  BASE_URL: Config.BASE_URL,
  ERROR: {},
  GOOGLEAPIKEY: Config.GOOGLEAPIKEY,
  STRIPE: {
    PUBLISHABLE_KEY: Config.PUBLISHABLE_KEY,
  },
  SERVICE_CHARGE: 0,
  SUPPORT_EMAIL: "support@getparkingeasy.com",
  URL: "www.getparkingeasy.net",
  PHONE_NUMBER: "+1(516) 350-5409",
  LATE_FEE: 0,
  CARS: [
    {
      src: require("../../assets/hatch.png"),
      value: "hatch",
      text: "hatch",
      dimension: "1.52 x 13m (5 x 42.6ft)",
    },
    {
      src: require("../../assets/convertible.png"),
      value: "convertible",
      text: "convertible",
      dimension: "1.52 x 15m (5 x 49.2ft)",
    },
    {
      src: require("../../assets/coupe.png"),
      value: "coupe",
      text: "coupe",
      dimension: "1.52 x 17m (5 x 55.7ft)",
    },
    {
      src: require("../../assets/saloon.png"),
      value: "saloon",
      text: "saloon",
      dimension: "1.52 x 19m (5 x 62.3ft)",
    },
    {
      src: require("../../assets/mpv.png"),
      value: "mpv",
      text: "mpv",
      dimension: "1.52 x 20m (5 x 65.6ft)",
    },
    {
      src: require("../../assets/micro.png"),
      value: "micro",
      text: "micro",
      dimension: "1.52 x 10m (5 x 32.8ft)",
    },
    {
      src: require("../../assets/small-suv.png"),
      value: "smallSuv",
      text: "small Suv",
      dimension: "1.52 x 20m (5 x 65.6ft)",
    },
    {
      src: require("../../assets/large-suv.png"),
      value: "largeSuv",
      text: "large Suv",
      dimension: "1.52 x 23m (5 x 75.4ft)",
    },
    {
      src: require("../../assets/small-van.png"),
      value: "smallVan",
      text: "small Van",
      dimension: "1.52 x 18m (5 x 59ft)",
    },
    {
      src: require("../../assets/large-van.png"),
      value: "largeVan",
      text: "large Van",
      dimension: "1.52 x 25m (5 x 82ft)",
    },
    {
      src: require("../../assets/truck-cab.png"),
      value: "truckCab",
      text: "truck Cab",
      dimension: "1.52 x 17m (5 x 55.7ft)",
    },
    {
      src: require("../../assets/pick-up-truck.png"),
      value: "truckPicup",
      text: "Pick-up truck",
      dimension: "1.52 x 18m (5 x 59ft)",
    },
  ],
};
