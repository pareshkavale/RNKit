
import React, { useState } from 'react';

import {
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  DrawerContentScrollView,
  createDrawerNavigator,
} from '@react-navigation/drawer';

import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  Easing,
} from 'react-native-reanimated';

import {
  Divider,
  Icon,
  Surface,
  Text,
} from 'react-native-paper';

import { useAppTheme } from '@app/hooks';
import { CustomTheme } from '@app/types';

import CustomDrawerItem from '@app/components/CustomDrawerItem';

// Screens
import Home from '@app/screens/Home';

// Import your other screens here
// import PendingTransactions from '@app/screens/PendingTransactions';
// import PendingTimesheets from '@app/screens/PendingTimesheets';
// import CribCrawl from '@app/screens/CribCrawl';
// import OrderHistory from '@app/screens/OrderHistory';
// import Settings from '@app/screens/Settings';
// import MyDeviceInfo from '@app/screens/MyDeviceInfo';

const accounts = [
  {
    id: 1,
    userName: 'Paresh K',
    PC: '3588-O2 Kansas City',
    status: 'active',
  },
  {
    id: 2,
    userName: 'Abhay C',
    PC: '3287-PI Testing',
    status: 'inactive',
  },
];

// Drawer menu items
const menuItems = [
  {
    label: 'Home',
    icon: 'home-outline',
    route: 'Home',
  },
  {
    label: 'Pending Transactions',
    icon: 'clipboard-outline',
    route: 'PendingTransactions',
  },
  {
    label: 'Pending Timesheets',
    icon: 'calendar-outline',
    route: 'PendingTimesheets',
  },
  {
    label: 'Crib Crawl',
    icon: 'format-list-bulleted',
    route: 'CribCrawl',
  },
  {
    label: 'Order History',
    icon: 'history',
    route: 'OrderHistory',
  },
  {
    label: 'Settings',
    icon: 'tune-vertical',
    route: 'Settings',
  },
  {
    label: 'My Device Info',
    icon: 'cellphone',
    route: 'MyDeviceInfo',
  },
];

