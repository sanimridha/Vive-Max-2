import React, { useEffect, useContext } from 'react'
import { View, StyleSheet, SectionList, Text, TouchableOpacity, Share } from 'react-native'
import Button from 'app/components/Button'
import { removeToken, removeUser, removeDefaultFilterShown } from 'app/utils/Storage'
import { Arrow, Logout } from 'app/assets/Svg'
import { Context } from 'app/contexts/Context'
import { Auth } from 'aws-amplify'
import UserHeader from 'app/screens/common/UserHeader'
import { sendEmail } from 'app/utils/SendEmail'
import { appstoreLink, googleStoreLink } from 'app/constants/Data'
import { MixpanelInstance } from '../../Analytics'
import { initialFilterState } from 'app/reducers/rootReducer'
import SafeAreaView from 'react-native-safe-area-view'
import { isAndroid } from 'app/constants/Layout'
import { getUser, saveUser, setTimeStampOfLastGetProfile } from 'app/utils/Storage'
import { getUserProfileApi } from '../services/UserApi'
import { isBanned } from 'app/utils/Validation'

const KeysData = [
  {
    title: 'Favorites',
    data: ['Products', 'Brands'],
  },
  {
    title: 'Settings',
    data: ['Preferences'],
  },
  {
    title: 'Help',
    data: ['Jointly Magazine', 'FAQ', 'Email Us'],
  },
  {
    title: 'Legal',
    data: ['Privacy Policy', 'Terms of Service'],
  },
  {
    data: ['Log Out', 'Delete Account'],
  },
  // {
  //   data: ['Delete Account'],
  // },
]

const SettingsScreen = props => {
  const { dispatch, user } = useContext(Context)
  const { navigation } = props
  const mixpanel = MixpanelInstance

  const { totalRatings, totalReport } = props?.route?.params || 0

  console.log(totalRatings, totalReport)

  useEffect(() => {
    getUser()
      .then(user => {
        if (user) {
          mixpanel.identify(user.id)
          mixpanel.getPeople().set({ $email: user.email })
          dispatch({
            type: 'SET_PROFILE',
            payload: user,
          })
        }
      })
      .catch(error => {
        console.log(error)
      })

    getProfileAndRecordTimestamp()
  }, [])

  const getProfileAndRecordTimestamp = () => {
    getUserProfileApi()
      .then(response => {
        if (response.data && response.data.updatedAt !== user.updatedAt) {
          saveUser(response.data)
          dispatch({
            type: 'SET_PROFILE',
            payload: response.data,
          })
          setTimeStampOfLastGetProfile()
        }
      })
      .catch(err => {
        if (isBanned(err.response, props, dispatch)) return
        console.log(err)
      })
  }

  useEffect(() => {
    if (!user.id) {
      props.navigation.navigate('Onboarding', { fromScreen: 'settings' })
      dispatch({
        type: 'SET_GOING_SCENE',
        payload: {
          data: 'Settings',
        },
      })
    }
  }, [])

  const logout = async () => {
    mixpanel.reset()
    await removeUser()
    await removeToken(props)
    await removeDefaultFilterShown()
    dispatch({
      type: 'LOGOUT',
    })
    try {
      // await Auth.currentSession()
      await Auth.signOut()
    } catch (e) {
      console.log('error', e)
    }
  }

  const resetFilter = () => {
    dispatch({
      type: 'SET_FAVORITE_PRODUCT_FILTER',
      payload: {
        data: initialFilterState,
      },
    })
  }

  const onPressItem = (index, section) => {
    switch (section.data[index]) {
      case 'Products':
        resetFilter()
        mixpanel.track('VisitFavoriteProductFromProfile')
        props.navigation.navigate('FavoriteProduct')
        break
      case 'Stores':
        props.navigation.navigate('FavoriteStore')
        break
      case 'Brands':
        mixpanel.track('VisitFavoriteBrandFromProfile')
        props.navigation.navigate('FavoriteBrand')
        break
      case 'Preferences':
        props.navigation.navigate('Preferences')
        break
      case 'Jointly Magazine':
        props.navigation.navigate('CommonInfoWebView', { title: 'Jointly_Magazine' })
        break
      case 'FAQ':
        mixpanel.track('FAQs')
        props.navigation.navigate('CommonInfoWebView', { title: 'FAQ' })
        break
      case 'Email Us':
        sendEmail('hello@jointlybetter.com').catch(err => console.log('An error occurred', err))
        break
      case 'Privacy Policy':
        props.navigation.navigate('Privacy')
        break
      case 'Terms of Service':
        props.navigation.navigate('Terms')
        break
      case 'Log Out':
        logout()
        break
      case 'Delete Account':
        props.navigation.navigate('DeleteAccountDataLossWarning')
        break
    }
  }

  const shareApp = () => {
    mixpanel.track('ShareApp')

    const lineBreak = '\n\n'

    const message = isAndroid
      ? `${googleStoreLink}${lineBreak}${appstoreLink}`
      : `${appstoreLink}${lineBreak}${googleStoreLink}`

    const content = { message }

    Share.share(content)
  }

  const renderItem = ({ item, index, section }) => {
    return (
      <TouchableOpacity
        onPress={() => onPressItem(index, section)}
        style={[
          styles.cell,
          index == 0 && { borderTopLeftRadius: 10, borderTopRightRadius: 10 },
          index == section.data.length - 1 && {
            borderBottomLeftRadius: 10,
            borderBottomRightRadius: 10,
          },
        ]}
      >
        <Text style={styles.text}>{item}</Text>
        {item == 'Log Out' ? <Logout /> : <Arrow />}
      </TouchableOpacity>
    )
  }

  const renderSeparator = () => <View style={styles.line} />

  const renderSectionHeader = ({ section: { title } }) => (
    <View style={{ height: title ? 50 : 32 }}>
      <Text style={styles.section}>{title}</Text>
    </View>
  )

  const renderListHeader = () => (
    <View>
      <UserHeader type={'setting'} {...props} avgRating={totalRatings} experiences={totalReport} />
      {renderShareButton()}
    </View>
  )

  const renderShareButton = () => (
    <Button
      style={styles.share}
      displayArrow={false}
      displayCustomIcon={'shareApp'}
      onClick={shareApp}
    >
      SHARE APP WITH A FRIEND
    </Button>
  )

  return (
    <SafeAreaView forceInset={{ top: 'never', bottom: 'always' }} style={styles.container}>
      <SectionList
        contentContainerStyle={{ paddingBottom: 24 }}
        stickySectionHeadersEnabled={false}
        sections={KeysData}
        keyExtractor={(item, index) => item + index}
        ItemSeparatorComponent={renderSeparator}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        ListHeaderComponent={renderListHeader}
      />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F3F5F9',
    flex: 1,
  },
  share: {
    width: '100%',
    paddingHorizontal: 24,
    marginTop: 24,
    marginBottom: 8,
    alignSelf: 'center',
  },
  section: {
    fontSize: 16,
    fontFamily: 'Quicksand-Bold',
    color: '#12162D',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  cell: {
    height: 45,
    paddingHorizontal: 16,
    marginHorizontal: 16,
    backgroundColor: 'white',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  text: {
    fontSize: 14,
    fontFamily: 'MaisonNeue-Medium',
    color: '#5E5F71',
  },
  line: {
    height: 1,
    backgroundColor: 'rgba(41, 127, 202, 0.1)',
    marginHorizontal: 16,
  },
})

export default SettingsScreen
