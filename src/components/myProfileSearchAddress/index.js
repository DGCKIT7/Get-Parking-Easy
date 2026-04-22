import React, { useEffect, useRef } from "react";
import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete";
import { Constants } from "../../lib/constants";
import theme from "../../theme";
import {
  StyledInputBox,
  StyledMainContainer,
  StyledLabelContainer,
} from "./style";
import { Label } from "../";

const MyProfileSearchAddress = ({
  listViewDisplayed,
  onAutoCompletePress,
  value,
  required,
}) => {
  const ref = useRef();

  useEffect(() => {
    ref.current?.setAddressText(value);
  }, [value]);

  return (
    <>
      <StyledMainContainer>
        <StyledLabelContainer>
          <Label
            color="#141414"
            text="Address"
            fontSize={theme.fontSize.normalSmall}
            top="0"
          />
          {required && (
            <Label
              color="#49b3f3"
              text="*"
              fontSize={theme.fontSize.normal}
              top="0"
            />
          )}
        </StyledLabelContainer>
        <StyledInputBox>
          <GooglePlacesAutocomplete
            ref={ref}
            placeholder=""
            minLength={2}
            returnKeyType={"search"}
            listViewDisplayed={listViewDisplayed}
            fetchDetails={true}
            renderDescription={(row) => row.description}
            onPress={onAutoCompletePress}
            value={value}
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
                height: 50,
                borderWidth: 1,
                borderTopWidth: 1,
                borderBottomWidth: 1,
                borderColor: "#d7d7d7",
                borderBottomColor: "#d7d7d7",
                borderTopColor: "#d7d7d7",
                paddingLeft: 0,
              },
              description: {
                fontFamily: theme.fontFamily.black,
              },
              predefinedPlacesDescription: {
                color: "black",
              },
              textInput: {
                margin: 0,
                marginBottom: 5,
                paddingLeft: 0,
              },
              listView: {
                backgroundColor: "#fff",
                maxHeight: 200,
                elevation: 5,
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
            value={value}
          />
        </StyledInputBox>
      </StyledMainContainer>
    </>
  );
};

export default MyProfileSearchAddress;
