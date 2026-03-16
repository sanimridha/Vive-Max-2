import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useContext } from 'react'
import { NavigationContext, useNavigation } from '@react-navigation/native'
import { ProductNotFoundSVG } from '../../assets/ProductNotFoundSVG'
import { NavigatorBackIcon } from '../../assets/Svg'
import BottomGradient from '../../components/BottomGradient'
import Button from '../../components/Button'
import { CommonStyles } from '../../assets/Styles'
import { a } from 'aws-amplify'

const ProductNotFound = () => {
  const navigation = useNavigation()

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.contentWrapper}>
        <ProductNotFoundSVG />
        <Text style={styles.opsTxt}>Ooops!</Text>
        <Text style={styles.subTitle}>
          This product doesn’t exist in our database.{`\n`}Please go back and try another one
        </Text>
      </View>
      <Button
        testID="sign-in-button"
        style={[CommonStyles.button, styles.btnInner]}
        displayArrow={false}
        onClick={() => {
          navigation.navigate('Search')
        }}
      >
        GO BACK
      </Button>
    </View>
  )
}

export default ProductNotFound

const styles = StyleSheet.create({
  contentWrapper: {
    alignItems: 'center',
    flex: 1.5,
    justifyContent: 'flex-end',
  },
  opsTxt: {
    fontFamily: 'MaisonNeue-Bold',
    fontSize: 18,
    paddingTop: 40,
    paddingBottom: 10,
    lineHeight: 20,
  },
  subTitle: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 22,
  },
  backButton: {
    paddingHorizontal: 18,
    paddingVertical: 40,
  },
  btnInner: {
    paddingBottom: 40,
    justifyContent: 'flex-end',
    marginBottom: 0,
    flex: 1,
  },
})
