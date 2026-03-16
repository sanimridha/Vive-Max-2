import React, { useState, useContext, useEffect } from 'react'
import {
  ScrollView,
  StyleSheet,
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  Platform,
  ActionSheetIOS,
  Alert,
  Image,
} from 'react-native'
import Button from 'app/components/Button'
import BottomGradient from 'app/components/BottomGradient'
import { CommonStyles } from 'app/assets/Styles'
import { Context } from 'app/contexts/Context'
import ImagePicker from 'react-native-image-crop-picker'
import Indicator from 'app/components/Indicator'
import { showError } from 'app/utils/Toast'
import UploadIcon from 'app/assets/images/upload_photo.png'
import { saveUser, setTimeStampOfLastGetProfile } from 'app/utils/Storage'
import { gender } from 'app/constants/Data'
import { isBanned } from 'app/utils/Validation'
import FastImage from 'react-native-fast-image'
import {
  check,
  PERMISSIONS,
  RESULTS,
  openLimitedPhotoLibraryPicker,
} from 'react-native-permissions'
import { MixpanelInstance } from '../../../Analytics'
import { getUserProfileApi, editUserAvatarUpdateApi } from '../../services/UserApi'

const mixpanel = MixpanelInstance

const EditProfileScreen = props => {
  const { user, dispatch } = useContext(Context)
  const [loading, setLoading] = useState(false)

  const renderAvatarView = () => {
    if (user.avatar && user.avatar.link) {
      return (
        <View style={styles.header}>
          <View>
            <FastImage style={styles.image} source={{ uri: user.avatar.link }} />
            {loading && <Indicator />}
          </View>
          <TouchableOpacity onPress={uploadAvatar}>
            <Text style={styles.username}>{user.username}</Text>
            <Text style={styles.updatePhoto}>Update photo</Text>
          </TouchableOpacity>
        </View>
      )
    } else {
      return (
        <TouchableOpacity style={styles.header} onPress={uploadAvatar}>
          <Image style={styles.image} source={UploadIcon} />
          {loading && <Indicator />}
        </TouchableOpacity>
      )
    }
  }

  const uploadAvatar = () => {
    mixpanel.track('Edit_Profile_AddPhoto')
    const options = {
      cropping: true,
      includeBase64: true,
      width: 72 * 3,
      height: 72 * 3,
      compressImageQuality: 1,
      useFrontCamera: true,
    }

    const openImagePicker = () => {
      ImagePicker.openPicker(options)
        .then(handleImage)
        .catch(e => {
          console.log('open image picker failed', e)
          showError(e.message)
        })
    }

    if (Platform.OS === 'ios') {
      ActionSheetIOS.showActionSheetWithOptions(
        {
          message: 'Where would you like to add the profile photo from?',
          options: ['Cancel', 'Take Photo', 'Choose From Library'],
          cancelButtonIndex: 0,
        },
        buttonIndex => {
          switch (buttonIndex) {
            case 1:
              ImagePicker.openCamera(options)
                .then(handleImage)
                .catch(e => {
                  showError(e.message)
                })
              break
            case 2:
              check(PERMISSIONS.IOS.PHOTO_LIBRARY).then(permission => {
                if (permission === RESULTS.LIMITED) {
                  Alert.alert(
                    '"Jointly" would like to access your photos',
                    'Allows the profile to use a photo for avatar',
                    [
                      {
                        text: 'Select More Photos...',
                        onPress: () => {
                          openImagePicker()
                          setTimeout(() => {
                            openLimitedPhotoLibraryPicker()
                          }, 10)
                        },
                      },
                      {
                        text: 'Keep Current Selection',
                        onPress: openImagePicker,
                      },
                    ],
                    { cancelable: false },
                  )
                } else {
                  openImagePicker()
                }
              })
              break
          }
        },
      )
    } else {
      Alert.alert(
        'Where would you like to add the profile photo from?',
        '',
        [
          {
            text: 'Take Photo',
            onPress: () => {
              ImagePicker.openCamera(options)
                .then(handleImage)
                .catch(e => {
                  showError(e.message)
                })
            },
          },

          {
            text: 'Choose From Library',
            onPress: () => {
              ImagePicker.openPicker(options)
                .then(handleImage)
                .catch(e => {
                  console.log('open image picker failed', e)
                  showError(e.message)
                })
            },
          },
          {
            text: 'Cancel',
            onPress: () => console.log('Cancel Pressed'),
            style: 'cancel',
          },
        ],
        { cancelable: true },
      )
    }
  }

  const handleImage = image => {
    setLoading(true)
    const imagePath = image.path
    let formdata = new FormData()
    formdata.append('file', {
      uri: imagePath,
      type: 'image/png',
      name: 'photo.png',
    })
    editUserAvatarUpdateApi(formdata)
      .then(async () => {
        await getProfileUser()
        setLoading(false)
      })
      .catch(err => {
        if (isBanned(err.response, props, dispatch)) return
        setLoading(false)
        console.log('upload photo failed')
        showError('Upload photo failed! Please try again.')
      })
  }

  const getProfileUser = async () => {
    getUserProfileApi()
      .then(response => {
        if (response.data) {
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
      })
  }

  const handleButtonClick = () => {
    props.navigation.navigate('ChangePassword')
  }

  const renderAccoutDetails = () => {
    var utc = new Date(user.profile.date_of_birth).toUTCString()
    const month = new Date(utc).getMonth() + 1
    const date = '0' + new Date(utc).getDate()
    const year = new Date(utc).getFullYear()
    const date_of_birth = !isNaN(new Date(utc))
      ? ('0' + month).slice(-2) + '/' + date.slice(-2) + '/' + year
      : ''
    const height =
      !!user?.profile?.height && `${user.profile?.height?.feet}'${user.profile?.height?.inches}"`
    const weight = !!user.profile?.weight && user.profile.weight + ' lbs'
    const detailsInfo = [
      { key: 'Username', value: user.username },
      { key: 'Email', value: user.email },
      { key: 'Gender', value: gender[user.profile?.gender] || '' },
      { key: 'Date of Birth', value: date_of_birth },
      { key: 'Height', value: height },
      { key: 'Weight', value: weight },
    ]

    return (
      <View style={styles.details}>
        <View style={styles.detailsHeader}>
          <Text style={styles.sectionTitle}>Account Details</Text>
          <TouchableOpacity onPress={() => props.navigation.navigate('EditInfo')}>
            <Text style={styles.editBtn}>Edit Information</Text>
          </TouchableOpacity>
        </View>
        {detailsInfo.map((item, index) => {
          return (
            <View style={styles.cell} key={index}>
              <Text style={styles.text}>{item.key}</Text>
              <Text style={styles.text}>{item.value}</Text>
            </View>
          )
        })}
      </View>
    )
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {renderAvatarView()}
        {renderAccoutDetails()}
      </ScrollView>
      {/* <BottomGradient> */}
      <Button displayArrow={false} style={CommonStyles.button} onClick={handleButtonClick}>
        CHANGE PASSWORD
      </Button>
      {/* </BottomGradient> */}
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F3F5F9',
    flex: 1,
  },
  scrollView: {
    paddingHorizontal: 16,
  },
  image: {
    width: 74,
    height: 74,
    borderRadius: 38,
  },
  updatePhoto: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 12,
    color: '#832EA1',
    textDecorationLine: 'underline',
    textAlign: 'center',
  },
  header: {
    marginTop: 24,
    alignItems: 'center',
  },
  username: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 20,
    lineHeight: 28,
    textAlign: 'center',
    marginVertical: 10,
    color: '#12162D',
  },
  details: {
    marginTop: 20,
    marginBottom: 17,
    backgroundColor: 'white',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingTop: 15,
    paddingBottom: 11,
  },
  detailsHeader: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  editBtn: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 13,
    lineHeight: 18,
    color: '#832EA1',
    textDecorationLine: 'underline',
  },
  sectionTitle: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 16,
    lineHeight: 27,
    color: '#12162D',
  },
  cell: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 4,
  },
  text: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 14,
    lineHeight: 28,
    color: '#5E5F72',
  },
  tips: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 14,
    lineHeight: 20,
    color: '#5E5F71',
    marginBottom: 20,
    paddingHorizontal: 16,
  },
  email: {
    color: '#832EA1',
  },
})

export default EditProfileScreen
