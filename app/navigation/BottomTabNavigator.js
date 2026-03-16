import { StyleSheet, Text, Touchable, TouchableOpacity, View } from 'react-native'
import React, { useContext } from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { NavigationContainer, useNavigation } from '@react-navigation/native'
import { AddReportIcon, HomeIconActive, SearchIcon2 } from '../assets/Svg'
import HomeScreen from '../screens/HomeScreen'
import {
  FindProductNavigationOptions,
  NoneNavigationOptions,
  ReportNavigationOptions,
} from './NavigationOptions'
import ReportStartScreen from '../screens/report/ReportStartScreen'
import SearchScreen from '../screens/SearchScreen'
import DeviceInfo from 'react-native-device-info'
import { isAndroid } from '../constants/Layout'
import { Context } from '../contexts/Context'
import { MixpanelInstance } from '../../Analytics'
import ProductGoalScreen from '../screens/product/ProductGoalScreen'
import ProductTypeScreen from '../screens/product/ProductTypeScreen'
import CannabinoidsScreen from '../screens/product/CannabinoidsScreen'
import ProductResultScreen from '../screens/product/ProductResultScreen'
import StatusBarColorRef from '../utils/StatusBarColorRef'

const Tab = createBottomTabNavigator()
const Stack = createNativeStackNavigator()

// const searchFlow = () => {
//   return (
//     <Stack.Navigator>
//       <Stack.Screen name="Search" component={SearchScreen} options={NoneNavigationOptions} />
//       <Stack.Screen
//         name="ProductGoal"
//         component={ProductGoalScreen}
//         options={FindProductNavigationOptions}
//       />
//       <Stack.Screen
//         name="ProductType"
//         component={ProductTypeScreen}
//         options={FindProductNavigationOptions}
//       />
//       <Stack.Screen
//         name="Cannabinoids"
//         component={CannabinoidsScreen}
//         options={FindProductNavigationOptions}
//       />
//     </Stack.Navigator>
//   )
// }

const BottomTabNavigator = () => {
  const navigation = useNavigation()
  const {
    dispatch,
    util: { backgroundColor },
  } = useContext(Context)
  const mixpanel = MixpanelInstance

  const focusListener = event => ({
    focus: () => {
      const color = StatusBarColorRef(event?.route?.name)
      if (color !== backgroundColor) {
        dispatch({
          type: 'SET_BACKGROUND_COLOR',
          payload: color,
        })
      }
    },
  })

  const submitButtonOnclick = () => {
    dispatch({
      type: 'SET_DATA',
      payload: {
        fromScreen: 'home',
      },
    })
    mixpanel.track('SubmitReport')
    navigation.navigate('ReportStart', { source: 'home' })
  }

  const onKeywordSearch = () => {
    dispatch({
      type: 'SET_DATA',
      payload: {
        fromScreen: 'search',
      },
    })
    mixpanel.track('HomeSearch')
    navigation.navigate('Search')
  }

  return (
    <Tab.Navigator
      initialRouteName={'Home'}
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          height: DeviceInfo.hasNotch() ? 86 : 62,
          paddingHorizontal: 50,
          display: route.name == 'ReportStart' ? 'none' : 'flex',
        },
        tabBarHideOnKeyboard: true,
      })}
      tabBarOptions={styles.tabBarOptions}
    >
      <Tab.Screen
        name={'Home'}
        component={HomeScreen}
        options={{
          headerShown: false,
          tabBarIcon: ({ focused, color, size }) => (
            <TouchableOpacity
              style={{ alignItems: 'center' }}
              onPress={() => navigation.navigate('Home')}
            >
              <HomeIconActive tintColor={focused ? null : '#6D707F'} />
              <Text style={[styles.HomeIconText, { color: focused ? '#822D9D' : '#6D707F' }]}>
                Home
              </Text>
            </TouchableOpacity>
          ),
        }}
        listeners={focusListener}
      />
      <Tab.Screen
        name={'ReportStart'}
        component={ReportStartScreen}
        options={{
          ReportNavigationOptions,
          tabBarIcon: ({ focused, color, size }) => (
            <TouchableOpacity style={styles.adExWrapper} onPress={submitButtonOnclick}>
              <View style={styles.submitButton}>
                <AddReportIcon />
              </View>
              <Text
                style={[
                  styles.HomeIconText,
                  {
                    color: focused ? '#822D9D' : '#6D707F',
                    marginTop: 42,
                    position: 'absolute',
                    alignSelf: 'center',
                  },
                ]}
                numberOfLines={1}
                adjustsFontSizeToFit
              >
                Add Experience
              </Text>
            </TouchableOpacity>
          ),
        }}
        listeners={focusListener}
      />
      <Tab.Screen
        name={'Search'}
        component={SearchScreen}
        // component={searchFlow}
        options={{
          tabBarIcon: ({ focused, color, size }) => (
            <TouchableOpacity style={{ alignItems: 'center' }} onPress={onKeywordSearch}>
              <SearchIcon2 tintColor={focused ? '#822D9D' : null} />
              <Text style={[styles.HomeIconText, { color: focused ? '#822D9D' : '#6D707F' }]}>
                Discover
              </Text>
            </TouchableOpacity>
          ),
        }}
        listeners={focusListener}
      />
    </Tab.Navigator>
  )
}

export default BottomTabNavigator

const styles = StyleSheet.create({
  submitButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#822D9D',
    // marginBottom: isAndroid ? 24 : undefined,
    // position: 'absolute',
    top: -38,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  tabBarOptions: {
    showLabel: false,
    activeTintColor: '#822D9D',
    inactiveTintColor: '#6D707F',
  },
  HomeIconText: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 11,
    marginTop: 10,
  },
  adExWrapper: {
    flex: 1,
    paddingHorizontal: 8,
  },
})
