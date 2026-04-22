import React, { useEffect } from "react";
import { FlatList } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import Toast, { DURATION } from "react-native-easy-toast";

import { Driver, LogoHeader, Loading, Label } from "../../components";
import { StyledContentContainer, StyledMainContainer } from "./style";
import NavigationService from "../../lib/navigationService";
import { getDriversAction } from "./action";
import theme from "../../theme";

const Drivers = () => {
  let dispatch = useDispatch();

  const { loading, drivers, error } = useSelector((state) => ({
    loading: state.getDriversReducer.loading,
    drivers: state.getDriversReducer.drivers,
    error: state.getDriversReducer.error,
  }));

  useEffect(() => {
    dispatch(getDriversAction());
  }, []);

  useEffect(() => {
    if (error !== "") {
      this.toast.show(error.toString(), 2000);
    }
  }, [error]);

  const renderItem = ({ item }) => <Driver driver={item} />;

  return (
    <StyledMainContainer>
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

      <LogoHeader
        label="Drivers"
        onBackPress={() => NavigationService.navigate("OwnerDashboard")}
      />
      <StyledContentContainer>
        <FlatList
          data={drivers}
          keyExtractor={(driver) => driver._id}
          renderItem={renderItem}
          contentContainerStyle={{
            paddingBottom: 10,
            marginBottom: 10,
          }}
          ListEmptyComponent={() => {
            return !loading && drivers && drivers.length === 0 ? (
              <Label
                text="No data found"
                color={theme.colors.black}
                fontSize={theme.fontSize.normalSmall}
                style={{ textAlign: "center" }}
              />
            ) : null;
          }}
        />
      </StyledContentContainer>
      <Loading loading={loading} />
    </StyledMainContainer>
  );
};

export default Drivers;
