import React from 'react'
import { StyleSheet, Text, View, Image } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import Button from 'app/components/Button'
import LookForImage from 'app/assets/images/lookfor.png'
import { MixpanelInstance } from '../../../Analytics'

const AddProductScreen = ({ onNext }) => {
  const mixpanel = MixpanelInstance

  const addProduct = () => {
    mixpanel.track('SubmitReport_AddProduct')
    onNext()
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.contentContainer}>
        <View style={styles.flexContainer}>
          <Image style={styles.image} source={LookForImage} />
          <Text style={styles.title}>Can&apos;t find what you&apos;re looking for?</Text>
          <View style={styles.descriptionRoot}>
            <Text style={styles.description}>
              {/* eslint-disable-next-line max-len */}
              If you found a new legal product that isn&apos;t yet part of Jointly, we will add it
              to our database.
            </Text>
            <Text style={styles.description}>
              You can also add your own private collection of products, viewable only by you.
            </Text>
          </View>
        </View>
        <Button style={styles.button} onClick={addProduct}>
          ADD PRODUCT
        </Button>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F5F9',
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 24,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  flexContainer: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 100,
  },
  button: {
    position: 'absolute',
    bottom: 20,
    width: '100%',
  },
  image: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginTop: 100,
  },
  title: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 16,
    color: '#12162D',
    marginRight: 6,
    marginBottom: 24,
    marginTop: 24,
  },
  description: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 14,
    color: '#5E5F72',
    lineHeight: 20,
    textAlign: 'left',
    marginVertical: 10,
  },
  descriptionRoot: {
    maxWidth: 212,
  },
})

export default AddProductScreen
