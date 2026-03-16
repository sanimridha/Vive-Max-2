import React from 'react'
import { Text, TouchableOpacity } from 'react-native'
import DeviceInfo from 'react-native-device-info'
import BackButton from '../components/BackButton'
import { CloseModalIcon, WarningIcon } from '../assets/Svg'

export const NoneNavigationOptions = {
  headerShown: false,
}

const CommonNavigationOptions = (
  title,
  headerRight = null,
  backgroundColor = 'white',
  tintColor = '#12162D',
  hideBack = false,
) => ({
  title: title,
  headerTintColor: tintColor,
  headerStyle: {
    backgroundColor,
    marginTop: DeviceInfo.hasNotch() ? 15 : 0,
  },
  headerTitleStyle: {
    fontFamily: 'Quicksand-Bold',
    fontWeight: undefined,
    fontSize: 16,
    lineHeight: 27,
  },
  gesturesEnabled: false,
  headerBackImage: hideBack ? () => null : <BackButton />,
  headerRight,
  headerBackTitleVisible: false,
})

export const MatchesNavigationOptions = navigation => ({
  title: 'Matches',
  headerBackTitle: '',
  headerTintColor: '#12162D',
  headerStyle: {
    backgroundColor: 'white',
    marginTop: DeviceInfo.hasNotch() ? 15 : 0,
  },
  headerTitleStyle: {
    fontFamily: 'Quicksand-Bold',
    fontWeight: undefined,
    fontSize: 16,
    lineHeight: 27,
  },
  gesturesEnabled: false,
  headerLeft: () => (
    <TouchableOpacity onPress={() => navigation.navigate('Home')} style={{ padding: 10 }}>
      <CloseModalIcon />
    </TouchableOpacity>
  ),
  headerRight: () => (
    <TouchableOpacity
      style={{ padding: 10 }}
      onPress={() => navigation.navigate('MobMatchesInfo', { title: 'Jointly Matches' })}
    >
      <WarningIcon />
    </TouchableOpacity>
  ),
  headerTitleAlign: 'center',
})

export const FilterNavigationOptions = navigation => ({
  title: 'Filters',
  headerBackTitle: '',
  headerTintColor: '#12162D',
  headerStyle: {
    backgroundColor: 'white',
    marginTop: DeviceInfo.hasNotch() ? 15 : 0,
  },
  headerTitleStyle: {
    fontFamily: 'Quicksand-Bold',
    fontWeight: undefined,
    fontSize: 16,
    lineHeight: 27,
  },
  gesturesEnabled: false,
  leftButton: (
    <TouchableOpacity onPress={() => navigation.pop()}>
      <Text
        style={{
          fontFamily: 'MaisonNeue-Demi',
          fontSize: 13,
          lineHeight: 13,
          textAlign: 'center',
          color: '#832EA1',
          paddingHorizontal: 24,
        }}
      >
        Cancel
      </Text>
    </TouchableOpacity>
  ),
  rightButton: (
    <TouchableOpacity
      onPress={() => navigation.state && navigation.state.params && navigation.state.params.reset()}
    >
      <Text
        style={{
          fontFamily: 'MaisonNeue-Demi',
          fontSize: 13,
          lineHeight: 13,
          textAlign: 'center',
          color: '#832EA1',
          paddingHorizontal: 24,
        }}
      >
        Reset
      </Text>
    </TouchableOpacity>
  ),
})

export const SignInNavigationOptions = CommonNavigationOptions('Sign In')
export const SignUpNavigationOptions = CommonNavigationOptions('Sign up')
export const PrivacyNavigationOptions = CommonNavigationOptions('Privacy Policy')
export const TermsNavigationOptions = CommonNavigationOptions('Terms of Service')
export const ReportNavigationOptions = CommonNavigationOptions('Add an Experience', null, '#F3F5F9')
export const ReportInititalNavigationOptions = CommonNavigationOptions(
  'Add an Experience',
  null,
  '#F3F5F9',
  '#12162D',
  true,
)
export const FindProductNavigationOptions = CommonNavigationOptions('Find the best products')
export const LearnRatingsDetailNavigationOptions = CommonNavigationOptions('My Products')
export const CreateProfileNavigationOptions = CommonNavigationOptions('Complete your profile')
export const FavoriteProductNavigationOptions = CommonNavigationOptions('Favorite Products')
export const FavoriteBrandNavigationOptions = CommonNavigationOptions('Favorite Brands')
export const FavoriteStoreNavigationOptions = CommonNavigationOptions('Favorite Stores')
export const NewProductNavigationOptions = CommonNavigationOptions('Add Product to Jointly')
export const AllStoreNavigationOptions = CommonNavigationOptions('All Stores')
export const LearnQuestionNavigationOptions = CommonNavigationOptions(
  'What is the Learning Center?',
)
export const EditProfileNavigationOptions = CommonNavigationOptions('Edit Profile')
export const EditInfoNavigationOptions = CommonNavigationOptions('Edit Information')
export const ChangePasswordNavigationOptions = CommonNavigationOptions('Change password')
export const PreferencesNavigationOptions = CommonNavigationOptions('Preferences')
export const DeleteAccountNavigationOptions = CommonNavigationOptions('Delete Account')
export const WhyAreYouAskingNavigationOptions = CommonNavigationOptions('Why Are We Asking?')
export const MobMatchesInfoNavigationOptions = CommonNavigationOptions('Jointly Matches')
export const LearnNavigationOptions = CommonNavigationOptions('My Products')
export const LearnDiscoverNavigationOptions = CommonNavigationOptions('My Factors')
export const AddProductNavigationOptions = CommonNavigationOptions('Add Product to Jointly')
export const LocationListNavigationOptions = CommonNavigationOptions('Select Location')
export const ForgotPasswordNavigationOptions = CommonNavigationOptions('Forgot Password')
