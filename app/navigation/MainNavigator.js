import React, { useContext, useEffect } from 'react'
import { Platform } from 'react-native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import {
  NoneNavigationOptions,
  ForgotPasswordNavigationOptions,
  ChangePasswordNavigationOptions,
  EditProfileNavigationOptions,
  PrivacyNavigationOptions,
  TermsNavigationOptions,
  EditInfoNavigationOptions,
  ReportNavigationOptions,
  LearnDiscoverNavigationOptions,
  LearnRatingsDetailNavigationOptions,
  WhyAreYouAskingNavigationOptions,
  FilterNavigationOptions,
  FindProductNavigationOptions,
  CreateProfileNavigationOptions,
  FavoriteStoreNavigationOptions,
  FavoriteProductNavigationOptions,
  FavoriteBrandNavigationOptions,
  PreferencesNavigationOptions,
  LocationListNavigationOptions,
  LearnNavigationOptions,
  ReportInititalNavigationOptions,
  AllStoreNavigationOptions,
  DeleteAccountNavigationOptions,
  MatchesNavigationOptions,
  MobMatchesInfoNavigationOptions,
} from './NavigationOptions'
import {
  LearnImpactDetailListNavigationOption,
  RatingDetailScreenNavigationOption,
} from './navigationOptions'

import HomeScreen from 'app/screens/HomeScreen'
import SearchScreen from 'app/screens/SearchScreen'
import SettingsScreen from 'app/screens/SettingsScreen'

// Search
import SearchFilterScreen from 'app/screens/search/SearchFilterScreen'

// Report
import ReportStartScreen from 'app/screens/report/ReportStartScreen'
import ReportGoalScreen from 'app/screens/report/ReportGoalScreen'
import ReportSearchProductScreen from 'app/screens/report/ReportSearchProductScreen'
import ReportBrandScreen from 'app/screens/report/ReportBrandScreen'
import ReportDeviceScreen from 'app/screens/report/ReportDeviceScreen'
import ReportHelpAchieveGoalScreen from 'app/screens/report/ReportHelpAchieveGoalScreen'
import ReportInitialSubmitScreen from 'app/screens/report/ReportInitialSubmitScreen'
import ReportTimeSessionScreen from 'app/screens/report/ReportTimeSessionScreen'
import ReportLastUseCanabisScreen from 'app/screens/report/ReportLastUseCanabisScreen'
import ReportExerciseScreen from 'app/screens/report/ReportExerciseScreen'
import ReportSleepHoursScreen from 'app/screens/report/ReportSleepHoursScreen'
import ReportHydrationLevelScreen from 'app/screens/report/ReportHydrationLevelScreen'
import ReportRateHungryScreen from 'app/screens/report/ReportRateHungryScreen'
import ReportSideEffectScreen from 'app/screens/report/ReportSideEffectScreen'
import ReportSuccessScreen from 'app/screens/report/ReportSuccessScreen'
import NewProductScreen from 'app/screens/report/NewProductScreen'
import NewProductSuccessScreen from 'app/screens/report/NewProductSuccessScreen'
import WhyAreYouAskingScreen from 'app/screens/report/WhyAreYouAskingScreen'
import CommonInfoDetailScreen from 'app/screens/report/CommonInfoDetailScreen'

// Report More
import ReportMoreExerciseScreen from 'app/screens/report/more/ReportMoreExerciseScreen'
import ReportDietQualityScreen from 'app/screens/report/more/ReportDietQualityScreen'
import ReportConsumeScreen from 'app/screens/report/more/ReportConsumeScreen'
import ReportSettingScreen from 'app/screens/report/more/ReportSettingScreen'
import ReportWhomScreen from 'app/screens/report/more/ReportWhomScreen'
import ReportMoreSuccessScreen from 'app/screens/report/more/ReportMoreSuccessScreen'

// Find product
import ProductGoalScreen from 'app/screens/product/ProductGoalScreen'
import ProductTypeScreen from 'app/screens/product/ProductTypeScreen'
import CannabinoidsScreen from 'app/screens/product/CannabinoidsScreen'
import ProductResultScreen from 'app/screens/product/ProductResultScreen'
import ProductSearchFilterScreen from 'app/screens/product/ProductSearchFilterScreen'
import AddProductScreen from 'app/screens/product/AddProductScreen'

// Product detail
import ProductDetailScreen from 'app/screens/detail/ProductDetailScreen'
import RatingDetailScreen from 'app/screens/detail/RatingDetailScreen'
import BrandDetailScreen from 'app/screens/detail/BrandDetailScreen'
import StoreDetailScreen from 'app/screens/detail/StoreDetailScreen'
import FilterScreen from 'app/screens/detail/FilterScreen'
import AllStoreScreen from 'app/screens/detail/AllStoreScreen'

