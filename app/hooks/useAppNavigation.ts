import {DrawerActions, useNavigation} from '@react-navigation/native';
import {Screen} from '@app/constants';

export const useAppNavigation = () => {
  const nav = useNavigation();

  /**
   * Routes to the Home screen and resets the navigation stack.
   */
  const navigateHome = () => {
    nav.pop(nav.getState().routes.length - 1);
    nav.navigate(Screen.Home);
  };

  /**
   * Go back to the previous route in history.
   */
  const goBack = () => {
    nav.goBack();
  };

  /**
   * Navigate forward
   * @param {string} screenName - From ScreenNames const
   * @param {any} params - Params object for the route
   */
  const navigate = (screenName: Screen, params?: any) => {
    if (params) {
      nav.navigate(screenName, params);
    } else {
      nav.navigate(screenName);
    }
  };

  /**
   * Navigate back to a screen that is already in the stack.
   * @param {string} screenName - From ScreenNames const
   * @param {any} params - Params object for the route
   */
  const navigateBackTo = (screenName: string, params?: any) => {
    if (params) {
      nav.popTo(screenName, params);
    } else {
      nav.popTo(screenName);
    }
  };

   const openDrawer = () => {
    nav.dispatch(DrawerActions.openDrawer());
  };

  // Close drawer
  const closeDrawer = () => {
    nav.dispatch(DrawerActions.closeDrawer());
  };

  // Toggle drawer
  const toggleDrawer = () => {
    nav.dispatch(DrawerActions.toggleDrawer());
  };

  return {
    navigation: {
      navigateHome,
      goBack,
      navigate,
      navigateBackTo,
      openDrawer,
      closeDrawer,
      toggleDrawer,
    },
  };
};
