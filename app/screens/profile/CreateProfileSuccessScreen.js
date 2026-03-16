import React from 'react'
import { View, StyleSheet, Text, Image, SafeAreaView } from 'react-native'
import Button from '../../components/Button'
import { windowHeight, windowWidth, isAbovePhoneX } from 'app/constants/Layout'
import ProfileCompleted from 'app/assets/images/profile_completed.png'
import { CommonStyles } from 'app/assets/Styles'
import BottomGradient from 'app/components/BottomGradient'

const CreateProfileSuccessScreen = props => {
  const handleGoHome = () => {
    props.navigation.popToTop()
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Image source={ProfileCompleted} style={styles.image} />
        <View>
          <Text style={styles.title}>Profile completed</Text>
          <Text style={styles.label}>
            {"Welcome to the Jointly community.\nWe're glad you're here."}
          </Text>
        </View>
      </View>
      {/* <BottomGradient> */}
      <Button style={CommonStyles.button} onClick={handleGoHome} displayArrow={false}>
        HOME
      </Button>
      {/* </BottomGradient> */}
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F5F9',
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
  },
  button: {
    marginBottom: isAbovePhoneX ? windowHeight * 0.048 : windowHeight * 0.018,
  },
  image: {
    resizeMode: 'contain',
    width: windowWidth * 0.8,
  },
})

export default CreateProfileSuccessScreen
