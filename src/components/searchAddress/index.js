import React from "react";
import { View } from "react-native";
import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete";
import { Constants } from "../../lib/constants";
import theme from "../../theme";
import { StyledInputBox, StyledMainContainer } from "./style";
import { CustomIcon, Label } from "../";

const SearchAddress = ({
  listViewDisplayed,
  onAutoCompletePress,
  value,
  error,
}) => {
  return (
    <>
      <StyledMainContainer>
        <StyledInputBox>
          <GooglePlacesAutocomplete
            ref={(ref) => null}
            placeholder="Address"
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
                padding: 0,
                alignItems: "center",
                backgroundColor: "#fff",
                borderTopWidth: 0,
                borderBottomWidth: 0,
                flex: 0.9,
                height: 58,
                // borderTopColor: "red",
                borderWidth: 1,
                borderTopWidth: 1,
                borderBottomWidth: 1,
                borderColor: error
                  ? "#ED1C24"
                  : value
                  ? theme.colors.skyBlue
                  : theme.colors.ownerInputBorderColor,
                borderBottomColor: error
                  ? "#ED1C24"
                  : value
                  ? theme.colors.skyBlue
                  : theme.colors.ownerInputBorderColor,
                borderTopColor: error
                  ? "#ED1C24"
                  : value
                  ? theme.colors.skyBlue
                  : theme.colors.ownerInputBorderColor,
                // marginBottom: 15,
                paddingLeft: 0,
              },
              description: {
                fontFamily: theme.fontFamily.black,
              },
              predefinedPlacesDescription: {
                color: "black",
              },
              // container: {
              //   position: 'absolute',
              //   zIndex: 9999,
              //   width: '100%',
              // },
              textInput: {
                margin: 0,
                marginBottom: 5,
                // borderColor: "red",
                // borderWidth: 1,
                paddingLeft: 0,
                marginLeft: 10,
                paddingHorizontal: 10,
                paddingLeft: 5,
                // paddingRight: 10,
              },
              listView: {
                // marginLeft: 10,
                // marginRight: 10,
                // marginBottom: 15,
                backgroundColor: "#fff",
                maxHeight: 200,
                // top: -2,
                elevation: 5,
                // borderBottomLeftRadius: 10,
                // borderBottomRightRadius: 10,
              },
            }}
            nearbyPlacesAPI="GooglePlacesSearch"
            GoogleReverseGeocodingQuery={{}}
            GooglePlacesSearchQuery={{
              rankby: "distance",
              // types: "food",
            }}
            filterReverseGeocodingByTypes={[
              "locality",
              "establishment",
              "administrative_area_level_3",
            ]}
            debounce={200}
            renderRightButton={() => {
              return (
                <View
                  style={{
                    flex: 0.11,
                    // alignItems: "flex-end",
                  }}
                >
                  {error ? (
                    <CustomIcon name="danger" color="#ED1C24" />
                  ) : value ? (
                    <CustomIcon name="right-mark" color="#299DE3" />
                  ) : null}
                </View>
              );
            }}
          />
          {/* <View
          style={{
            flex: 0.1,
            alignItems: "flex-end",
          }}
        >
          {error ? (
            <CustomIcon name="danger" color="#ED1C24" />
          ) : value ? (
            <CustomIcon name="right-mark" color="#299DE3" />
          ) : null}
        </View> */}
          {error && (
            <Label
              text={error}
              color={theme.colors.errorRedColor}
              fontSize={theme.fontSize.verySmall}
              fontFamily={theme.fontFamily.regular}
              style={{ marginTop: -1 }}
            />
          )}
        </StyledInputBox>
      </StyledMainContainer>
    </>
  );
};

export default SearchAddress;
