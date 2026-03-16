import React from 'react'
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native'

const TabView = props => {
  const { source, value, onSelect, type } = props

  const renderLine = (index, lineStyle) => {
    if (index !== source.length - 1) {
      return <View style={lineStyle} />
    }

    return null
  }

  const renderItem = (item, index) => {
    const itemStyle = value === item.value ? styles.buttonSelected : styles.button
    const lineStyle = value === item.value ? styles.lineSelected : styles.line
    const { name, results } = item

    return (
      <View key={index} style={itemStyle}>
        <TouchableOpacity key={index} style={itemStyle} onPress={() => onSelect(item.value)}>
          <Text style={value === item.value ? styles.textSelected : styles.text}>
            {name} {results ? `(${results})` : ''}
          </Text>
        </TouchableOpacity>
        {renderLine(index, lineStyle)}
      </View>
    )
  }

  const renderCardItem = (item, index) => {
    const itemStyle = value === item.value ? styles.cardSelected : styles.card
    const { name } = item

    return (
      <TouchableOpacity
        onPress={() => onSelect(item.value)}
        key={index}
        style={[itemStyle, { marginRight: index !== source.length - 1 ? 3 : 0 }]}
      >
        <Text style={value === item.value ? styles.cardTextSelected : styles.cardText}>{name}</Text>
      </TouchableOpacity>
    )
  }

  const renderNormalSection = () => (
    <View style={[styles.container, { borderRadius: 6 }]}>
      <View style={styles.section}>{source.map((item, index) => renderItem(item, index))}</View>
    </View>
  )

  const renderCardSection = () => (
    <View style={[styles.container, { backgroundColor: 'transparent' }]}>
      <View style={styles.cardSection}>
        {source.map((item, index) => renderCardItem(item, index))}
      </View>
    </View>
  )

  const renderContent = () => {
    switch (type) {
      case 'card':
        return renderCardSection()
      case 'normal':
        return renderNormalSection()
    }
  }

  return renderContent()
}

TabView.defaultProps = {
  type: 'normal',
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'stretch',
    backgroundColor: 'white',
    marginHorizontal: 17,
    overflow: 'hidden',
  },
  textSelected: {
    fontFamily: 'SFProText-Semibold',
    fontSize: 13,
    letterSpacing: -0.078,
    color: 'white',
  },
  text: {
    fontFamily: 'SFProText-Medium',
    fontSize: 13,
    letterSpacing: -0.078,
    color: '#832EA1',
  },
  section: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: 32,
  },
  cardSection: {
    flexDirection: 'row',
    height: 47,
  },
  buttonSelected: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#832EA1',
    borderRadius: 6,
  },
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'white',
  },
  lineSelected: {
    width: 1,
    height: 16,
    backgroundColor: '#832EA1',
  },
  line: {
    width: 1,
    height: 16,
    backgroundColor: '#DBDCE0',
  },
  space: {
    width: 3,
  },
  cardTextSelected: {
    fontFamily: 'MaisonNeue-bold',
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: 0.006,
    color: '#12162D',
  },
  cardText: {
    fontFamily: 'MaisonNeue-bold',
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: 0.006,
    color: '#5E5F71',
    opacity: 0.5,
  },
  cardSelected: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 1)',
    overflow: 'hidden',
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  card: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    overflow: 'hidden',
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
})

export default TabView
