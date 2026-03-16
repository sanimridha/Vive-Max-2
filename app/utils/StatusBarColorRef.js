import { Platform } from 'react-native'

const whiteStatusBarColorRoutes = [
  'Search',
  'WhyAreYouAsking',
  'CommonInfoWebView',
  'Signup',
  'Privacy',
  'Terms',
  'Signin',
  'LearnRatingsDetail',
  'LearnDiscover',
  'EditProfile',
  'EditInfo',
  'FavoriteProduct',
  'FavoriteBrand',
  'Preferences',
  'ProductGoal',
  'ProductType',
  'Cannabinoids',
  'ProductResult',
  'SearchFilter',
  'LocationLists',
  'RatingDetail',
  'CreateProfileStepOne',
  'CreateProfileStepTwo',
  'CreateProfileStepUploadAvatar',
  'CommonInfoDetail',
  'LearnImpactDetailList',
  'Filter',
  'LocationList',
  'Learn',
  'LearnFilter',
  'ImpactDetailFilter',
  'RatingsDetailFilter',
  'FavoriteStore',
  'FavoriteProductFilter',
  'DeleteAccountDataLossWarning',
  'DeleteAccountReason',
  'ForgotPassword',
  'ChangePassword',
  'MonitorFilter',
  'AllStore',
  'ProductSearchFilter',
]

const purpleStatusBarColorRoutes = ['Monitor']

const defaultStatusBarColorRoutes = [
  'Home',
  'ReportStart',
  'ReportGoal',
  'ReportSearchProduct',
  'ReportBrand',
  'ReportHelpAchieveGoal',
  'ReportInitialSubmit',
  'ReportTimeSession',
  'ReportLastUseCanabis',
  'ReportExercise',
  'ReportSleepHours',
  'ReportHydrationLevel',
  'ReportRateHungry',
  'ReportSideEffect',
  'ReportSuccess',
  'ReportMoreExercise',
  'ReportDietQuality',
  'ReportConsume',
  'ReportSetting',
  'ReportWhom',
  'ReportMoreSuccess',
  'AskAge',
  'Location',
  'Notification',
  'WalkThrough',
  'Onboarding',
  'Settings',
  'ProductDetail',
  'BrandDetail',
  'CreateProfileSuccess',
  'LearnCardList',
  'LearnInfo',
  'ChangePasswordSuccess',
  'ProductNotFound',
  'StoreDetail',
  'AddProduct',
  'NewProduct',
  'NewProductSuccess',
]

const StatusBarColorRef = route => {
  if (!route || defaultStatusBarColorRoutes.includes(route))
    return Platform.OS === 'ios' ? 'transparent' : '#F3F5F9'
  if (whiteStatusBarColorRoutes.includes(route)) return 'white'
  if (purpleStatusBarColorRoutes.includes(route)) return '#7f2794'
  return Platform.OS === 'ios' ? 'transparent' : '#F3F5F9'
}

export default StatusBarColorRef
