import React, { useState, useContext } from 'react'
import {
  View,
  Text,
  Image,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
  Alert,
  ActionSheetIOS,
  Platform,
  TouchableOpacity,
} from 'react-native'
import Button from '../../components/Button'
import BottomGradient from '../../components/BottomGradient'
import { CommonStyles } from '../../assets/Styles'
import ProgressBar from '../../components/ProgressBar'
import { Context } from '../../contexts/Context'
import UploadIcon from 'app/assets/images/upload_photo.png'
import ImagePicker from 'react-native-image-crop-picker'
import { showError } from 'app/utils/Toast'
import LabelButton from 'app/components/LabelButton'
import {
  saveUser,
  setInCompleteYourProfileFlow,
  setTimeStampOfLastGetProfile,
} from 'app/utils/Storage'
import { MixpanelInstance } from '../../../Analytics'
import { isBanned } from 'app/utils/Validation'
import {
  check,
  PERMISSIONS,
  RESULTS,
  openLimitedPhotoLibraryPicker,
  request,
} from 'react-native-permissions'
import {
  editUserAvatarUpdateApi,
  getUserProfileApi,
  completeUserProfileApi,
} from '../../services/UserApi'

const mixpanel = MixpanelInstance

const CreateProfileStepUploadAvatarScreen = props => {
  const [loading, setLoading] = useState(false)
  const { user, dispatch } = useContext(Context)
  const context = useContext(Context)

  const uploadAvatar = () => {
    mixpanel.track('Profile_AddPhoto')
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
                  request(PERMISSIONS.IOS.PHOTO_LIBRARY).then(() => {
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
                  })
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
        setLoading(false)
        await getProfileUser()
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
        console.log(err)
      })
  }

  const updateProfile = async () => {
    try {
      const params = {
        gender: context.editProfile.gender,
        date_of_birth: context.editProfile.date_of_birth,
        height: context.editProfile.height,
        weight: context.editProfile.weight,
        ethnicity: context.editProfile.ethnicity,
        education_level: context.editProfile.education_level,
        marital: context.editProfile.marital,
        employment: context.editProfile.employment,
      }
      await completeUserProfileApi(params)
      const response = await getUserProfileApi()
      if (response.data) {
        dispatch({
          type: 'SET_PROFILE',
          payload: response.data,
        })
        saveUser(response.data)
        setInCompleteYourProfileFlow('false')
        mixpanel.track('Profile_Completed')
        setTimeStampOfLastGetProfile()
      }
      props.navigation.navigate('CreateProfileSuccess', {
        jointly_rank: response.data.jointly_rank,
      })
    } catch (error) {
      console.log(error)
    }
  }

  const renderIndicator = () => {
    return (
      loading && (
        <View
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <ActivityIndicator size="large" color="#000000" />
        </View>
      )
    )
  }

  const renderAvatarView = () => {
    if (user.avatar && user.avatar.link) {
      return (
        <View>
          <Image style={styles.image} source={{ uri: user.avatar.link }} />
          <TouchableOpacity onPress={uploadAvatar}>
            <Text style={styles.updatePhoto}>Update photo</Text>
          </TouchableOpacity>

          {renderIndicator()}
        </View>
      )
    } else {
      return (
        <TouchableOpacity onPress={uploadAvatar}>
          <Image style={styles.image} source={UploadIcon} />
          {renderIndicator()}
        </TouchableOpacity>
      )
    }
  }

  const skip = () => {
    mixpanel.track('Profile_Skip', { step: 'AddPhoto' })
    updateProfile()
  }

  const renderBottomView = () => {
    if (user.avatar && user.avatar.link) {
      return (
        // <BottomGradient>
        <Button style={CommonStyles.button} onClick={updateProfile} disabled={false}>
          NEXT
        </Button>
        // </BottomGradient>
      )
    } else {
      return (
        // <BottomGradient>
        <>
          <Button
            style={[CommonStyles.button, { marginBottom: 8 }]}
            displayArrow={false}
            onClick={uploadAvatar}
            disabled={false}
          >
            ADD PHOTO
          </Button>
          <LabelButton style={styles.skip} onClick={skip}>
            SKIP
          </LabelButton>
          {/*</BottomGradient> */}
        </>
      )
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <ProgressBar progress={3 / 4} />
      <View style={{ flex: 1, alignItems: 'center' }}>
        <Text style={styles.title}>Add profile photo</Text>
        <Text style={styles.subTitle}>
          Take a photo or select photo from your gallery. Your photo is only visible to you.
        </Text>
        {renderAvatarView()}
      </View>
      {renderBottomView()}
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F3F5F9',
    flex: 1,
  },
  title: {
    fontFamily: 'Quicksand-Medium',
    fontSize: 16,
    color: '#12162D',
    textAlign: 'center',
    marginTop: 47,
  },
  subTitle: {
    fontFamily: 'Quicksand-Medium',
    fontSize: 14,
    color: '#5E5F71',
    textAlign: 'center',
    marginTop: 16,
    paddingHorizontal: 24,
  },
  image: {
    width: 180,
    height: 180,
    marginTop: 40,
    borderRadius: 90,
  },
  updatePhoto: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 13,
    color: '#832EA1',
    marginTop: 16,
    textDecorationLine: 'underline',
    textAlign: 'center',
  },
  skip: {
    marginBottom: 8,
  },
})

export default CreateProfileStepUploadAvatarScreen
