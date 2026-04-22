import React, { Component } from "react";
import {
  FlatList,
  Text,
  ActivityIndicator,
  SafeAreaView,
  ImageBackground,
} from "react-native";
import AsyncStorage from "@react-native-community/async-storage";

import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import Toast, { DURATION } from "react-native-easy-toast";
import {
  Label,
  CustomIcon,
  Loading,
  ParkingDetailsContainer,
} from "../../components";
import theme from "../../theme";
import { getDriverParkingHistory } from "./action";
import {
  ContainContainer,
  ScreenNameContainer,
  BackButtonContainer,
  Header,
  MainContainer,
  HeaderContent,
} from "./style";

class ParkingHistoryScreen extends Component {
  static navigationOptions = {
    header: null,
  };
  state = {
    pageNo: 1,
    loading: false,
  };
  async componentDidMount() {
    const driverId = await AsyncStorage.getItem("userId");
    if (driverId) {
      this.props.getDriverParkingHistory({
        driverId,
        pageNo: 1,
        newData: true,
      });
    }
  }
  loadMoreHandler = async () => {
    const driverId = await AsyncStorage.getItem("userId");
    const { moreParking } = this.props;
    let { pageNo } = this.state;
    if (pageNo > 1 && moreParking && moreParking.length > 0) {
      pageNo = pageNo + 1;
      this.setState({ pageNo });
      if (driverId) {
        this.props.getDriverParkingHistory({ driverId, pageNo });
      }
    } else {
      if (pageNo === 1) {
        pageNo = pageNo + 1;

        this.setState({ pageNo });
        if (driverId) {
          this.props.getDriverParkingHistory({ driverId, pageNo });
        }
      }
    }
  };

  render() {
    let {
      error,
      driverParkingList,
      loading,
      moreParking,
      loadingMore,
    } = this.props;
    if (error) {
      this.toast.show(error.toString(), 5000);
    }

    return (
      <MainContainer>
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
        <SafeAreaView style={{ backgroundColor: theme.colors.skyBlue }}>
          <Header>
            <ImageBackground
              source={require("../../../assets/header_bg.png")}
              style={{ flex: 1 }}
              resizeMode="cover"
            >
              <HeaderContent>
                <BackButtonContainer
                  onPress={() => this.props.navigation.navigate("Map")}
                >
                  <CustomIcon name="back" />
                </BackButtonContainer>
                <ScreenNameContainer>
                  <Label
                    text="Parking History"
                    fontSize={theme.fontSize.normal}
                    color={theme.colors.white}
                    fontFamily={theme.fontFamily.regular}
                  />
                </ScreenNameContainer>
              </HeaderContent>
            </ImageBackground>
          </Header>
        </SafeAreaView>

        <ContainContainer>
          {driverParkingList && driverParkingList.length > 0 ? (
            <FlatList
              data={
                driverParkingList && driverParkingList.length > 0
                  ? driverParkingList
                  : []
              }
              renderItem={({ item }) => {
                return <ParkingDetailsContainer item={item} />;
              }}
              keyExtractor={(item) => item._id}
              onEndReached={this.loadMoreHandler}
              onEndReachedThreshold={0.5}
              showsVerticalScrollIndicator={false}
              ListEmptyComponent={() => {
                return !loading &&
                  driverParkingList &&
                  driverParkingList.length === 0 ? (
                  <Text style={{ textAlign: "center" }}>No Data found.</Text>
                ) : null;
              }}
              ListFooterComponent={() => {
                if (loadingMore) {
                  return (
                    <ActivityIndicator
                      size="large"
                      color={theme.colors.skyBlue}
                    />
                  );
                } else {
                  return null;
                }
              }}
            />
          ) : !loading &&
            driverParkingList &&
            driverParkingList.length === 0 ? (
            <Text
              style={{
                textAlign: "center",
                fontSize: theme.fontSize.normal,
                color: theme.colors.black,
                fontFamily: theme.fontFamily.regular,
              }}
            >
              No Data found.
            </Text>
          ) : null}
        </ContainContainer>
        <Loading loading={loading} />
      </MainContainer>
    );
  }
}

function mapDispatchToProps(dispatch) {
  return bindActionCreators(
    {
      getDriverParkingHistory,
    },
    dispatch
  );
}

const mapStateToProps = (state) => {
  return {
    loading: state.driverParkingReducer.loading,
    error: state.driverParkingReducer.error,
    driverParkingList: state.driverParkingReducer.driverParkingList,
    moreParking: state.driverParkingReducer.moreParking,
    loadingMore: state.driverParkingReducer.loadingMore,
  };
};

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(ParkingHistoryScreen);