const DrawerContent = (props: any) => {
  const { state, navigation } = props;

  const theme = useAppTheme();
  const styles = useStyles(theme);

  const currentRoute = state.routeNames[state.index];

  const shareValue = useSharedValue(0);

  const [bodySectionHeight, setBodySectionHeight] = useState(0);

  // Account dropdown animation
  const bodyHeight = useAnimatedStyle(() => ({
    height: interpolate(
      shareValue.value,
      [0, 1],
      [0, bodySectionHeight],
    ),
  }));

  // Toggle account dropdown
  const toggleButton = () => {
    if (shareValue.value === 0) {
      shareValue.value = withTiming(1, {
        duration: 400,
        easing: Easing.bezier(0.4, 0.0, 0.2, 1),
      });
    } else {
      shareValue.value = withTiming(0, {
        duration: 400,
        easing: Easing.bezier(0.4, 0.0, 0.2, 1),
      });
    }
  };

  // Dropdown arrow animation
  const iconStyle = useAnimatedStyle(() => ({
    transform: [
      {
        rotate: `${interpolate(
          shareValue.value,
          [0, 1],
          [0, 180],
        )}deg`,
      },
    ],
  }));

  return (
    <Surface style={styles.mainContainer} mode="flat" elevation={0}>

      {/* Account Header */}
      <Surface style={styles.header} mode="flat" elevation={0}>

        <TouchableOpacity
          style={styles.profileCard}
          activeOpacity={0.7}
          onPress={toggleButton}
        >
          <View style={styles.profileInfo}>

            <View style={styles.leftIcon}>
              <Icon
                source="account-circle-outline"
                size={27}
                color="#64748B"
              />
            </View>

            <View>
              <Text style={styles.profileName}>
                Paresh K
              </Text>

              <Text style={styles.profileSubName}>
                3588-O2 Kansas City
              </Text>
            </View>

          </View>

          <Animated.View style={iconStyle}>
            <Icon
              source="chevron-down"
              size={25}
              color="#64748B"
            />
          </Animated.View>

        </TouchableOpacity>

        {/* Account Dropdown */}
        <Animated.View
          style={[styles.descStyle, bodyHeight]}
        >
          <View
            style={styles.bodyContainer}
            onLayout={event => {
              setBodySectionHeight(
                event.nativeEvent.layout.height,
              );
            }}
          >
            {accounts.map(item => (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.7}
                style={styles.accountItem}
              >
                <View style={styles.accountInfo}>
                  <View style={styles.accountAvatar}>
                    <Icon
                      source="account-outline"
                      size={22}
                      color="#64748B"
                    />
                  </View>

                  <View>
                    <Text style={styles.accountName}>
                      {item.userName}
                    </Text>

                    <Text style={styles.accountPC}>
                      {item.PC}
                    </Text>
                  </View>
                </View>

                {item.status === 'active' && (
                  <Icon
                    source="check"
                    size={21}
                    color="#0969DA"
                  />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

      </Surface>

      {/* Drawer Menu */}
      <DrawerContentScrollView
        {...props}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        nestedScrollEnabled
      >

        <View style={styles.menuContainer}>

          {menuItems.map(item => (
            <CustomDrawerItem
              key={item.route}
              label={item.label}
              icon={item.icon}
              isFocused={currentRoute === item.route}
              onPress={() => {
                if (currentRoute !== item.route) {
                  navigation.navigate(item.route);
                } else {
                  navigation.closeDrawer();
                }
              }}
            />
          ))}

        </View>

      </DrawerContentScrollView>

      {/* Footer */}
      <View style={styles.footerContainer}>
        <Divider style={styles.divider} />

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Version 1.0
          </Text>
        </View>
      </View>

    </Surface>
  );
};


// Drawer Navigator
const { Navigator, Screen } = createDrawerNavigator();

const DrawerNavigator = () => {
  return (
    <Navigator
      screenOptions={{
        headerShown: false,

        drawerStyle: {
          backgroundColor: '#FFFFFF',
          borderTopRightRadius: 10,
          borderBottomRightRadius: 10,
          width: 330,
        },

        sceneContainerStyle: {
          backgroundColor: '#FFFFFF',
        },

        swipeEdgeWidth: 50,
      }}

      drawerContent={props => (
        <DrawerContent {...props} />
      )}
    >

      <Screen
        name="Home"
        component={Home}
      />

      {/* Add your other screens here */}

      {/* 
      <Screen
        name="PendingTransactions"
        component={PendingTransactions}
      />

      <Screen
        name="PendingTimesheets"
        component={PendingTimesheets}
      />

      <Screen
        name="CribCrawl"
        component={CribCrawl}
      />

      <Screen
        name="OrderHistory"
        component={OrderHistory}
      />

      <Screen
        name="Settings"
        component={Settings}
      />

      <Screen
        name="MyDeviceInfo"
        component={MyDeviceInfo}
      />
      */}

    </Navigator>
  );
};

export default DrawerNavigator;


// Styles
const useStyles = (theme: CustomTheme) => {
  return StyleSheet.create({

    mainContainer: {
      flex: 1,
      backgroundColor: '#FFFFFF',
    },

    header: {
      paddingHorizontal: 12,
      paddingTop: 15,
      paddingBottom: 12,
      backgroundColor: '#FFFFFF',
    },

    profileCard: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },

    profileInfo: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },

    leftIcon: {
      width: 42,
      height: 42,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#EEF5FF',
      borderRadius: 8,
    },

    profileName: {
      fontSize: 15,
      fontWeight: '600',
      color: '#24364B',
    },

    profileSubName: {
      fontSize: 13,
      color: '#64748B',
      marginTop: 3,
    },

    descStyle: {
      overflow: 'hidden',
    },

    bodyContainer: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      width: '100%',
    },

    accountItem: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 8,
      paddingVertical: 10,
    },

    accountInfo: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
    },

    accountAvatar: {
      width: 36,
      height: 36,
      borderRadius: 20,
      backgroundColor: '#F1F5F9',
      alignItems: 'center',
      justifyContent: 'center',
    },

    accountName: {
      fontSize: 14,
      fontWeight: '600',
      color: '#24364B',
    },

    accountPC: {
      fontSize: 12,
      color: '#64748B',
      marginTop: 2,
    },

    scrollContent: {
      flexGrow: 1,
      paddingTop: 5,
      paddingBottom: 10,
      paddingHorizontal: 0,
    },

    menuContainer: {
      paddingHorizontal: 0,
    },

    footerContainer: {
      backgroundColor: '#FFFFFF',
    },

    divider: {
      backgroundColor: '#E2E8F0',
    },

    footer: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 12,
    },

    footerText: {
      fontSize: 12,
      color: '#64748B',
    },

  });
};
