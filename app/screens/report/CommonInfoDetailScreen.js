import React from 'react'
import { StyleSheet, Text, SafeAreaView, ScrollView } from 'react-native'
import { CommonInfoContent } from 'app/constants/Data'

const CommonInfoDetailScreen = props => {
  const { route } = props
  const { title } = route.params
  const content = CommonInfoContent(title)

  return (
    <SafeAreaView style={styles.baseView}>
      <ScrollView style={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <Text style={styles.label}>{content}</Text>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  baseView: {
    flex: 1,
    backgroundColor: '#F3F5F9',
  },
  contentContainer: {
    margin: 24,
  },
  label: {
    fontSize: 14,
    fontFamily: 'MaisonNeue-Book',
    color: '#5E5F72',
    lineHeight: 22,
  },
})

export default CommonInfoDetailScreen
