import { StyleSheet } from 'react-native'
import { windowHeight, windowWidth } from '../constants/Layout'

export const ReportStyles = StyleSheet.create({
  title: {
    fontFamily: 'Quicksand-Bold',
    fontSize: windowWidth * 0.052,
    color: '#12162D',
    marginTop: windowHeight * 0.034,
    letterSpacing: 0.3,
  },
  subTitle: {
    fontSize: 14,
    marginTop: 7,
    height: 20,
    fontFamily: 'MaisonNeue-Book',
    color: '#5E5F72',
  },
})

export const CommonStyles = StyleSheet.create({
  button: {
    marginVertical: 20,
    marginHorizontal: 24,
  },
})
