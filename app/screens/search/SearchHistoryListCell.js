import React from 'react'
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native'
import { CloseModalIcon, SearchHistoryIcon } from 'app/assets/Svg'

const SearchHistoryListCell = props => {
  const { value, onPress, remove } = props

  const renderSeparator = () => <View style={styles.separator} />

  return (
    <TouchableOpacity onPress={onPress}>
      <View style={styles.container}>
        <View style={styles.left}>
          <SearchHistoryIcon />
          <Text style={styles.keyword}>{value}</Text>
        </View>
        <TouchableOpacity style={styles.close} onPress={remove}>
          <CloseModalIcon />
        </TouchableOpacity>
        {renderSeparator()}
      </View>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginLeft: 16,
  },
  keyword: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 14,
    lineHeight: 48,
    color: '#5E5F71',
    marginLeft: 8,
  },
  close: {
    marginRight: 13,
  },
  separator: {
    height: 1,
    backgroundColor: '#EDEDED',
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },
})

export default SearchHistoryListCell
