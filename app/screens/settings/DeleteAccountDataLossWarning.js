import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native'
import React, { useContext } from 'react'
import { Context } from '../../contexts/Context'
import FastImage from 'react-native-fast-image'
import { PlaceholderAvatar } from '../../assets/Svg'

const DeleteAccountDataLossWarning = props => {
  const { user } = useContext(Context)
  const { navigation } = props

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.infoWrapper}>
        <View style={styles.profileInformation}>
          <>
            {user.avatar && user.avatar.link ? (
              <FastImage style={styles.photo} source={{ uri: user.avatar.link }} />
            ) : (
              <PlaceholderAvatar />
            )}
          </>
          <View style={styles.infoStyle}>
            <Text style={styles.name}>{user?.username}</Text>
            <Text style={styles.QuicstandRegular}>{user?.email}</Text>
          </View>
        </View>
        <View style={styles.warningMessageWrapper}>
          <Text style={styles.warningTitle}>
            Are you sure you want to go? {'\n'}
            <Text style={styles.warningBody}>
              When you delete your account, your insights and data will be permanently deleted from
              our system. Once deleted, you will not be able to reactivate your account or retrieve
              any information within it.{' '}
              <Text style={{ fontStyle: 'italic' }}>
                Please note it may take up to 30 days for your account to be deleted.{'\n'}
              </Text>
              If you just want to take a break, your data is safe with us. We have never, and will
              never, share your personal info with third parties. Feel free to keep your account,
              and come back when you’re ready.{' '}
            </Text>
          </Text>
        </View>
      </View>
      <TouchableOpacity
        activeOpacity={0.5}
        style={styles.deleteAccountWrapper}
        onPress={() => {
          navigation.navigate('DeleteAccountReason')
        }}
      >
        <Text style={styles.deleteAccountBtn}>Delete Account</Text>
      </TouchableOpacity>
    </ScrollView>
  )
}

export default DeleteAccountDataLossWarning

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F5F9' },
  infoWrapper: {
    marginTop: 24,
    marginHorizontal: 16,
    paddingHorizontal: 8,
    paddingVertical: 16,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
  },
  profileInformation: {
    flexDirection: 'row',
    alignSelf: 'center',
  },
  photo: {
    width: 74,
    height: 74,
    borderRadius: 37,
    marginRight: 16,
  },
  name: {
    fontSize: 15,
    fontFamily: 'Quicksand-Bold',
    lineHeight: 27,
    color: '#12162D',
  },
  number: {
    fontSize: 16,
    fontFamily: 'Quicksand-Bold',
    lineHeight: 27,
    color: '#12162D',
  },
  QuicstandRegular: {
    fontSize: 12,
    fontFamily: 'Quicksand-Regular',
    lineHeight: 20,
    color: '#6D707F',
  },
  warningMessageWrapper: {
    paddingTop: 32,
  },
  warningTitle: {
    fontSize: 14,
    lineHeight: 22,
    color: '#5E5F72',
    fontFamily: 'MaisonNeue-Bold',
  },
  warningBody: {
    fontSize: 14,
    lineHeight: 22,
    color: '#5E5F72',
    fontFamily: 'MaisonNeue-Book',
  },
  deleteAccountBtn: {
    fontFamily: 'MaisonNeue-Bold',
    color: '#832EA1',
    fontSize: 14,
    lineHeight: 18.59,
    textDecorationLine: 'underline',
    paddingBottom: 30,
  },
  deleteAccountWrapper: {
    bottom: 20,
    position: 'absolute',
    alignSelf: 'center',
  },
  infoStyle: { justifyContent: 'center' },
})
