import { StackActions, NavigationActions } from "react-navigation";

let _navigator;

function setTopLevelNavigator(navigatorRef) {
  _navigator = navigatorRef;
}

function navigate(routeName, params) {
  _navigator.dispatch(
    NavigationActions.navigate({
      routeName,
      params
    })
  );
}

function reset(routeName, params) {
  const resetAction = StackActions.reset({
    index: 0,
    key: null,
    actions: [NavigationActions.navigate({ routeName, params })]
  });
  _navigator.dispatch(resetAction);
}

function dispatch(routes) {
  _navigator.dispatch(routes);
}

export default {
  navigate,
  reset,
  dispatch,
  setTopLevelNavigator
};
