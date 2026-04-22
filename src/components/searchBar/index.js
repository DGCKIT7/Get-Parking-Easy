import React, { Component } from "react";
import { View, TouchableOpacity } from "react-native";
import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete";
import { CustomIcon } from "../index";
import { SearchBarContainer, Notification } from "../../screens/map/style";
import { Constants } from "../../lib/constants";
import theme from "../../theme";

const SearchBar = (props) => {
  const {
    openDrawer,
    searchText,
    listViewDisplayed,
    onAutoCompletePress,
    googleCompRef,
    onClearText,
  } = props;
  return (
    <SearchBarContainer>
      <GooglePlacesAutocomplete
        ref={(ref) => (ref ? googleCompRef(ref) : null)}
        placeholder="Search Location"
        minLength={2}
        returnKeyType={"search"}
        listViewDisplayed={listViewDisplayed}
        fetchDetails={true}
        renderDescription={(row) => row.description}
        onPress={onAutoCompletePress}
        query={{
          key: Constants.GOOGLEAPIKEY,
          language: "en",
          types: ["(cities)", "(car_dealer)"],
        }}
        styles={{
          textInputContainer: {
            marginLeft: 10,
            marginRight: 10,
            borderRadius: 10,
            padding: 10,
            alignItems: "center",
            backgroundColor: "#fff",
            elevation: 5,
            borderTopWidth: 0,
            height: 50,
          },
          description: {
            fontFamily: theme.fontFamily.black,
          },
          predefinedPlacesDescription: {
            color: "black",
          },
          container: {
            // position: 'absolute',
            // zIndex: 9999,
            // width: '100%',
          },
          textInput: {
            marginBottom: 5,
          },
          listView: {
            marginLeft: 10,
            marginRight: 10,
            backgroundColor: "#fff",
            height: 200,
            top: -2,
            elevation: 5,
            borderBottomLeftRadius: 10,
            borderBottomRightRadius: 10,
          },
        }}
        nearbyPlacesAPI="GooglePlacesSearch"
        GoogleReverseGeocodingQuery={{}}
        GooglePlacesSearchQuery={{
          rankby: "distance",
          types: "food",
        }}
        filterReverseGeocodingByTypes={[
          "locality",
          "establishment",
          "administrative_area_level_3",
        ]}
        debounce={200}
        renderLeftButton={() => {
          return (
            <TouchableOpacity style={{}} onPress={openDrawer}>
              <CustomIcon name="menu" />
              <Notification />
            </TouchableOpacity>
          );
        }}
        renderRightButton={() => {
          return (
            <View style={{ flexDirection: "row" }}>
              {searchText ? (
                <TouchableOpacity
                  onPress={onClearText}
                  style={{ paddingRight: 10, paddingTop: 8 }}
                >
                  <CustomIcon name="close" />
                </TouchableOpacity>
              ) : null}
              <CustomIcon name="microphone" />
            </View>
          );
        }}
      />
    </SearchBarContainer>
  );
};

export default SearchBar;