// Learing Center
import LearnRatingsDetailScreen from 'app/screens/learn/LearnRatingsDetailScreen'
import LearnImpactDetailListScreen from 'app/screens/learn/LearnImpactDetailListScreen'
import LearnFilterScreen from 'app/screens/learn/LearnFilterScreen'
import ImpactDetailFilterScreen from 'app/screens/learn/ImpactDetailFilterScreen'
import RatingsDetailFilterScreen from 'app/screens/learn/RatingsDetailFilterScreen'
import LearnInfoScreen from 'app/screens/learn/LearnInfoScreen'
import LearnCardListScreen from 'app/screens/learn/LearnCardListScreen'
import LearnScreen from 'app/screens/learn/LearnScreen'
import LearnDiscoverScreen from 'app/screens/learn/LearnDiscoverScreen'

// Create profile
import CreateProfileStepOneScreen from 'app/screens/profile/CreateProfileStepOneScreen'
import CreateProfileStepTwoScreen from 'app/screens/profile/CreateProfileStepTwoScreen'
import CreateProfileSuccessScreen from 'app/screens/profile/CreateProfileSuccessScreen'
// eslint-disable-next-line max-len
import CreateProfileStepUploadAvatarScreen from 'app/screens/profile/CreateProfileStepUploadAvatarScreen'

// Favorite
import FavoriteProductScreen from 'app/screens/favorite/FavoriteProductScreen'
import FavoriteBrandScreen from 'app/screens/favorite/FavoriteBrandScreen'
import FavoriteStoreScreen from 'app/screens/favorite/FavoriteStoreScreen'
import FavoriteProductFilterScreen from 'app/screens/favorite/FavoriteProductFilterScreen'

// Settings
import EditProfileScreen from 'app/screens/settings/EditProfileScreen'
import PreferencesScreen from 'app/screens/settings/PreferencesScreen'
import ForgotPasswordScreen from 'app/screens/onboarding/ForgotPasswordScreen'
import PrivacyScreen from 'app/screens/onboarding/PrivacyScreen'
import TermsScreen from 'app/screens/onboarding/TermsScreen'
import EditInfoScreen from 'app/screens/settings/EditInfoScreen'
import ChangePasswordScreen from 'app/screens/settings/ChangePasswordScreen'
import ChangePasswordSuccessScreen from 'app/screens/settings/ChangePasswordSuccessScreen'

// Common
import CommonInfoWebViewScreen from 'app/components/CommonInfoWebViewScreen'
import LocationListScreen from 'app/screens/common/LocationList'

// Monitor
import MonitorScreen from 'app/screens/monitor/MonitorScreen'
import MonitorFilterScreen from 'app/screens/monitor/MonitorFilterScreen'
import ProductNotFound from '../screens/search/ProductNotFound'
import { getCurrentLocation } from '../utils/Storage'
import { Context } from '../contexts/Context'
import DeleteAccountDataLossWarning from '../screens/settings/DeleteAccountDataLossWarning'
import DeleteAccountReason from '../screens/settings/DeleteAccountReason'
import WalkThroughScreen from '../screens/onboarding/WalkThroughScreen'
import BottomTabNavigator from './BottomTabNavigator'
import StatusBarColorRef from '../utils/StatusBarColorRef'
import MobMatchesInfoScreen from '../screens/product/MobMatchesInfoScreen'

const Stack = createNativeStackNavigator()

const config = Platform.select({
  web: { headerMode: 'screen' },
  default: {},
})

