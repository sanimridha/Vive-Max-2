import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import { SvgXml } from 'react-native-svg'
import {
  partySVG,
  Step0,
  Step1,
  Step2,
  StepStart,
} from '../assets/svgs/goals/ExperiencesProgressSvg'
import Button from './Button'
import { getCongratulateForExperience, setCongratulateForExperience } from '../utils/Storage'

const UnlockInsights = ({ experienceCount }) => {
  const incompleteText = 'Add new Experiences to generate your personalized insights'
  const completedText =
    'Congratulations. You can now see your data and explore ways to improve your cannabis consumption. Keep adding experiences'

  const [congratulationsAppears, setcongratulationsAppears] = useState(false)
  const [congratulationsShowed, setcongratulationsShowed] = useState(false)

  useEffect(() => {
    // getCongratulationsStatus()
    if (experienceCount >= 3) {
      congratulationsViewController()
    }
  }, [congratulationsShowed])

  // const getCongratulationsStatus = async () => {
  //   await getCongratulateForExperience().then(response => {
  //     setcongratulationsShowed(response)
  //   })
  // }

  const congratulationsViewController = () => {
    setTimeout(() => {
      setcongratulationsAppears(true)
    }, 1000)
  }

  if (congratulationsShowed == true) {
    return null
  }

  return (
    <>
      {congratulationsAppears == false ? (
        <View style={{ left: 20 }}>
          <SvgXml
            xml={
              experienceCount < 1
                ? Step0
                : experienceCount < 2
                ? Step1
                : experienceCount < 3
                ? Step2
                : experienceCount < 4
                ? StepStart
                : null
            }
          />
          <Text style={styles.label}>{experienceCount < 4 ? incompleteText : null}</Text>
        </View>
      ) : (
        <>
          <View style={styles.labelWrapper}>
            <View style={styles.svgWrapper}>
              <SvgXml xml={partySVG} />
            </View>
            <Text style={styles.SuccessLabel}>{completedText}</Text>
          </View>
          <Button
            displayArrow={false}
            style={styles.btnStyle}
            onClick={async () => {
              setcongratulationsShowed(true)
              // setCongratulateForExperience(true)
            }}
          >
            OK
          </Button>
        </>
      )}
    </>
  )
}

export default UnlockInsights

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    marginHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 20,
  },
  svgWrapper: { height: 40, width: 40 },
  btnStyle: { width: 150, alignSelf: 'center' },
  labelWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    alignSelf: 'center',
    paddingLeft: 34,
    paddingRight: 24,
    paddingVertical: 16,
  },
  label: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 13,
    lineHeight: 18,
    color: '#6D707F',
    position: 'absolute',
    alignSelf: 'center',
    // textAlign: 'center',
    width: '75%',
    top: 5,
    right: 10,
  },
  SuccessLabel: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 13,
    lineHeight: 18,
    color: '#6D707F',
    paddingLeft: 12,
    // width: '75%',
    // top: 5,
  },

  button: {
    paddingHorizontal: 8,
  },
})
