import React from 'react'
import { Text, StyleSheet, View, Image, TouchableOpacity, SafeAreaView } from 'react-native'
import Button from '../../../components/Button'
import ReportSuccess from '../../../assets/images/reportSuccess.png'
import { windowWidth } from 'app/constants/Layout'

const ReportMoreSuccessScreen = props => {
  const { route } = props
  const { reportNum } = route.params

  const handleGoLearn = () => {
    Promise.all([props.navigation.popToTop({ immediate: true })]).then(() =>
      props.navigation.navigate('LearnDiscover'),
    )
  }

  const handleGoHome = () => {
    Promise.all([props.navigation.popToTop({ immediate: true })]).then(() =>
      props.navigation.navigate('Home'),
    )
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={{ flex: 1, paddingHorizontal: 38 }}>
        <View style={styles.content}>
          <Image source={ReportSuccess} style={styles.image} />
        </View>
        {reportNum == 1 ? (
          <>
            <Text style={styles.title}>Report Complete</Text>
            <Text style={styles.label}>
              Congratulations on adding your 1st report! Remember to keep adding reports to improve
              the results of your cannabis experiences.
            </Text>
          </>
        ) : (
          <>
            <Text style={styles.title}>Experience Report Complete</Text>
            <Text style={styles.label}>
              Keep adding reports to improve the results of your cannabis experiences.
            </Text>
          </>
        )}
      </View>

      <View style={{ paddingHorizontal: 24 }}>
        {/* <Button style={styles.button} displayArrow={false} onClick={handleGoLearn}>
          EXPLORE YOUR INSIGHTS
        </Button> */}
        <TouchableOpacity style={styles.goHomeContainer} onPress={handleGoHome}>
          <Text style={styles.goHome}>GO HOME</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F5F9',
  },
  image: {
    width: windowWidth * 0.6,
    marginTop: 65,
    resizeMode: 'contain',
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
    fontSize: 16,
    marginTop: 24,
    fontFamily: 'Quicksand-Bold',
    color: '#12162D',
    textAlign: 'center',
    lineHeight: 27,
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    marginBottom: 10,
  },
  goHomeContainer: {
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  goHome: {
    fontFamily: 'MaisonNeue-Bold',
    color: '#832EA1',
    fontSize: 14,
    textAlign: 'center',
  },
})

export default ReportMoreSuccessScreen
