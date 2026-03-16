import React, { useContext } from 'react'
import { View, StyleSheet, Text, Image, TouchableOpacity } from 'react-native'
import {
  PlaceholderAvatar,
  RightArrow,
  JointlyIcon,
  NavigatorBackIcon,
  JointlyIconPurple,
} from 'app/assets/Svg'
import { Context } from 'app/contexts/Context'
import * as Progress from 'react-native-progress'
import SuccessLogoLevel1 from 'app/assets/images/success-logo-level1.png'
import SuccessLogoLevel2 from 'app/assets/images/success-logo-level2.png'
import SuccessLogoLevel3 from 'app/assets/images/success-logo-level3.png'
import SuccessLogoLevel4 from 'app/assets/images/success-logo-level4.png'
import SuccessLogoLevel5 from 'app/assets/images/success-logo-level5.png'
import ArrowRight from '../../assets/svgs/goals/ArrowRight.js'
import { setInCompleteYourProfileFlow, removeToken, removeUser } from 'app/utils/Storage'
import FastImage from 'react-native-fast-image'
import { MixpanelInstance } from '../../../Analytics'
import { Auth } from 'aws-amplify'
import { JointlyIconPurple2 } from '../../assets/Svg'
import { isAndroid } from '../../constants/Layout'

const UserHeader = props => {
  const { user, dispatch } = useContext(Context)
  const { type, navigation } = props
  const mixpanel = MixpanelInstance

  const completeProfile =
    !!user?.profile?.date_of_birth &&
    !!user?.profile?.gender &&
    !!user?.profile?.height &&
    !!user?.profile?.weight

  const renderHeader = () => {
    if (type == 'setting') {
      return (
        <View style={[styles.iconContainer, { width: 70 }]}>
          {user.avatar && user.avatar.link ? (
            <View style={styles.avatarContainer}>
              <FastImage style={styles.photo} source={{ uri: user.avatar.link }} />
            </View>
          ) : (
            <View style={styles.avatarContainer}>
              <PlaceholderAvatar />
            </View>
          )}
          {user.jointly_rank && user.jointly_rank.report_count > 0 && (
            <View style={[styles.levelContainer, { position: 'absolute', bottom: 15, right: 2 }]}>
              <Image source={level()} style={{ width: 15 }} resizeMode="contain" />
            </View>
          )}
        </View>
      )
    } else {
      return (
        <TouchableOpacity
          style={styles.iconContainer}
          onPress={() => {
            navigation.navigate('Settings', {
              totalRatings: props?.avgRating,
              totalReport: props?.experiences,
            })
          }}
        >
          <Progress.Circle
            animated={false}
            size={80}
            progress={(user.profile_progress * 100 || 0) / 100}
            thickness={4}
            indeterminate={false}
            color={'#9EF75D'}
            unfilledColor={'#D4DCE7'}
            borderWidth={0}
          />
          {user.avatar && user.avatar.link ? (
            <View style={styles.avatarContainer}>
              <FastImage style={styles.photo} source={{ uri: user.avatar.link }} />
            </View>
          ) : (
            <View style={styles.avatarContainer}>
              <PlaceholderAvatar />
            </View>
          )}
          {user.jointly_rank && user.jointly_rank.report_count > 0 && (
            <View style={[styles.levelContainer, { position: 'absolute', bottom: 15, right: 2 }]}>
              <Image source={level()} style={{ width: 15 }} resizeMode="contain" />
            </View>
          )}
        </TouchableOpacity>
      )
    }
  }

  const level = () => {
    if (user.jointly_rank) {
      const count = user.jointly_rank.report_count
      if (count > 0) {
        if (count < 5) {
          return SuccessLogoLevel1
        } else if (count < 20) {
          return SuccessLogoLevel2
        } else if (count < 50) {
          return SuccessLogoLevel3
        } else if (count < 100) {
          return SuccessLogoLevel4
        } else {
          return SuccessLogoLevel5
        }
      }
    }
  }

  const renderAction = () => {
    if (type == 'setting') {
      if (completeProfile) {
        return (
          user?.username && (
            <TouchableOpacity
              style={{ flexDirection: 'row', paddingLeft: 30, alignItems: 'center' }}
              onPress={() => navigation.navigate('EditProfile')}
            >
              <Text style={styles.editProfile}>Edit profile</Text>
              <RightArrow tintColor={'black'} />
            </TouchableOpacity>
          )
        )
      } else {
        return (
          <TouchableOpacity style={{ paddingLeft: 30 }} onPress={() => completeYourProfileClick()}>
            <Text style={[styles.editProfile, { color: 'red' }]}>Complete Your Profile</Text>
          </TouchableOpacity>
        )
      }
    }
  }

  const renderRight = () => {
    if (user.profile_progress == undefined) {
      return
    }
    if (type == 'home' && user.profile_progress != 1) {
      return <Text style={styles.profleProgress}>{user.profile_progress * 100}%</Text>
    }
  }

  // const renderRank = () => {
  //   return (
  //     <View style={styles.rankWrap}>
  //       {user.jointly_rank && user.jointly_rank.report_count > 0 && (
  //         <Text style={styles.rank}>
  //           Your rank:{' '}
  //           <Text style={{ fontFamily: 'MaisonNeue-Bold' }}>
  //             {user.jointly_rank && user.jointly_rank.rank}
  //           </Text>
  //         </Text>
  //       )}
  //     </View>
  //   )
  // }

  const renderUserInfo = () => {
    return (
      <View style={type == 'setting' ? styles.userInfoStyleforSettings : styles.userInfoStyle}>
        <Text style={[styles.username, { paddingBottom: 8 }]}>{user.username}</Text>
        <Text style={styles.QuicstandRegular}>
          <Text style={styles.number}>{props?.experiences ? props?.experiences + ' ' : '0'}</Text>
          {' Experiences'}
        </Text>
        {type == 'setting' ? null : completeProfile ? null : (
          <TouchableOpacity
            style={styles.completeTextContainer}
            onPress={() => completeYourProfileClick()}
          >
            <Text style={styles.completeText}>Complete your profile</Text>
            <ArrowRight />
          </TouchableOpacity>
        )}
      </View>
    )
  }

  const renderBottom = () => {
    if (user.profile_progress == undefined) {
      return <View />
    }
    if (type == 'home') {
      if (user.profile_progress == 1) {
        return (
          <View style={styles.bottom}>
            <Text style={styles.username}>{user.username}</Text>
            <TouchableOpacity
              style={{ flexDirection: 'row', marginTop: 10, alignItems: 'center' }}
              onPress={() => {
                navigation.navigate('Settings')
              }}
            >
              <Text style={styles.editProfile}>View profile</Text>
              <RightArrow tintColor={'white'} />
            </TouchableOpacity>
          </View>
        )
      } else {
        return (
          <View style={styles.bottom}>
            <Text style={styles.username}>{user.username}</Text>
            <Text style={[styles.rank, { marginTop: 15 }]}>
              Unlock tools that allow you to track and optimize your cannabis wellness results, and
              discover new products and routines just for you.
            </Text>
            <View style={styles.actions}>
              <TouchableOpacity style={styles.action} onPress={() => completeYourProfileClick()}>
                <Text style={styles.editProfile}>Complete Your Profile</Text>
                <RightArrow tintColor={'white'} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.action} onPress={() => logout()}>
                <Text style={styles.editProfile}>Log Out</Text>
              </TouchableOpacity>
            </View>
          </View>
        )
      }
    } else if (type == 'setting') {
      return (
        <View style={styles.bottom}>
          <Text style={styles.username}>{user.username}</Text>
          {renderAction()}
        </View>
      )
    }
  }

  const renderBackButton = () => {
    if (type == 'setting') {
      return (
        <TouchableOpacity style={styles.backButton} onPress={() => props.navigation.pop()}>
          <NavigatorBackIcon tintColor={'black'} />
        </TouchableOpacity>
      )
    }
  }

  const completeYourProfileClick = async () => {
    await setInCompleteYourProfileFlow('true')
    navigation.navigate('CreateProfileStepOne')
  }

  const logout = async () => {
    mixpanel.reset()
    await removeUser()
    await removeToken(props)
    dispatch({
      type: 'LOGOUT',
    })
    try {
      await Auth.currentSession()
      await Auth.signOut()
    } catch (e) {
      console.log('error', e)
    }
  }

  return (
    <>
      {renderBackButton()}
      <View
        style={[styles.container, { paddingTop: 0, paddingBottom: type == 'setting' ? 24 : 0 }]}
      >
        <View style={styles.header}>
          {renderHeader()}
          {renderUserInfo()}
        </View>

        <View style={{ top: type == 'setting' ? 20 : 14 }}>
          <JointlyIconPurple2 />
        </View>
      </View>
      {renderAction()}
    </>
  )
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    paddingTop: 45,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
  },
  bottom: {
    paddingLeft: 16,
  },
  userInfoStyle: {
    paddingLeft: 16,
    flexWrap: 'wrap',
    top: 10,
  },
  userInfoStyleforSettings: {
    flexWrap: 'wrap',
    paddingLeft: 5,
    top: 15,
  },
  username: {
    fontSize: 16,
    fontFamily: 'Quicksand-Bold',
    lineHeight: 20,
    color: '#12172E',
    // paddingBottom: 10,
  },
  rank: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 12,
    color: 'white',
    lineHeight: 20,
  },
  rankWrap: {
    marginBottom: 8,
    backgroundColor: '#832ea4',
    borderRadius: 5,
    paddingHorizontal: 10,
    marginLeft: -6,
  },
  editProfile: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 13,
    color: 'black',
    marginRight: 8,
  },
  photo: {
    width: 60.12,
    height: 60.12,
    borderRadius: 31,
  },
  iconContainer: {
    // width: 100,
    height: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarContainer: {
    position: 'absolute',
  },
  avatar: {
    width: 74,
    height: 74,
    position: 'absolute',
    top: 13,
    left: 13,
  },
  levelContainer: {
    width: 28,
    height: 28,
    borderRadius: 18,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#792896',
  },
  profleProgress: {
    fontSize: 24,
    fontFamily: 'Quicksand-Bold',
    color: '#9EF75D',
    marginLeft: 10,
  },
  backButton: {
    width: 64,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    paddingLeft: 10,
    ...(!isAndroid && { marginTop: 40 }),
  },
  jointlyLabel: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 14,
    lineHeight: 20,
    color: 'white',
    opacity: 0.6,
    marginTop: 3,
    paddingLeft: 10,
  },
  actions: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  action: {
    flexDirection: 'row',
  },
  QuicstandRegular: {
    fontSize: 12,
    fontFamily: 'Quicksand-Regular',
    lineHeight: 20,
    color: '#6D707F',
  },
  number: {
    fontSize: 16,
    fontFamily: 'Quicksand-Bold',
    lineHeight: 20,
    color: '#12162D',
  },
  completeTextContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 9,
  },
  completeText: {
    color: '#8BD852',
  },
})

export default UserHeader
