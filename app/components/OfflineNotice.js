import React, { useEffect, useState } from 'react'
import { View, StyleSheet, Text, Image, SafeAreaView, TouchableOpacity } from 'react-native'
import Caution from 'app/assets/images/caution.png'
import NetInfo from '@react-native-community/netinfo'

const OfflineNotice = () => {
  const [connected, setConnected] = useState(true)

  const retry = () => {
    NetInfo.fetch().then(handleConnectivityChange)
  }

  const handleConnectivityChange = ({ isConnected }) => {
    setConnected(isConnected)
  }

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(handleConnectivityChange)

    return () => {
      unsubscribe()
    }
  }, [])

  if (!connected) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.view}>
          <Image source={Caution} style={styles.image} />
          <View>
            <Text style={styles.title}>No internet connection</Text>
            <Text style={styles.label}>
              We can’t reach your network right now. Please check your internet connection.
            </Text>
          </View>
          <TouchableOpacity onPress={retry} style={styles.button}>
            <Text style={styles.retry}>Tap to retry</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    )
  }

  return null
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F5F9',
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  },
  view: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 20,
    color: '#12162D',
    lineHeight: 28,
    marginTop: 45,
    textAlign: 'center',
  },
  label: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 14,
    color: '#5E5F72',
    lineHeight: 20,
    textAlign: 'center',
    marginTop: 15,
    marginHorizontal: 40,
  },
  button: {
    marginTop: 8,
  },
  image: {
    resizeMode: 'contain',
  },
  retry: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 14,
    lineHeight: 18,
    marginTop: 16,
    color: '#832EA1',
    fontWeight: 'bold',
  },
})

export default OfflineNotice
