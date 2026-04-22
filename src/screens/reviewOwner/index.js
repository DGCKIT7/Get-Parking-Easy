import React, { Component } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  KeyboardAvoidingView,
  ScrollView,
  ImageBackground,
} from "react-native";
import { bindActionCreators } from "redux";
import { connect } from "react-redux";
import { Rating, AirbnbRating } from "react-native-ratings";
import Toast, { DURATION } from "react-native-easy-toast";
import { Label, CustomIcon, Button, Loading } from "../../components";
import theme from "../../theme";
import { reviewOwnerAction } from "./action";
import {
  Container,
  Header,
  BackButtonContainer,
  ScreenNameContainer,
  ContainContainer,
  ReviewSection,
  HeaderContent,
} from "./style";

class ReviewOwner extends Component {
  state = {
    rating: 0,
    review: "",
  };

  ratingCompleted = (rating) => {
    this.setState({ rating });
  };

  reviewChangeHandler = (text) => {
    this.setState({ review: text });
  };

  onSubmit = () => {
    const { review, rating } = this.state;
    const data = {
      parkingId: this.props.navigation.getParam("parkingId"),
      rating,
      review,
    };
    if (data.rating === 0) {
      this.toast.show("Please enter your rating.");
    } else {
      this.props.reviewOwnerAction(data);
      this.setState({ review: "" });
    }
  };

  static navigationOptions = {
    header: null,
  };

  render() {
    const { rating, review } = this.state;
    const { loading, error } = this.props;
    if (error !== "") {
      this.toast.show(error.toString(), 5000);
    }
    return (
      <Container>
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
        >
          <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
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
                      text="Review Owner"
                      fontSize={theme.fontSize.normal}
                      color={theme.colors.white}
                      fontFamily={theme.fontFamily.regular}
                    />
                  </ScreenNameContainer>
                </HeaderContent>
              </ImageBackground>
            </Header>
            <ContainContainer>
              <View
                style={{
                  flex: 0.3,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Label
                  text="Please rate your parking experience"
                  fontSize={theme.fontSize.normal}
                  color={theme.colors.textBlueColor}
                  fontFamily={theme.fontFamily.regular}
                  style={{ paddingBottom: 15 }}
                />

                <AirbnbRating
                  defaultRating={rating}
                  reviews={[
                    "Rating: 1/5",
                    "Rating: 2/5",
                    "Rating: 3/5",
                    "Rating: 4/5",
                    "Rating: 5/5",
                  ]}
                  showRating={false}
                  onFinishRating={this.ratingCompleted}
                />
              </View>
              <View
                style={{
                  flex: 0.7,
                  alignItems: "center",
                  justifyContent: "flex-start",
                }}
              >
                <ReviewSection
                  multiline={true}
                  numberOfLines={5}
                  textAlignVertical="top"
                  placeholder="Write your review"
                  onChangeText={this.reviewChangeHandler}
                  value={review}
                />
                <Button
                  text="Submit"
                  background={theme.colors.buttonBlueColor}
                  color={theme.colors.white}
                  clicked={this.onSubmit}
                />
                <TouchableOpacity style={{ marginTop: 20 }}>
                  <Label
                    text="Skip"
                    color={theme.colors.textBlueColor}
                    style={{ textAlign: "center" }}
                    fontSize={theme.fontSize.normalSmall}
                    fontFamily={theme.fontFamily.regular}
                    onPress={() => this.props.navigation.navigate("Map")}
                  />
                </TouchableOpacity>
              </View>
            </ContainContainer>
          </KeyboardAvoidingView>
          <Loading loading={loading} />
        </ScrollView>
      </Container>
    );
  }
}

const mapDispatchToProps = (dispatch) => {
  return bindActionCreators({ reviewOwnerAction }, dispatch);
};

const mapStateToProps = (state) => {
  return {
    loading: state.ownerReviewReducer.loading,
    error: state.ownerReviewReducer.error,
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(ReviewOwner);
