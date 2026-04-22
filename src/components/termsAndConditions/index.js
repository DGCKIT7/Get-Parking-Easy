import React from "react";
import { ScrollView } from "react-native";
import theme from "../../theme";
import { Label } from "../index";
import HTML from "react-native-render-html";
import { MainContainer, MainHeading } from "./style";

export default TAndCondition = (props) => {
  let { content, showHeader } = props;
  return (
    <MainContainer>
      {showHeader ? (
        <MainHeading>
          <Label
            text="Terms and Conditions"
            color={theme.colors.textBlueColor}
            fontSize={theme.fontSize.medium}
          />
        </MainHeading>
      ) : null}
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{ marginBottom: 50 }}
      >
        {content ? (
          <HTML html={content} tagsStyles={{ p: { margin: 0, padding: 0 } }} />
        ) : (
          <Label
            text="No data found"
            color={theme.colors.black}
            fontSize={theme.fontSize.small}
            style={{ textAlign: "center" }}
          />
        )}
      </ScrollView>
    </MainContainer>
  );
};
