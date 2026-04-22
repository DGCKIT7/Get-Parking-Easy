import AsyncStorage from "@react-native-community/async-storage";
import { Constants } from "./constants";
import { delay, logout } from "./helperFunctions";
let domainUrl = Constants.BASE_URL;

export default {
  GET: (link) =>
    new Promise(async (resolve, reject) => {
      const type = await AsyncStorage.getItem("type");
      const access_token = await AsyncStorage.getItem("access_token");
      const account_type = await AsyncStorage.getItem("accountType");
      let token = "";
      if (account_type === "Driver") {
        token = await AsyncStorage.getItem("token");
      } else if (account_type === "Owner") {
        token = await AsyncStorage.getItem("ownerToken");
      }
      const qs = access_token ? `?access_token=${access_token}` : "";
      const url = domainUrl + link + qs;

      fetch(url, {
        method: "GET",
        headers: {
          Authorization: token ? `JWT ${token}` : "",
          type: qs ? type : "",
          "Cache-Control": "no-cache",
        },
      })
        .then((response) => response.json())
        .then(async (responseText) => {
          if (responseText.status === 401) {
            logout(account_type);
          }
          resolve(responseText);
          await delay();
        })
        .catch((error) => {
          reject(error);
        });
    }),

  POST: (link, data) =>
    new Promise(async (resolve, reject) => {
      const type = await AsyncStorage.getItem("type");
      const access_token = await AsyncStorage.getItem("access_token");
      const account_type = await AsyncStorage.getItem("accountType");

      let token = "";
      if (account_type === "Driver") {
        token = await AsyncStorage.getItem("token");
      } else if (account_type === "Owner") {
        token = await AsyncStorage.getItem("ownerToken");
      }
      const qs = access_token ? `?access_token=${access_token}` : "";
      const url = domainUrl + link + qs;
      fetch(url, {
        body: JSON.stringify(data),
        method: "POST",
        headers: {
          Authorization: token ? `JWT ${token}` : "",
          type: qs ? type : "",
          "Content-type": "application/json",
        },
      })
        .then((response) => response.json())
        .then(async (responseText) => {
          if (responseText.status === 401) {
            logout(account_type);
            await delay();
          }
          resolve(responseText);
        })
        .catch((error) => {
          reject(error);
        });
    }),

  POST1: (link, file) =>
    new Promise(async (resolve, reject) => {
      const type = await AsyncStorage.getItem("type");
      const access_token = await AsyncStorage.getItem("access_token");
      const account_type = await AsyncStorage.getItem("accountType");

      let token = "";
      if (account_type === "Driver") {
        token = await AsyncStorage.getItem("token");
      } else if (account_type === "Owner") {
        token = await AsyncStorage.getItem("ownerToken");
      }
      const qs = access_token ? `?access_token=${access_token}` : "";
      const url = domainUrl + link + qs;

      var data = new FormData();
      data.append("file", file);
      fetch(url, {
        body: data,
        method: "POST",
        headers: {
          type: qs ? type : "",
          Authorization: token ? `JWT ${token}` : "",
        },
      })
        .then((response) => response.json())
        .then(async (responseText) => {
          if (responseText.status === 401) {
            logout(account_type);
            await delay();
          }

          resolve(responseText);
        })
        .catch((error) => {
          reject(error);
        });
    }),

  PUT: (link, data) =>
    new Promise(async (resolve, reject) => {
      const type = await AsyncStorage.getItem("type");
      const access_token = await AsyncStorage.getItem("access_token");
      const account_type = await AsyncStorage.getItem("accountType");

      let token = "";
      if (account_type === "Driver") {
        token = await AsyncStorage.getItem("token");
      } else if (account_type === "Owner") {
        token = await AsyncStorage.getItem("ownerToken");
      }
      const qs = access_token ? `?access_token=${access_token}` : "";
      const url = domainUrl + link + qs;
      fetch(url, {
        body: JSON.stringify(data),
        method: "PUT",
        headers: {
          Authorization: token ? `JWT ${token}` : "",
          type: qs ? type : "",
          "Content-type": "application/json",
        },
      })
        .then((response) => response.json())
        .then(async (responseText) => {
          if (responseText.status === 401) {
            logout(account_type);
            await delay();
          }
          resolve(responseText);
        })
        .catch((error) => {
          reject(error);
        });
    }),

  SOCIALDATAGET: (link, data) =>
    new Promise((resolve, reject) => {
      const url = domainUrl + link;
      console.log(url);
      fetch(url, {
        method: "GET",
        headers: {
          type: data.type,
          "Cache-Control": "no-cache",
        },
      })
        .then((response) => response.json())
        .then((responseText) => {
          resolve(responseText);
        })
        .catch((error) => {
          reject(error);
        });
    }),
};