const HomeStack = ({ navigation }) => {
  const {
    dispatch,
    util: { backgroundColor },
  } = useContext(Context)

  useEffect(() => {
    getLocationFromLocal()
  }, [])

  const getLocationFromLocal = async () => {
    await getCurrentLocation().then(response => {
      dispatch({
        type: 'SET_CURRENT_LOCATION',
        payload: {
          ...response,
          coordinates: response.coordinates,
          location_state: response.location_state,
        },
      })
    })
  }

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

  return (
    <Stack.Navigator screenOptions={[config, { headerShown: false }]}>
      {/* <Stack.Screen name="Home" component={HomeScreen} options={NoneNavigationOptions} /> */}
      <Stack.Screen name={'Tab'} component={BottomTabNavigator} options={NoneNavigationOptions} />
      {/* Report */}
      <Stack.Screen
        name="ReportStart"
        component={ReportStartScreen}
        options={ReportNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="ReportGoal"
        component={ReportGoalScreen}
        options={ReportNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="ReportSearchProduct"
        component={ReportSearchProductScreen}
        options={NoneNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="ReportBrand"
        component={ReportBrandScreen}
        options={ReportNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="ReportDevice"
        component={ReportDeviceScreen}
        options={ReportNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="ReportHelpAchieveGoal"
        component={ReportHelpAchieveGoalScreen}
        options={ReportNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="ReportInitialSubmit"
        component={ReportInitialSubmitScreen}
        options={NoneNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="ReportTimeSession"
        component={ReportTimeSessionScreen}
        options={ReportNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="ReportLastUseCanabis"
        component={ReportLastUseCanabisScreen}
        options={ReportNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="ReportExercise"
        component={ReportExerciseScreen}
        options={ReportNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="ReportSleepHours"
        component={ReportSleepHoursScreen}
        options={ReportNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="ReportHydrationLevel"
        component={ReportHydrationLevelScreen}
        options={ReportNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="ReportRateHungry"
        component={ReportRateHungryScreen}
        options={ReportNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="ReportSideEffect"
        component={ReportSideEffectScreen}
        options={ReportNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="ReportSuccess"
        component={ReportSuccessScreen}
        options={NoneNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen name="NewProduct" component={NewProductScreen} listeners={focusListener} />
      <Stack.Screen
        name="NewProductSuccess"
        component={NewProductSuccessScreen}
        options={NoneNavigationOptions}
        listeners={focusListener}
      />
      {/* Report More */}
      <Stack.Screen
        name="ReportMoreExercise"
        component={ReportMoreExerciseScreen}
        options={ReportNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="ReportDietQuality"
        component={ReportDietQualityScreen}
        options={ReportNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="ReportConsume"
        component={ReportConsumeScreen}
        options={ReportNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="ReportSetting"
        component={ReportSettingScreen}
        options={ReportNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="ReportWhom"
        component={ReportWhomScreen}
        options={ReportNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="ReportMoreSuccess"
        component={ReportMoreSuccessScreen}
        options={NoneNavigationOptions}
        listeners={focusListener}
      />
      {/* Find product */}

      {/*PRODUCT_FINDER_FLOW______START */}

      <Stack.Screen
        name="ProductGoal"
        component={ProductGoalScreen}
        options={FindProductNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="ProductType"
        component={ProductTypeScreen}
        options={FindProductNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="ProductResult"
        component={ProductResultScreen}
        options={MatchesNavigationOptions(navigation)}
        listeners={focusListener}
      />
      <Stack.Screen
        name="Cannabinoids"
        component={CannabinoidsScreen}
        options={FindProductNavigationOptions}
        listeners={focusListener}
      />
      {/* PRODUCT_FINDER_FLOW__________END */}

      <Stack.Screen
        name="ProductSearchFilter"
        component={ProductSearchFilterScreen}
        options={FilterNavigationOptions(navigation)}
        listeners={focusListener}
      />
      <Stack.Screen name="AddProduct" component={AddProductScreen} listeners={focusListener} />
      {/* Product Detail */}
      <Stack.Screen
        name="ProductDetail"
        component={ProductDetailScreen}
        options={NoneNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="RatingDetail"
        component={RatingDetailScreen}
        options={RatingDetailScreenNavigationOption}
        listeners={focusListener}
      />
      <Stack.Screen
        name="BrandDetail"
        component={BrandDetailScreen}
        options={NoneNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="StoreDetail"
        component={StoreDetailScreen}
        options={NoneNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="AllStore"
        component={AllStoreScreen}
        options={AllStoreNavigationOptions}
        listeners={focusListener}
      />
      {/* Create profile */}
      <Stack.Screen
        name="CreateProfileStepOne"
        component={CreateProfileStepOneScreen}
        options={CreateProfileNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="CreateProfileStepTwo"
        component={CreateProfileStepTwoScreen}
        options={CreateProfileNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="CreateProfileStepUploadAvatar"
        component={CreateProfileStepUploadAvatarScreen}
        options={CreateProfileNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="CreateProfileSuccess"
        component={CreateProfileSuccessScreen}
        options={NoneNavigationOptions}
        listeners={focusListener}
      />
      {/* Common */}
      <Stack.Screen
        name="WhyAreYouAsking"
        component={WhyAreYouAskingScreen}
        options={WhyAreYouAskingNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="MobMatchesInfo"
        component={MobMatchesInfoScreen}
        options={MobMatchesInfoNavigationOptions}
      />
      <Stack.Screen
        name="CommonInfoDetail"
        component={CommonInfoDetailScreen}
        listeners={focusListener}
      />
      <Stack.Screen
        name="CommonInfoWebView"
        component={CommonInfoWebViewScreen}
        options={NoneNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="Filter"
        component={FilterScreen}
        options={FilterNavigationOptions(navigation)}
        listeners={focusListener}
      />
      <Stack.Screen
        name="LocationList"
        component={LocationListScreen}
        options={LocationListNavigationOptions}
        listeners={focusListener}
      />
      {/* Learn */}
      <Stack.Screen
        name="LearnCardList"
        component={LearnCardListScreen}
        options={NoneNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="Learn"
        component={LearnScreen}
        options={LearnNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="LearnRatingsDetail"
        component={LearnRatingsDetailScreen}
        options={LearnRatingsDetailNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="LearnImpactDetailList"
        component={LearnImpactDetailListScreen}
        options={LearnImpactDetailListNavigationOption}
        listeners={focusListener}
      />
      <Stack.Screen
        name="LearnFilter"
        component={LearnFilterScreen}
        options={FilterNavigationOptions(navigation)}
        listeners={focusListener}
      />
      <Stack.Screen
        name="ImpactDetailFilter"
        component={ImpactDetailFilterScreen}
        options={FilterNavigationOptions(navigation)}
        listeners={focusListener}
      />
      <Stack.Screen
        name="RatingsDetailFilter"
        component={RatingsDetailFilterScreen}
        options={FilterNavigationOptions(navigation)}
        listeners={focusListener}
      />
      <Stack.Screen name="LearnInfo" component={LearnInfoScreen} listeners={focusListener} />
      <Stack.Screen
        name="LearnDiscover"
        component={LearnDiscoverScreen}
        options={LearnDiscoverNavigationOptions}
        listeners={focusListener}
      />
      {/* Setting */}
      <Stack.Screen
        name="Settings"
        component={SettingsScreen}
        options={NoneNavigationOptions}
        listeners={focusListener}
      />
      {/* Favorite */}
      <Stack.Screen
        name="FavoriteProduct"
        component={FavoriteProductScreen}
        options={FavoriteProductNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="FavoriteBrand"
        component={FavoriteBrandScreen}
        options={FavoriteBrandNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="FavoriteStore"
        component={FavoriteStoreScreen}
        options={FavoriteStoreNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="FavoriteProductFilter"
        component={FavoriteProductFilterScreen}
        options={FilterNavigationOptions(navigation)}
        listeners={focusListener}
      />
      {/* Privacy */}
      <Stack.Screen
        name="Privacy"
        component={PrivacyScreen}
        options={PrivacyNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="Terms"
        component={TermsScreen}
        options={TermsNavigationOptions}
        listeners={focusListener}
      />
      {/* Setting */}
      <Stack.Screen
        name="EditProfile"
        component={EditProfileScreen}
        options={EditProfileNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="Preferences"
        component={PreferencesScreen}
        options={PreferencesNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="DeleteAccountDataLossWarning"
        component={DeleteAccountDataLossWarning}
        options={DeleteAccountNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="DeleteAccountReason"
        component={DeleteAccountReason}
        options={DeleteAccountNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="ForgotPassword"
        component={ForgotPasswordScreen}
        options={ForgotPasswordNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="EditInfo"
        component={EditInfoScreen}
        options={EditInfoNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="ChangePassword"
        component={ChangePasswordScreen}
        options={ChangePasswordNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="ChangePasswordSuccess"
        component={ChangePasswordSuccessScreen}
        options={NoneNavigationOptions}
        listeners={focusListener}
      />
      {/* Search */}
      {/* <Stack.Screen name="Search" component={SearchScreen} options={NoneNavigationOptions}listeners={focusListener} /> */}
      <Stack.Screen
        name="SearchFilter"
        component={SearchFilterScreen}
        options={FilterNavigationOptions(navigation)}
        listeners={focusListener}
      />
      {/* Monitor */}
      <Stack.Screen
        name="Monitor"
        component={MonitorScreen}
        options={NoneNavigationOptions}
        listeners={focusListener}
      />
      <Stack.Screen
        name="MonitorFilter"
        component={MonitorFilterScreen}
        options={FilterNavigationOptions(navigation)}
        listeners={focusListener}
      />
      <Stack.Screen
        name="ProductNotFound"
        component={ProductNotFound}
        options={NoneNavigationOptions}
        listeners={focusListener}
      />
    </Stack.Navigator>
  )
}

export default HomeStack
